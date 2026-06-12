"use client";

import { Bell, Search, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface TopbarProps {
  title: string;
  subtitle?: string;
  action?: { label: string; href?: string; onClick?: () => void };
}

export function Topbar({ title, subtitle, action }: TopbarProps) {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center gap-4 px-6 sticky top-0 z-20 shadow-sm">
      <div className="flex-1 min-w-0">
        <h1 className="text-lg font-semibold text-navy-900 truncate">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
      </div>

      <div className="hidden md:flex items-center gap-2 flex-shrink-0">
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search clients, trips..." className="pl-8 w-52 h-9 text-sm" />
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gold-500 rounded-full" />
        </Button>

        {action && (
          action.href ? (
            <Button asChild size="sm" className="gap-1.5">
              <Link href={action.href}>
                <Plus className="h-4 w-4" />
                {action.label}
              </Link>
            </Button>
          ) : (
            <Button size="sm" onClick={action.onClick} className="gap-1.5">
              <Plus className="h-4 w-4" />
              {action.label}
            </Button>
          )
        )}
      </div>
    </header>
  );
}
