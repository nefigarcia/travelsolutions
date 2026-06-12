"use client";

import { Sparkles, Copy, RefreshCw, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface AIOutputPanelProps {
  title?: string;
  content: string | React.ReactNode;
  onRegenerate?: () => void;
  onCopy?: () => void;
  loading?: boolean;
  className?: string;
}

export function AIOutputPanel({ title = "AI Generated Output", content, onRegenerate, onCopy, loading, className }: AIOutputPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (typeof content === "string") {
      navigator.clipboard.writeText(content);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    onCopy?.();
  };

  return (
    <div className={cn("rounded-xl border border-gold-200 bg-gradient-to-br from-gold-50/50 to-amber-50/30 overflow-hidden", className)}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-gold-200 bg-gold-50/60">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-gold-600" />
          <span className="text-sm font-semibold text-gold-800">{title}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {onRegenerate && (
            <Button variant="ghost" size="sm" onClick={onRegenerate} disabled={loading} className="h-7 px-2 text-xs gap-1 text-gold-700 hover:bg-gold-100">
              <RefreshCw className={cn("w-3 h-3", loading && "animate-spin")} />
              Regenerate
            </Button>
          )}
          <Button variant="ghost" size="sm" onClick={handleCopy} className="h-7 px-2 text-xs gap-1 text-gold-700 hover:bg-gold-100">
            {copied ? <CheckCircle className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
            {copied ? "Copied!" : "Copy"}
          </Button>
        </div>
      </div>
      <div className="p-4">
        {loading ? (
          <div className="space-y-3 animate-pulse">
            <div className="h-4 bg-gold-200/60 rounded w-3/4" />
            <div className="h-4 bg-gold-200/60 rounded w-full" />
            <div className="h-4 bg-gold-200/60 rounded w-5/6" />
            <div className="h-4 bg-gold-200/60 rounded w-2/3" />
          </div>
        ) : (
          <div className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">
            {content}
          </div>
        )}
      </div>
    </div>
  );
}
