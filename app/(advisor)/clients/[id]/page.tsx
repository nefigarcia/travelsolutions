"use client";

import { use } from "react";
import { Topbar } from "@/components/Topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TripStatusBadge } from "@/components/StatusBadge";
import {
  User, Mail, Phone, Calendar, Plane, DollarSign,
  MessageSquare, Star, FileText, Bell, ArrowLeft, Sparkles,
  Heart, MapPin, Shield
} from "lucide-react";
import { mockClients, mockTrips, mockFollowUps } from "@/lib/mock-data";
import { initials, formatDate, formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { notFound } from "next/navigation";

export default function ClientDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const client = mockClients.find((c) => c.id === id);
  if (!client) notFound();

  const clientTrips = mockTrips.filter((t) => t.clientId === id);
  const clientFollowUps = mockFollowUps.filter((f) => f.clientId === id);
  const totalBookingValue = clientTrips.reduce((s, t) => s + t.bookingAmount, 0);
  const totalCommission = clientTrips.reduce((s, t) => s + t.bookingAmount * t.commissionRate, 0);

  return (
    <div>
      <Topbar title={client.name} subtitle="Client Profile" />
      <div className="p-6 space-y-5">
        {/* Back button */}
        <Button variant="ghost" size="sm" asChild className="gap-1.5 -ml-2 text-muted-foreground">
          <Link href="/clients"><ArrowLeft className="w-3.5 h-3.5" />Back to Clients</Link>
        </Button>

        {/* Header */}
        <div className="flex flex-col md:flex-row gap-5">
          <Card className="flex-1">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 shrink-0">
                  <AvatarFallback className="bg-navy-900 text-white text-xl font-bold">{initials(client.name)}</AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 flex-wrap">
                    <div>
                      <h2 className="text-xl font-bold text-navy-900">{client.name}</h2>
                      <p className="text-sm text-muted-foreground">Client since {formatDate(client.createdAt)}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {client.tags.map((tag) => <Badge key={tag} variant="muted" className="text-xs">{tag}</Badge>)}
                    </div>
                  </div>
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Mail className="w-3.5 h-3.5" />{client.email}
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone className="w-3.5 h-3.5" />{client.phone}
                    </div>
                    {client.birthday && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Heart className="w-3.5 h-3.5 text-pink-500" />Birthday: {formatDate(client.birthday)}
                      </div>
                    )}
                    {client.anniversary && (
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Star className="w-3.5 h-3.5 text-gold-500" />Anniversary: {formatDate(client.anniversary)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Quick stats */}
          <div className="grid grid-cols-2 md:grid-cols-1 gap-3 md:w-52 shrink-0">
            <div className="bg-white rounded-xl border p-3 shadow-sm text-center">
              <div className="text-lg font-bold text-navy-900">{clientTrips.length}</div>
              <div className="text-xs text-muted-foreground">Total Trips</div>
            </div>
            <div className="bg-white rounded-xl border p-3 shadow-sm text-center">
              <div className="text-lg font-bold text-gold-600">{formatCurrency(totalCommission)}</div>
              <div className="text-xs text-muted-foreground">Est. Commission</div>
            </div>
            <div className="bg-white rounded-xl border p-3 shadow-sm text-center">
              <div className="text-lg font-bold text-emerald-600">{formatCurrency(totalBookingValue)}</div>
              <div className="text-xs text-muted-foreground">Total Booked</div>
            </div>
            <div className="bg-white rounded-xl border p-3 shadow-sm text-center">
              <Badge variant={client.passportStatus === "valid" ? "success" : "warning"} className="text-xs">
                <Shield className="w-3 h-3 mr-1" />Passport {client.passportStatus}
              </Badge>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="overview">
          <TabsList className="bg-slate-100">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="trips">Trips ({clientTrips.length})</TabsTrigger>
            <TabsTrigger value="followups">Follow-Ups</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><MapPin className="w-4 h-4 text-gold-600" />Travel Preferences</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                  <div className="flex flex-wrap gap-1.5">
                    {client.travelStyle.map((s) => <Badge key={s} variant="info" className="text-xs capitalize">{s.replace("_", " ")}</Badge>)}
                  </div>
                  <div className="text-sm text-slate-700">
                    <span className="text-muted-foreground text-xs">Favorite destinations: </span>
                    {client.favoriteDestinations.join(", ")}
                  </div>
                  <div className="text-sm text-slate-700">
                    <span className="text-muted-foreground text-xs">Budget range: </span>
                    {client.budgetRange}
                  </div>
                  <div className="text-sm text-slate-700">
                    <span className="text-muted-foreground text-xs">Preferred contact: </span>
                    {client.preferredContact}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Sparkles className="w-4 h-4 text-gold-600" />Upsell Opportunities</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                  {["Travel insurance renewal", "Annual travel credit", "Honeymoon anniversary upgrade", "Loyalty program enrollment"].map((u, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                      <span className="w-1.5 h-1.5 rounded-full bg-gold-400 shrink-0" />
                      {u}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trips" className="mt-4 space-y-3">
            {clientTrips.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">No trips yet for this client.</div>
            ) : (
              clientTrips.map((trip) => (
                <Card key={trip.id} className="card-hover">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-semibold text-navy-900">{trip.title}</h4>
                        <p className="text-xs text-muted-foreground">{trip.destination} · {formatDate(trip.departureDate)} — {formatDate(trip.returnDate)}</p>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <span>{trip.travelers} travelers</span>
                          <span>·</span>
                          <span>{formatCurrency(trip.bookingAmount)} booked</span>
                          <span>·</span>
                          <span className="text-gold-600">{formatCurrency(trip.bookingAmount * trip.commissionRate)} commission</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <TripStatusBadge status={trip.status} />
                        <Button size="sm" variant="outline" asChild className="h-7 text-xs">
                          <Link href={`/trips/${trip.id}`}>View Trip</Link>
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="followups" className="mt-4 space-y-3">
            {clientFollowUps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">No follow-ups scheduled.</div>
            ) : (
              clientFollowUps.map((fu) => (
                <Card key={fu.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h4 className="font-semibold text-navy-900 text-sm">{fu.type}</h4>
                        <p className="text-xs text-muted-foreground">{fu.triggerTiming} · {formatDate(fu.scheduledDate)}</p>
                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{fu.message.slice(0, 120)}...</p>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <Badge variant={fu.status === "sent" ? "success" : fu.status === "pending" ? "warning" : "muted"} className="text-xs">
                          {fu.status}
                        </Badge>
                        {fu.requiresApproval && <Badge variant="info" className="text-xs">Needs approval</Badge>}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="notes" className="mt-4">
            <Card>
              <CardContent className="p-5">
                <h4 className="font-semibold text-sm text-navy-900 mb-2">Advisor Notes</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{client.notes}</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
