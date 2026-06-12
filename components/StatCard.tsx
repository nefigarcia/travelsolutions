import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: number; label: string };
  variant?: "default" | "gold" | "navy" | "success" | "warning";
  className?: string;
}

const variantStyles = {
  default: {
    card: "bg-white border border-border",
    icon: "bg-slate-100 text-navy-900",
    value: "text-navy-900",
  },
  gold: {
    card: "bg-gradient-to-br from-gold-50 to-amber-50 border border-gold-200",
    icon: "bg-gold-500 text-white",
    value: "text-gold-800",
  },
  navy: {
    card: "gradient-navy text-white",
    icon: "bg-white/15 text-white",
    value: "text-white",
  },
  success: {
    card: "bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200",
    icon: "bg-emerald-500 text-white",
    value: "text-emerald-800",
  },
  warning: {
    card: "bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200",
    icon: "bg-amber-500 text-white",
    value: "text-amber-800",
  },
};

export function StatCard({ title, value, subtitle, icon: Icon, trend, variant = "default", className }: StatCardProps) {
  const styles = variantStyles[variant];

  return (
    <div className={cn("rounded-xl p-5 card-hover shadow-sm", styles.card, className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <p className={cn("text-sm font-medium truncate", variant === "navy" ? "text-white/70" : "text-muted-foreground")}>
            {title}
          </p>
          <p className={cn("text-2xl font-bold mt-1", styles.value)}>{value}</p>
          {subtitle && (
            <p className={cn("text-xs mt-0.5 truncate", variant === "navy" ? "text-white/50" : "text-muted-foreground")}>
              {subtitle}
            </p>
          )}
          {trend && (
            <div className={cn("flex items-center gap-1 mt-1.5 text-xs", variant === "navy" ? "text-white/60" : "text-muted-foreground")}>
              <span className={trend.value >= 0 ? "text-emerald-500" : "text-red-500"}>
                {trend.value >= 0 ? "↑" : "↓"} {Math.abs(trend.value)}%
              </span>
              <span>{trend.label}</span>
            </div>
          )}
        </div>
        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ml-3", styles.icon)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
