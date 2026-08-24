export type Destination = {
  name: string;
  shortDescription: string | null;
  whyVisit: string | null;
  visitingTime: string | null;
};

export type DestinationsData = {
  intro: string;
  destinations: Destination[];
};

export type FoodItem = {
  name: string;
  section: string;
  description: string | null;
  knownFor: string | null;
  price: string | null;
};

export type FoodData = {
  intro: string;
  sections: { name: string; items: FoodItem[] }[];
  items: FoodItem[];
};

export type BudgetCategory = {
  name: string;
  amountRaw: string;
  amount: number | null;
  detail: string;
};

export type BudgetSummary = {
  totalExpenditure: string | null;
  remainingBudget: string | null;
  dailySpending: string | null;
};

export type BudgetData = {
  intro: string;
  categories: BudgetCategory[];
  summary: BudgetSummary;
  closing: string;
};

export function stripIndent(content: string): string {
  return content
    .split(/\r?\n/)
    .map((line) => line.replace(/^[\t ]+/, ""))
    .join("\n");
}

function normalizeStructuredMarkdown(content: string): string {
  return content
    .replace(/\\([|*_])/g, "$1")
    .replace(/<br\s*\/?>(?=\S)/gi, "\n")
    .replace(/\r\n/g, "\n");
}

const DESTINATION_ITEM_PATTERN = /^\s*\d+[.)]\s+(.+)$/;
const BOLD_NAME_PATTERN = /\*\*(.+?)\*\*\s*(.*)$/;
const FIELD_PATTERN =
  /^\s*[*+•-]*\s*(Short description|Description|Why it's worth visiting|Why visit|Recommended visiting time|Visiting time)\s*[:：]\s*(.*)$/i;

export function parseDestinations(content: string): DestinationsData {
  const lines = normalizeStructuredMarkdown(content).split("\n");
  const destinations: Destination[] = [];
  const intro: string[] = [];
  let current: Destination | null = null;
  let introDone = false;

  for (const rawLine of lines) {
    const itemMatch = rawLine.match(DESTINATION_ITEM_PATTERN);

    if (itemMatch) {
      introDone = true;

      const rest = itemMatch[1];
      const boldMatch = rest.match(BOLD_NAME_PATTERN);

      const name = boldMatch
        ? boldMatch[1].trim()
        : rest.replace(/[:：-]\s*$/, "").trim();

      if (!name) continue;

      current = {
        name,
        shortDescription: null,
        whyVisit: null,
        visitingTime: null,
      };
      destinations.push(current);
      continue;
    }

    if (!current) {
      if (!introDone) intro.push(rawLine);
      continue;
    }

    const fieldMatch = rawLine.match(FIELD_PATTERN);

    if (fieldMatch) {
      const value = fieldMatch[2].trim();

      if (value) {
        const key = fieldMatch[1].toLowerCase();

        if (/short|description/.test(key)) current.shortDescription = value;
        else if (/why/.test(key)) current.whyVisit = value;
        else current.visitingTime = value;
      }
    }
  }

  return {
    intro: intro.filter(Boolean).join("\n").trim(),
    destinations,
  };
}

const FOOD_SECTION_PATTERN = /^\*\*(.+?)\*\*\s*[:：]?\s*$/;
const FOOD_ITEM_PATTERN = /^\s*\d+[.)]\s+(.+)$/;
const FOOD_PRICE_PATTERN = /\(Approx\.?\s*price\s*range\s*[:：]?\s*([^)]+)\)/i;
const FOOD_KNOWN_FOR_PATTERN = /(?:Known|Famous)\s+for\s+([^.()]+)/i;

