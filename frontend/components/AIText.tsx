import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

type AITextProps = {
  content: string;
  className?: string;
};

const components: Components = {
  h1: ({ children }) => (
    <h3 className="text-xl font-semibold tracking-tight text-stone-900">
      {children}
    </h3>
  ),
  h2: ({ children }) => (
    <h3 className="text-lg font-semibold tracking-tight text-stone-900">
      {children}
    </h3>
  ),
  h3: ({ children }) => (
    <h4 className="text-base font-semibold tracking-tight text-stone-900">
      {children}
    </h4>
  ),
  h4: ({ children }) => (
    <h5 className="text-sm font-semibold tracking-tight text-stone-900">
      {children}
    </h5>
  ),
  h5: ({ children }) => (
    <h6 className="text-sm font-semibold tracking-tight text-stone-900">
      {children}
    </h6>
  ),
  h6: ({ children }) => (
    <h6 className="text-sm font-semibold tracking-tight text-stone-900">
      {children}
    </h6>
  ),
  p: ({ children }) => (
    <p className="text-[15px] leading-relaxed text-stone-700">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-stone-700 marker:text-stone-400">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal space-y-1.5 pl-5 text-[15px] leading-relaxed text-stone-700 marker:font-medium marker:text-stone-500">
      {children}
    </ol>
  ),
  li: ({ children }) => (
    <li className="[&>p]:mb-0 [&>p]:last:mb-0 [&>ul]:mt-1.5 [&>ol]:mt-1.5">
      {children}
    </li>
  ),
  strong: ({ children }) => (
    <strong className="font-semibold text-stone-900">{children}</strong>
  ),
  em: ({ children }) => <em>{children}</em>,
  a: ({ children, href }) => (
    <a
      href={href}
      className="text-indigo-600 underline underline-offset-2 hover:text-indigo-500"
    >
      {children}
    </a>
  ),
  br: () => <br />,
  hr: () => <hr className="my-2 border-stone-200" />,
  blockquote: ({ children }) => (
    <blockquote className="border-l-2 border-stone-200 pl-4 text-stone-600">
      {children}
    </blockquote>
  ),
  table: ({ children }) => (
    <div className="max-w-full overflow-x-auto rounded-lg border border-stone-200">
      <table className="min-w-full border-collapse text-left text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => <thead className="bg-stone-100">{children}</thead>,
  th: ({ children }) => (
    <th className="whitespace-nowrap border-b border-stone-200 px-3 py-2 font-semibold text-stone-900">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="border-b border-stone-100 px-3 py-2 align-top text-stone-700 last:border-b-0">
      {children}
    </td>
  ),
};

function normalizeMarkdown(content: string) {
  return content
    .replace(/\\([|*_])/g, "$1")
    .replace(/<br\s*\/?>(?=\S)/gi, "\n")
    .replace(/\r\n/g, "\n")
    .trim();
}

export default function AIText({ content, className = "" }: AITextProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {normalizeMarkdown(content)}
      </ReactMarkdown>
    </div>
  );
}
