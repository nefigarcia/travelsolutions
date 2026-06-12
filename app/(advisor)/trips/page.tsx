"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TripStatusBadge } from "@/components/StatusBadge";
import { Briefcase, Search, Calendar, Users, DollarSign, Plane, Ship } from "lucide-react";
import { mockTrips } from "@/lib/mock-data";
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils";
import Link from "next/link";
import type { TripStatus } from "@/lib/types";

const statusGroups: TripStatus[] = ["lead", "planning", "quoted", "awaiting_deposit", "booked", "final_payment_due", "traveling_soon", "completed", "cancelled"];

export default function TripsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = mockTrips.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.clientName.toLowerCase().includes(search.toLowerCase()) || t.destination.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "all" || t.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalBookingValue = filtered.reduce((s, t) => s + t.bookingAmount, 0);
  const totalCommission = filtered.reduce((s, t) => s + t.bookingAmount * t.commissionRate, 0);

  return (
    <div>
      <Topbar title="Trips" subtitle="Manage all client trips and bookings" action={{ label: "New Trip", href: "/intake" }} />
      <div className="p-6 space-y-5">
        <PageHeader title="Trip Management" description="Track every trip from lead to completed booking." icon={Briefcase} />

        {/* Pipeline stats */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {[
            { label: "Total Trips", value: mockTrips.length, color: "text-navy-900" },
            { label: "Booked", value: mockTrips.filter(t => t.status === "booked").length, color: "text-emerald-600" },
            { label: "In Planning", value: mockTrips.filter(t => t.status === "planning" || t.status === "quoted").length, color: "text-blue-600" },
            { label: "Total Booking Value", value: formatCurrency(totalBookingValue), color: "text-slate-700" },
            { label: "Est. Commission", value: formatCurrency(totalCommission), color: "text-gold-600" },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-xl border p-4 shadow-sm">
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search trips, clients..." className="pl-9 w-56" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <Select onValueChange={setStatusFilter} defaultValue="all">
            <SelectTrigger className="w-44">
              <SelectValue placeholder="All Statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              {statusGroups.map((s) => <SelectItem key={s} value={s}>{s.replace("_", " ")}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {/* Trip cards */}
        <div className="space-y-3">
          {filtered.map((trip) => {
            const days = daysUntil(trip.departureDate);
            const commission = trip.bookingAmount * trip.commissionRate;
            return (
              <Card key={trip.id} className="card-hover">
                <CardContent className="p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl gradient-navy flex items-center justify-center shrink-0">
                      {trip.tripType === "cruise" ? <Ship className="w-5 h-5 text-gold-400" /> : <Plane className="w-5 h-5 text-gold-400" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div>
                          <h3 className="font-semibold text-navy-900">{trip.title}</h3>
                          <p className="text-sm text-muted-foreground">{trip.destination}</p>
                        </div>
                        <TripStatusBadge status={trip.status} />
                      </div>
                      <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{trip.clientName} · {trip.travelers} travelers</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{formatDate(trip.departureDate)} — {formatDate(trip.returnDate)}</span>
                        {trip.bookingAmount > 0 && <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{formatCurrency(trip.bookingAmount)} booked</span>}
                        {commission > 0 && <span className="flex items-center gap-1 text-gold-600 font-medium"><DollarSign className="w-3 h-3" />{formatCurrency(commission)} commission</span>}
                      </div>
                      {trip.upsells.filter(u => u.status === "suggested").length > 0 && (
                        <div className="mt-2">
                          <Badge variant="secondary" className="text-xs">
                            {trip.upsells.filter(u => u.status === "suggested").length} upsell opportunities
                          </Badge>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <div className="text-right">
                        {days > 0 ? (
                          <span className="text-xs font-semibold text-navy-900">{days} days away</span>
                        ) : days === 0 ? (
                          <span className="text-xs font-semibold text-emerald-600">Today!</span>
                        ) : (
                          <span className="text-xs text-muted-foreground">Past trip</span>
                        )}
                      </div>
                      <Button size="sm" variant="outline" asChild className="h-7 text-xs">
                        <Link href={`/trips/${trip.id}`}>View Trip</Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
