import { cn } from "@/lib/utils";
import { Check, Copy } from "lucide-react";
import { useState } from "react";

type CodeBlockProps = {
  code: string;
  language?: string;
  filename?: string;
  className?: string;
};

export function CodeBlock({
  code,
  language = "python",
  filename,
  className,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={cn(
        "rounded-xl border border-border overflow-hidden",
        className,
      )}
      style={{ background: "oklch(0.07 0.01 245)" }}
    >
      {/* Toolbar */}
      <div
        className="flex items-center justify-between px-4 py-2.5 border-b border-border"
        style={{ background: "oklch(0.10 0.015 245)" }}
      >
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/60" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/60" />
          </div>
          {filename && (
            <span className="text-xs text-muted-foreground">{filename}</span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors"
            data-ocid="code.copy.button"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>
      {/* Code */}
      <pre className="overflow-x-auto p-4 text-xs leading-relaxed scrollbar-thin">
        <code
          className={cn(
            "font-mono",
            language === "bash" ? "text-emerald-300/90" : "text-green-300/90",
          )}
        >
          {renderCode(code, language)}
        </code>
      </pre>
    </div>
  );
}

function renderCode(code: string, language: string): React.ReactNode {
  const lines = code.split("\n");

  if (language === "bash") {
    return lines.map((line, lineNum) => {
      const stableKey = `bash-${lineNum}-${line.slice(0, 8)}`;
      if (line.startsWith("#")) {
        return (
          <span key={stableKey}>
            <span className="text-muted-foreground">{line}</span>
            {"\n"}
          </span>
        );
      }
      const firstWord = line.split(" ")[0];
      if (
        ["export", "pip", "git", "python", "cp", "mkdir", "cd"].includes(
          firstWord,
        )
      ) {
        return (
          <span key={stableKey}>
            <span className="text-cyan-300">{firstWord}</span>
            <span className="text-emerald-300/90">{` ${line.slice(firstWord.length + 1)}`}</span>
            {"\n"}
          </span>
        );
      }
      return (
        <span key={stableKey}>
          <span className="text-emerald-300/90">{line}</span>
          {"\n"}
        </span>
      );
    });
  }

  return lines.map((line, lineNum) => {
    const stableKey = `py-${lineNum}-${line.slice(0, 8)}`;
    return (
      <span key={stableKey}>
        <HighlightLine line={line} />
        {"\n"}
      </span>
    );
  });
}

const KEYWORDS = new Set([
  "def",
  "class",
  "import",
  "from",
  "return",
  "if",
  "else",
  "elif",
  "for",
  "while",
  "in",
  "not",
  "and",
  "or",
  "True",
  "False",
  "None",
  "async",
  "await",
  "with",
  "as",
  "try",
  "except",
  "raise",
  "pass",
  "break",
  "continue",
  "lambda",
  "yield",
  "del",
  "global",
  "nonlocal",
  "assert",
  "const",
  "let",
  "var",
  "function",
  "export",
  "default",
]);

function HighlightLine({ line }: { line: string }) {
  if (line.trim().startsWith("#")) {
    return <span className="text-muted-foreground">{line}</span>;
  }

  const tokens = tokenizeLine(line);
  return (
    <span>
      {tokens.map((token, idx) => {
        const stableKey = `token-${idx}-${token.text.slice(0, 6)}`;
        if (token.type === "keyword") {
          return (
            <span key={stableKey} className="text-purple-400">
              {token.text}
            </span>
          );
        }
        if (token.type === "string") {
          return (
            <span key={stableKey} className="text-yellow-300/80">
              {token.text}
            </span>
          );
        }
        return (
          <span key={stableKey} className="text-green-300/90">
            {token.text}
          </span>
        );
      })}
    </span>
  );
}

type Token = { type: "keyword" | "string" | "text"; text: string };

function tokenizeLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  while (i < line.length) {
    // String literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let end = i + 1;
      while (end < line.length && line[end] !== quote) end++;
      tokens.push({ type: "string", text: line.slice(i, end + 1) });
      i = end + 1;
      continue;
    }
    // Word
    if (/\w/.test(line[i])) {
      let end = i + 1;
      while (end < line.length && /\w/.test(line[end])) end++;
      const word = line.slice(i, end);
      tokens.push({
        type: KEYWORDS.has(word) ? "keyword" : "text",
        text: word,
      });
      i = end;
      continue;
    }
    // Other chars — batch non-word chars
    let end = i + 1;
    while (
      end < line.length &&
      !/\w/.test(line[end]) &&
      line[end] !== '"' &&
      line[end] !== "'"
    )
      end++;
    tokens.push({ type: "text", text: line.slice(i, end) });
    i = end;
  }
  return tokens;
}
