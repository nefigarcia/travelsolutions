"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Copy, CheckCircle, Search, Edit, Sparkles } from "lucide-react";
import { mockTemplates } from "@/lib/mock-data";

const categories = ["All", "New lead reply", "Cruise inquiry reply", "Group travel reply", "Deposit reminder", "Final payment reminder", "Insurance recommendation", "Excursion upsell", "Review/referral request", "Welcome home"];

export default function TemplatesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = mockTemplates.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.body.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "All" || t.category === category;
    return matchesSearch && matchesCategory;
  });

  const handleCopy = (id: string, body: string) => {
    navigator.clipboard.writeText(body);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div>
      <Topbar title="Email Templates" subtitle="Professional message templates ready to send" />
      <div className="p-6 space-y-5">
        <PageHeader title="Email & Message Template Library" description="Copy-ready professional templates for every stage of the client journey." icon={Mail} />

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                category === cat
                  ? "bg-navy-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search templates..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((template) => (
            <Card key={template.id} className="card-hover">
              <CardHeader className="pb-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <CardTitle className="text-sm font-semibold text-navy-900">{template.title}</CardTitle>
                    <Badge variant="muted" className="text-xs mt-1">{template.category}</Badge>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 w-7 p-0"
                      onClick={() => handleCopy(template.id, template.body)}
                    >
                      {copiedId === template.id ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </Button>
                    <Button size="sm" variant="outline" className="h-7 w-7 p-0">
                      <Edit className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {/* Subject line */}
                <div className="mb-2">
                  <span className="text-xs font-semibold text-muted-foreground">Subject: </span>
                  <span className="text-xs text-slate-700">{template.subject}</span>
                </div>

                {/* Preview / expanded */}
                <div className="relative">
                  <div className={`text-xs text-slate-600 leading-relaxed whitespace-pre-line bg-slate-50 rounded-lg p-3 ${expanded === template.id ? "" : "max-h-28 overflow-hidden"}`}>
                    {template.body}
                  </div>
                  {expanded !== template.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-slate-50 to-transparent rounded-b-lg" />
                  )}
                </div>

                <button
                  onClick={() => setExpanded(expanded === template.id ? null : template.id)}
                  className="text-xs text-navy-900 font-medium mt-2 hover:underline"
                >
                  {expanded === template.id ? "Show less" : "Show full template"}
                </button>

                {/* Variables */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {template.variables.map((v) => (
                    <code key={v} className="text-xs bg-gold-100 text-gold-800 px-1.5 py-0.5 rounded font-mono">{v}</code>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            <Mail className="w-10 h-10 mx-auto mb-3 text-slate-300" />
            <p className="text-sm">No templates found for this search or category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