export function parseFood(content: string): FoodData {
  const lines = normalizeStructuredMarkdown(content).split("\n");
  const sections: { name: string; items: FoodItem[] }[] = [];
  const items: FoodItem[] = [];
  const intro: string[] = [];
  let currentSection = "";
  let introDone = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    if (!trimmed) {
      if (!introDone && sections.length === 0 && items.length === 0) {
        intro.push(rawLine);
      }
      continue;
    }

    const sectionMatch = trimmed.match(FOOD_SECTION_PATTERN);

    if (sectionMatch) {
      const name = sectionMatch[1].trim().replace(/[:：]+$/, "");

      if (
        !name.toLowerCase().includes("recommendation") &&
        !name.toLowerCase().includes("summary")
      ) {
        currentSection = name;
      }
      introDone = true;
      continue;
    }

    const itemMatch = trimmed.match(FOOD_ITEM_PATTERN);

    if (itemMatch) {
      const rest = itemMatch[1];
      const boldMatch = rest.match(BOLD_NAME_PATTERN);
      const name = boldMatch ? boldMatch[1].trim() : rest.trim();

      if (!name) continue;

      let description = boldMatch ? boldMatch[2].trim() : "";
      let price: string | null = null;
      let knownFor: string | null = null;

      description = description.replace(/^\s*[:：-]\s*/, "").trim();

      const priceMatch = description.match(FOOD_PRICE_PATTERN);

      if (priceMatch) {
        price = priceMatch[1].trim();
        description = description.replace(FOOD_PRICE_PATTERN, "").trim();
      }

      const knownForMatch = description.match(FOOD_KNOWN_FOR_PATTERN);

      if (knownForMatch) {
        knownFor = knownForMatch[1].trim();
        description = description
          .replace(FOOD_KNOWN_FOR_PATTERN, "")
          .replace(/[.,;]+$/, "")
          .trim();
      }

      const item: FoodItem = {
        name,
        section: currentSection,
        description: description || null,
        knownFor,
        price,
      };

      items.push(item);
      introDone = true;
      continue;
    }

    if (!introDone) {
      intro.push(rawLine);
    }
  }

  for (const item of items) {
    let group = sections.find((section) => section.name === item.section);

    if (!group) {
      group = { name: item.section, items: [] };
      sections.push(group);
    }

    group.items.push(item);
  }

  return {
    intro: intro.filter(Boolean).join("\n").trim(),
    sections,
    items,
  };
}

const BUDGET_CATEGORY_PATTERN = /^\s*\d+[.)]\s+(.+)$/;
const BUDGET_AMOUNT_PATTERN = /₹\s*([\d,]+(?:\.\d+)?)/;
const BUDGET_SUMMARY_PATTERN =
  /^\*\*(Total estimated expenditure|Remaining budget|Approximate daily spending)\*\*\s*[:：]\s*(.+)$/i;

export function parseAmount(raw: string): number | null {
  const match = raw.replace(/,/g, "").match(/(\d+(?:\.\d+)?)/);

  if (!match) return null;

  const value = parseFloat(match[1]);
  return Number.isFinite(value) ? value : null;
}

export function parseBudget(content: string): BudgetData {
  const lines = normalizeStructuredMarkdown(content).split("\n");
  const categories: BudgetCategory[] = [];
  const intro: string[] = [];
  const closing: string[] = [];
  const summary: BudgetSummary = {
    totalExpenditure: null,
    remainingBudget: null,
    dailySpending: null,
  };

  let current: BudgetCategory | null = null;
  let inSummary = false;
  let introDone = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();

    const summaryMatch = trimmed.match(BUDGET_SUMMARY_PATTERN);

    if (summaryMatch) {
      inSummary = true;
      const key = summaryMatch[1].toLowerCase();
      const value = summaryMatch[2].trim();

      if (key.startsWith("total")) summary.totalExpenditure = value;
      else if (key.startsWith("remaining")) summary.remainingBudget = value;
      else if (key.startsWith("approximate")) summary.dailySpending = value;
      continue;
    }

    if (inSummary) {
      closing.push(rawLine);
      continue;
    }

    const itemMatch = trimmed.match(BUDGET_CATEGORY_PATTERN);

    if (itemMatch) {
      const rest = itemMatch[1];
      const boldMatch = rest.match(BOLD_NAME_PATTERN);
      const name = boldMatch ? boldMatch[1].trim() : rest.trim();

      if (!name) continue;

      const amountMatch = rest.match(BUDGET_AMOUNT_PATTERN);

      current = {
        name,
        amountRaw: amountMatch ? amountMatch[0] : "",
        amount: amountMatch ? parseAmount(amountMatch[0]) : null,
        detail: "",
      };
      categories.push(current);
      introDone = true;
      continue;
    }

    if (!current) {
      if (!introDone) intro.push(rawLine);
      continue;
    }

    if (trimmed) current.detail += `${trimmed} `;
  }

  for (const category of categories) {
    category.detail = category.detail.trim();
  }

  return {
    intro: intro.filter(Boolean).join("\n").trim(),
    categories,
    summary,
    closing: closing.filter(Boolean).join("\n").trim(),
  };
}
