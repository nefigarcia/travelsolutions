"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Users, Search, Phone, Mail, MapPin, Star, Plane } from "lucide-react";
import { mockClients } from "@/lib/mock-data";
import { initials, formatDate } from "@/lib/utils";
import Link from "next/link";

export default function ClientsPage() {
  const [search, setSearch] = useState("");

  const filtered = mockClients.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div>
      <Topbar title="Clients" subtitle="Manage your client relationships" action={{ label: "New Client", href: "/intake" }} />
      <div className="p-6 space-y-5">
        <PageHeader title="Client CRM" description="Your complete client relationship database." icon={Users} />

        {/* Stats row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Clients", value: mockClients.length, color: "text-navy-900" },
            { label: "Active This Month", value: 4, color: "text-emerald-600" },
            { label: "High-Value Clients", value: 2, color: "text-gold-600" },
            { label: "Needs Follow-Up", value: 1, color: "text-amber-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border p-4 shadow-sm">
              <div className={`text-2xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Search */}
        <div className="relative max-w-sm">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search clients, tags..." className="pl-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Client grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((client) => (
            <Card key={client.id} className="card-hover">
              <CardContent className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <Avatar className="w-11 h-11 shrink-0">
                    <AvatarFallback className="bg-navy-900 text-white font-semibold">{initials(client.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-navy-900 truncate">{client.name}</h3>
                    <p className="text-xs text-muted-foreground truncate">{client.email}</p>
                    <p className="text-xs text-muted-foreground">{client.phone}</p>
                  </div>
                  <Badge variant={client.passportStatus === "valid" ? "success" : "warning"} className="text-xs shrink-0">
                    {client.passportStatus === "valid" ? "✓ Passport" : "! Passport"}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {client.tags.slice(0, 3).map((tag) => (
                    <Badge key={tag} variant="muted" className="text-xs">{tag}</Badge>
                  ))}
                  {client.tags.length > 3 && <Badge variant="muted" className="text-xs">+{client.tags.length - 3}</Badge>}
                </div>

                <div className="space-y-1 text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-1.5">
                    <Plane className="w-3 h-3 text-gold-500" />
                    <span className="truncate">{client.favoriteDestinations.join(", ")}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star className="w-3 h-3 text-gold-500" />
                    <span>{client.budgetRange}</span>
                  </div>
                </div>

                <div className="pt-3 border-t flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Last contact: {formatDate(client.lastContact)}</span>
                  <Button size="sm" variant="outline" asChild className="h-7 text-xs">
                    <Link href={`/clients/${client.id}`}>View Profile</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
