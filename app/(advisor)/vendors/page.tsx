"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Search, Globe, Ship, Hotel, MapPin, Calendar, Star, DollarSign } from "lucide-react";
import { mockVendors, mockDestinations } from "@/lib/mock-data";

const vendorTypeColors: Record<string, string> = {
  "Cruise line": "bg-blue-100 text-blue-700",
  "Resort brand": "bg-emerald-100 text-emerald-700",
  "Tour operator": "bg-purple-100 text-purple-700",
  "Travel insurance": "bg-amber-100 text-amber-700",
  "Excursion provider": "bg-orange-100 text-orange-700",
};

export default function VendorsPage() {
  const [search, setSearch] = useState("");

  const filteredVendors = mockVendors.filter((v) =>
    v.name.toLowerCase().includes(search.toLowerCase()) ||
    v.type.toLowerCase().includes(search.toLowerCase()) ||
    v.bestFor.toLowerCase().includes(search.toLowerCase())
  );

  const filteredDests = mockDestinations.filter((d) =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.region.toLowerCase().includes(search.toLowerCase()) ||
    d.goodFor.some((g) => g.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <Topbar title="Vendor & Destination Library" subtitle="Your curated resource library" />
      <div className="p-6 space-y-5">
        <PageHeader title="Vendor & Destination Library" description="Your go-to reference for cruise lines, resorts, tour operators, and top destinations." icon={BookOpen} />

        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search vendors, destinations..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <Tabs defaultValue="vendors">
          <TabsList>
            <TabsTrigger value="vendors">Vendors ({mockVendors.length})</TabsTrigger>
            <TabsTrigger value="destinations">Destinations ({mockDestinations.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="vendors" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVendors.map((v) => (
                <Card key={v.id} className="card-hover">
                  <CardContent className="p-5">
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div>
                        <h3 className="font-semibold text-navy-900">{v.name}</h3>
                        <span className={`text-xs font-medium px-2 py-0.5 rounded-full mt-1 inline-block ${vendorTypeColors[v.type] || "bg-slate-100 text-slate-600"}`}>
                          {v.type}
                        </span>
                      </div>
                      <Button size="sm" variant="outline" className="h-7 text-xs gap-1" asChild>
                        <a href={`https://${v.website}`} target="_blank" rel="noopener noreferrer">
                          <Globe className="w-3 h-3" />Website
                        </a>
                      </Button>
                    </div>

                    <div className="space-y-2 text-sm">
                      <div>
                        <span className="text-xs font-semibold text-muted-foreground">Best for: </span>
                        <span className="text-slate-700">{v.bestFor}</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-gold-50 border border-gold-100">
                        <span className="text-xs font-semibold text-gold-700">Commission: </span>
                        <span className="text-xs text-gold-700">{v.commissionNotes}</span>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-muted-foreground">Contact: </span>
                        <span className="text-xs text-slate-600">{v.contact}</span>
                      </div>
                      {v.notes && (
                        <p className="text-xs text-slate-600 bg-slate-50 rounded-lg p-2.5 leading-relaxed">{v.notes}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="destinations" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDests.map((d) => (
                <Card key={d.id} className="card-hover">
                  <CardContent className="p-5">
                    <div className="mb-3">
                      <h3 className="font-semibold text-navy-900">{d.name}</h3>
                      <div className="flex items-center gap-1.5 mt-1">
                        <MapPin className="w-3 h-3 text-gold-600" />
                        <span className="text-xs text-muted-foreground">{d.region}</span>
                      </div>
                    </div>

                    <div className="space-y-2.5 text-sm">
                      <div className="flex flex-wrap gap-1.5">
                        {d.goodFor.map((g) => <Badge key={g} variant="info" className="text-xs">{g}</Badge>)}
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground">Best months</p>
                          <p className="text-xs text-slate-700">{d.bestMonths.slice(0, 4).join(", ")}</p>
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground">Avg budget</p>
                          <p className="text-xs text-slate-700">{d.avgBudget}</p>
                        </div>
                      </div>

                      <div>
                        <p className="text-xs font-semibold text-muted-foreground mb-1">Top activities</p>
                        <div className="flex flex-wrap gap-1">
                          {d.activities.slice(0, 4).map((a) => (
                            <span key={a} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{a}</span>
                          ))}
                        </div>
                      </div>

                      <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-100">
                        <span className="text-xs font-semibold text-amber-700">Visa/Passport: </span>
                        <span className="text-xs text-amber-700">{d.visaNotes}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
