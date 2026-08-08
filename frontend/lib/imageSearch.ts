const WIKIMEDIA_API = "https://commons.wikimedia.org/w/api.php";

type CommonsPage = {
  title?: string;
  imageinfo?: { thumburl?: string; url?: string }[];
};

type CommonsResponse = {
  query?: {
    pages?: Record<string, CommonsPage>;
  };
};

const MAX_CONCURRENT = 2;
const TOKEN_CAPACITY = 10;
const TOKEN_REFILL_MS = 2000;
const RATE_LIMIT_COOLDOWN_MS = 15000;
const MAX_ATTEMPTS = 3;

let activeRequests = 0;
const pendingQueue: Array<() => void> = [];

let tokens = TOKEN_CAPACITY;
let lastRefill = Date.now();
let coolingDown = false;
let cooldownUntil = 0;

function acquire(): Promise<void> {
  return new Promise((resolve) => {
    if (activeRequests < MAX_CONCURRENT) {
      activeRequests += 1;
      resolve();
    } else {
      pendingQueue.push(resolve);
    }
  });
}

function release(): void {
  activeRequests -= 1;
  const next = pendingQueue.shift();
  if (next) {
    activeRequests += 1;
    next();
  }
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

function refillTokens(): void {
  const now = Date.now();
  const elapsed = now - lastRefill;
  const gained = Math.floor(elapsed / TOKEN_REFILL_MS);

  if (gained > 0) {
    tokens = Math.min(TOKEN_CAPACITY, tokens + gained);
    lastRefill = now - (elapsed % TOKEN_REFILL_MS);
  }
}

async function waitForToken(): Promise<void> {
  while (true) {
    if (coolingDown) {
      const remaining = cooldownUntil - Date.now();

      if (remaining > 0) await sleep(remaining);

      coolingDown = false;
      tokens = TOKEN_CAPACITY;
      lastRefill = Date.now();
      continue;
    }

    refillTokens();

    if (tokens >= 1) {
      tokens -= 1;
      return;
    }

    await sleep(Math.ceil((1 - tokens) * TOKEN_REFILL_MS));
  }
}

function penalize(): void {
  coolingDown = true;
  cooldownUntil = Date.now() + RATE_LIMIT_COOLDOWN_MS;
}

const resolvedCache = new Map<string, string | null>();
const inflightCache = new Map<string, Promise<string | null>>();

const BAD_TITLE_PATTERN =
  /map|plan|diagram|locator|logo|icon|flag|coat of arms|schema|layout|drawing|video|webm|ogg|audio/i;

const BITMAP_EXTENSION_PATTERN = /\.(jpe?g|png|webp|tif+?f?)$/i;

function isRelevantTitle(title: string | undefined): boolean {
  if (!title) return false;
  return BITMAP_EXTENSION_PATTERN.test(title) && !BAD_TITLE_PATTERN.test(title);
}

function toThumbUrl(url: string, width = 800): string {
  const match = url.match(
    /^(https?:\/\/[^/?#]+\/commons\/)([^/?#]+\/[^/?#]+\/)([^/?#]+\.\w+)(\?.*)?$/i,
  );

  if (!match) return url;

  const filename = match[3];
  return `${match[1]}thumb/${match[2]}${filename}/${width}px-${filename}`;
}

export function buildImageQuery(placeName: string, city?: string): string {
  const parts = [placeName.trim()];
  if (city) parts.push(city.trim());
  parts.push("India");
  return parts.filter(Boolean).join(", ");
}

function buildFallbackQueries(placeName: string, city?: string): string[] {
  const name = placeName.trim();

  if (!city) return [name];

  return [`${name}, ${city}, India`, `${name}, ${city}`, name];
}

type FetchResult = {
  url: string | null;
  retryable: boolean;
};

async function fetchFromWikimedia(query: string): Promise<FetchResult> {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: query,
    gsrnamespace: "6",
    gsrlimit: "10",
    prop: "imageinfo",
    iiprop: "url|size",
    iiurlwidth: "800",
    format: "json",
    origin: "*",
  });

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch(`${WIKIMEDIA_API}?${params.toString()}`, {
      signal: controller.signal,
    });

    if (response.status === 429) {
      return { url: null, retryable: true };
    }

    if (!response.ok) {
      return { url: null, retryable: false };
    }

    const data = (await response.json()) as CommonsResponse;
    const pages = data.query?.pages ?? {};

    const candidate = Object.values(pages).find(
      (page) => isRelevantTitle(page.title) && Boolean(page.imageinfo?.[0]),
    );

    const imageInfo = candidate?.imageinfo?.[0];

    if (!imageInfo) {
      return { url: null, retryable: false };
    }

    const thumbUrl = imageInfo.thumburl ?? toThumbUrl(imageInfo.url ?? "");

    return { url: thumbUrl || null, retryable: false };
  } catch {
    return { url: null, retryable: true };
  } finally {
    clearTimeout(timer);
  }
}

async function searchWikimedia(query: string): Promise<string | null> {
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    await acquire();

    let result: FetchResult;
    try {
      await waitForToken();
      result = await fetchFromWikimedia(query);
    } finally {
      release();
    }

    if (result.url) return result.url;

    if (!result.retryable) return null;

    penalize();
  }

  return null;
}

export async function searchImage(
  placeName: string,
  city?: string,
): Promise<string | null> {
  const key = buildImageQuery(placeName, city).trim().toLowerCase();

  if (resolvedCache.has(key)) {
    return resolvedCache.get(key) ?? null;
  }

  if (inflightCache.has(key)) {
    return inflightCache.get(key) ?? null;
  }

  const queries = buildFallbackQueries(placeName, city);

  const promise = (async () => {
    for (const candidate of queries) {
      const candidateKey = candidate.trim().toLowerCase();

      if (resolvedCache.has(candidateKey)) {
        const cached = resolvedCache.get(candidateKey) ?? null;
        if (cached) return cached;
        continue;
      }

      if (inflightCache.has(candidateKey)) {
        const inFlight = await (inflightCache.get(candidateKey) ?? null);
        if (inFlight) return inFlight;
        continue;
      }

      const attempt = searchWikimedia(candidate);

      inflightCache.set(candidateKey, attempt);

      try {
        const result = await attempt;
        resolvedCache.set(candidateKey, result);
        if (result) return result;
      } finally {
        inflightCache.delete(candidateKey);
      }
    }

    return null;
  })();

  inflightCache.set(key, promise);

  try {
    const result = await promise;
    resolvedCache.set(key, result);
    return result;
  } finally {
    inflightCache.delete(key);
  }
}
