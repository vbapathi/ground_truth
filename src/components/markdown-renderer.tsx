"use client";

import type { ComponentPropsWithoutRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import clsx from "clsx";
import type { AgentMode } from "@/lib/types";

interface MarkdownRendererProps {
  content: string;
  mode: AgentMode;
  isStreaming?: boolean;
  cursorColor?: string;
}

function isNumericCell(text: string): boolean {
  const cleaned = text.replace(/[$,%+\-ppK∞]/g, "").trim();
  return cleaned.length > 0 && !isNaN(Number(cleaned.replace(/,/g, "")));
}

function isHighlightNumber(text: string): boolean {
  return /^\*?\*?[\d,$%.+\-]+[KMBpp]*\*?\*?$/.test(text.trim());
}

export function MarkdownRenderer({
  content,
  mode,
  isStreaming = false,
  cursorColor,
}: MarkdownRendererProps) {
  const accentColor =
    mode === "naive" ? "text-naive-accent" : "text-grounded-accent";
  const accentBg =
    mode === "naive" ? "bg-naive-bg" : "bg-grounded-bg";
  const borderColor =
    mode === "naive" ? "border-naive-border" : "border-grounded-border";

  return (
    <div className="text-body text-text-primary leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }: ComponentPropsWithoutRef<"h1">) => (
            <h1 className="mb-3 mt-4 text-lg font-semibold text-text-primary first:mt-0">
              {children}
            </h1>
          ),
          h2: ({ children }: ComponentPropsWithoutRef<"h2">) => (
            <h2 className="mb-2 mt-4 text-base font-semibold text-text-primary first:mt-0">
              {children}
            </h2>
          ),
          h3: ({ children }: ComponentPropsWithoutRef<"h3">) => (
            <h3 className="mb-2 mt-3 text-sm font-semibold text-text-primary first:mt-0">
              {children}
            </h3>
          ),
          p: ({ children }: ComponentPropsWithoutRef<"p">) => (
            <p className="mb-3 last:mb-0">{children}</p>
          ),
          strong: ({ children }: ComponentPropsWithoutRef<"strong">) => {
            const text = String(children);
            if (isHighlightNumber(text)) {
              return (
                <span className={clsx("font-semibold", accentColor)}>
                  {children}
                </span>
              );
            }
            return (
              <strong className="font-semibold text-text-primary">
                {children}
              </strong>
            );
          },
          em: ({ children }: ComponentPropsWithoutRef<"em">) => (
            <em className="italic text-text-secondary">{children}</em>
          ),
          a: ({ href, children }: ComponentPropsWithoutRef<"a">) => (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx("underline underline-offset-2", accentColor)}
            >
              {children}
            </a>
          ),
          hr: () => (
            <hr className="my-4 border-surface-border" />
          ),
          blockquote: ({ children }: ComponentPropsWithoutRef<"blockquote">) => (
            <blockquote
              className={clsx(
                "my-3 rounded-lg border-l-3 pl-4 py-2 text-text-secondary",
                borderColor,
                accentBg
              )}
            >
              {children}
            </blockquote>
          ),
          ul: ({ children }: ComponentPropsWithoutRef<"ul">) => (
            <ul className="my-2 space-y-1.5 pl-0 list-none">{children}</ul>
          ),
          ol: ({ children }: ComponentPropsWithoutRef<"ol">) => (
            <ol className="my-2 space-y-1.5 pl-0 list-none">{children}</ol>
          ),
          li: ({ children }: ComponentPropsWithoutRef<"li">) => (
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-text-muted" />
              <span className="flex-1">{children}</span>
            </li>
          ),
          table: ({ children }: ComponentPropsWithoutRef<"table">) => (
            <div className={clsx("my-4 overflow-x-auto rounded-lg border shadow-sm", borderColor)}>
              <table className="w-full min-w-[400px] text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }: ComponentPropsWithoutRef<"thead">) => (
            <thead className={clsx("border-b", borderColor, accentBg)}>{children}</thead>
          ),
          tbody: ({ children }: ComponentPropsWithoutRef<"tbody">) => (
            <tbody className="divide-y divide-surface-border/50 bg-surface">
              {children}
            </tbody>
          ),
          tr: ({ children }: ComponentPropsWithoutRef<"tr">) => (
            <tr className="transition-colors hover:bg-elevated/50">
              {children}
            </tr>
          ),
          th: ({ children }: ComponentPropsWithoutRef<"th">) => (
            <th className="whitespace-nowrap px-3 py-2.5 text-left text-caption font-medium uppercase tracking-wider text-text-muted">
              {children}
            </th>
          ),
          td: ({ children }: ComponentPropsWithoutRef<"td">) => {
            const text = String(children ?? "");
            const numeric = isNumericCell(text);
            return (
              <td
                className={clsx(
                  "px-3 py-2.5",
                  numeric ? clsx("font-mono font-medium tabular-nums", accentColor) : "text-text-secondary"
                )}
              >
                {children}
              </td>
            );
          },
          code: ({ className, children, ...props }: ComponentPropsWithoutRef<"code">) => {
            const isBlock = className?.includes("language-");
            if (isBlock) {
              return (
                <div className="my-3 overflow-x-auto rounded-lg bg-elevated border border-surface-border p-4">
                  <pre className="text-caption">
                    <code className="font-mono text-text-secondary">
                      {children}
                    </code>
                  </pre>
                </div>
              );
            }
            return (
              <code
                className={clsx(
                  "rounded px-1.5 py-0.5 font-mono text-caption border",
                  accentBg,
                  accentColor,
                  borderColor
                )}
                {...props}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }: ComponentPropsWithoutRef<"pre">) => (
            <>{children}</>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
      {isStreaming && cursorColor && (
        <span
          className="ml-0.5 inline-block animate-blink"
          style={{
            width: 2,
            height: 16,
            backgroundColor: cursorColor,
            verticalAlign: "text-bottom",
          }}
        />
      )}
    </div>
  );
}
