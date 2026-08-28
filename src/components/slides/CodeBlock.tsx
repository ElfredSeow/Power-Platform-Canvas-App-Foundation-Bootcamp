import { useState } from "react";
import { CodeSnippet } from "@/types/slides";
import { Button } from "@/components/ui/button";
import { Check, Copy, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface CodeBlockProps {
  snippet: CodeSnippet;
}

const CodeBlock = ({ snippet }: CodeBlockProps) => {
  const [copied, setCopied] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(snippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="rounded-lg border border-border overflow-hidden bg-card">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2 bg-muted/50 border-b border-border">
        <span className="font-medium text-sm text-foreground">{snippet.title}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleCopy}
          className={cn(
            "h-8 px-3 gap-2",
            copied && "text-green-600 dark:text-green-400"
          )}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Code
            </>
          )}
        </Button>
      </div>

      {/* Code */}
      <div className="p-4 bg-muted/30 overflow-x-auto">
        <pre className="text-sm font-mono text-foreground whitespace-pre-wrap">
          <code>{snippet.code}</code>
        </pre>
      </div>

      {/* Explanation Toggle */}
      {snippet.explanation && snippet.explanation.length > 0 && (
        <>
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            className="w-full flex items-center justify-between px-4 py-3 bg-primary/5 hover:bg-primary/10 transition-colors border-t border-border"
          >
            <span className="font-medium text-sm text-primary">
              💡 What Does This Code Mean?
            </span>
            {showExplanation ? (
              <ChevronUp className="h-4 w-4 text-primary" />
            ) : (
              <ChevronDown className="h-4 w-4 text-primary" />
            )}
          </button>

          {showExplanation && (
            <div className="p-4 bg-background border-t border-border space-y-3 animate-in slide-in-from-top-2 duration-200">
              {snippet.explanation.map((exp, index) => (
                <div key={index} className="flex gap-3">
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{index + 1}</span>
                  </div>
                  <div>
                    <code className="text-xs bg-muted px-2 py-1 rounded font-mono text-primary">
                      {exp.line}
                    </code>
                    <p className="text-sm text-muted-foreground mt-1">{exp.meaning}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CodeBlock;
