"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconCode, IconCopy, IconCheck } from "@tabler/icons-react";
import clsx from "clsx";
import type { AgentMode } from "@/lib/types";

interface SqlRevealProps {
  sql: string;
  mode?: AgentMode;
}

const SQL_KEYWORDS = [
  "SELECT", "FROM", "WHERE", "JOIN", "AND", "OR", "GROUP BY", "ORDER BY",
  "SUM", "COUNT", "CASE", "WHEN", "THEN", "ELSE", "END", "IN", "NOT",
  "AS", "ON", "BETWEEN", "IS", "NULL", "INTERVAL", "ILIKE", "LEFT",
  "RIGHT", "INNER", "OUTER", "HAVING", "LIMIT", "OFFSET", "DESC", "ASC",
  "DISTINCT", "WITH", "UNION", "ALL", "EXISTS", "LIKE", "CAST",
  "COALESCE", "AVG", "MIN", "MAX", "TRUE", "FALSE",
];

function highlightSql(sql: string, mode: AgentMode): React.ReactNode[] {
  const accentClass =
    mode === "naive" ? "text-naive-accent" : "text-grounded-accent";

  const sorted = [...SQL_KEYWORDS].sort((a, b) => b.length - a.length);
  const pattern = new RegExp(
    `\\b(${sorted.map((kw) => kw.replace(/\s+/g, "\\s+")).join("|")})\\b`,
    "gi"
  );

  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(sql)) !== null) {
    if (match.index > lastIndex) {
      parts.push(
        <span key={`t-${lastIndex}`} className="text-text-secondary">
          {sql.slice(lastIndex, match.index)}
        </span>
      );
    }

    parts.push(
      <span key={`k-${match.index}`} className={clsx(accentClass, "font-medium")}>
        {match[0]}
      </span>
    );

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < sql.length) {
    parts.push(
      <span key={`t-${lastIndex}`} className="text-text-secondary">
        {sql.slice(lastIndex)}
      </span>
    );
  }

  return parts;
}

export function SqlReveal({ sql, mode = "grounded" }: SqlRevealProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(sql).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const toggleColor =
    mode === "naive"
      ? "text-naive-accent hover:text-naive-strong"
      : "text-grounded-accent hover:text-grounded-strong";

  return (
    <div className="mt-4 pt-3 border-t border-surface-border">
      <button
        onClick={() => setIsOpen((prev) => !prev)}
        className={clsx(
          "flex items-center gap-1.5 text-sm uppercase tracking-widest transition-colors duration-200",
          toggleColor
        )}
      >
        <IconCode size={14} />
        <span>{isOpen ? "Hide SQL" : "Show your work"}</span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="inline-block"
        >
          <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
            <path
              d="M1 1L5 5L9 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="overflow-hidden"
          >
            <div className="relative mt-3 rounded-control bg-elevated border border-surface-border p-4">
              <button
                onClick={handleCopy}
                className={clsx(
                  "absolute top-3 right-3 flex items-center gap-1 rounded-control px-2 py-1 text-caption transition-colors duration-200",
                  "bg-surface-border/40 hover:bg-surface-border",
                  copied ? "text-grounded-accent" : "text-text-muted"
                )}
              >
                {copied ? (
                  <>
                    <IconCheck size={12} />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <IconCopy size={12} />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <pre className="overflow-x-auto pr-20">
                <code className="font-mono text-sm leading-relaxed whitespace-pre-wrap break-words">
                  {highlightSql(sql, mode)}
                </code>
              </pre>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
