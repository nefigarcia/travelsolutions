"use client";

import { use } from "react";
import { Topbar } from "@/components/Topbar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TripStatusBadge } from "@/components/StatusBadge";
import { Separator } from "@/components/ui/separator";
import {
  Plane, Ship, Calendar, Users, DollarSign, ArrowLeft,
  Sparkles, CheckCircle, Clock, AlertCircle, Hotel, FileText, Bell
} from "lucide-react";
import { mockTrips, mockFollowUps } from "@/lib/mock-data";
import { formatCurrency, formatDate, daysUntil } from "@/lib/utils";
import { generateUpsellSuggestions } from "@/lib/ai/mock-ai";
import Link from "next/link";
import { notFound } from "next/navigation";

const upsellStatusColors = { suggested: "bg-slate-100 text-slate-600", offered: "bg-amber-100 text-amber-700", accepted: "bg-emerald-100 text-emerald-700", declined: "bg-red-100 text-red-600" };

export default function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const trip = mockTrips.find((t) => t.id === id);
  if (!trip) notFound();

  const followUps = mockFollowUps.filter((f) => f.tripId === id);
  const aiUpsells = generateUpsellSuggestions({ tripType: trip.tripType, destination: trip.destination, travelers: trip.travelers, bookingAmount: trip.bookingAmount });
  const days = daysUntil(trip.departureDate);
  const commission = trip.bookingAmount * trip.commissionRate;

  return (
    <div>
      <Topbar title={trip.title} subtitle={`${trip.destination} · ${trip.travelers} travelers`} />
      <div className="p-6 space-y-5">
        <Button variant="ghost" size="sm" asChild className="gap-1.5 -ml-2 text-muted-foreground">
          <Link href="/trips"><ArrowLeft className="w-3.5 h-3.5" />Back to Trips</Link>
        </Button>

        {/* Header */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="md:col-span-2">
            <CardContent className="p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap mb-4">
                <div>
                  <h2 className="text-xl font-bold text-navy-900">{trip.title}</h2>
                  <p className="text-sm text-muted-foreground">{trip.destination}</p>
                </div>
                <TripStatusBadge status={trip.status} />
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Client</p>
                  <p className="font-medium text-navy-900">{trip.clientName}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Travelers</p>
                  <p className="font-medium text-navy-900">{trip.travelers} travelers</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Departure</p>
                  <p className="font-medium text-navy-900">{formatDate(trip.departureDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Return</p>
                  <p className="font-medium text-navy-900">{formatDate(trip.returnDate)}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Vendor</p>
                  <p className="font-medium text-navy-900">{trip.vendor}</p>
                </div>
                {trip.confirmationNumber && (
                  <div>
                    <p className="text-xs text-muted-foreground">Confirmation #</p>
                    <p className="font-medium text-navy-900 font-mono text-xs">{trip.confirmationNumber}</p>
                  </div>
                )}
                {trip.finalPaymentDate && (
                  <div>
                    <p className="text-xs text-muted-foreground">Final Payment Due</p>
                    <p className={`font-medium ${daysUntil(trip.finalPaymentDate) < 30 ? "text-amber-600" : "text-navy-900"}`}>
                      {formatDate(trip.finalPaymentDate)}
                    </p>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <div className="space-y-3">
            <Card className="bg-gradient-to-br from-gold-50 to-amber-50 border-gold-200">
              <CardContent className="p-4 space-y-2">
                <div className="text-xs text-gold-600 font-semibold uppercase tracking-wide">Commission Summary</div>
                <div>
                  <div className="text-2xl font-bold text-gold-700">{formatCurrency(commission)}</div>
                  <div className="text-xs text-gold-600">Estimated ({Math.round(trip.commissionRate * 100)}% of booking)</div>
                </div>
                <Separator className="border-gold-200" />
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Booking amount</span>
                  <span className="font-semibold text-navy-900">{formatCurrency(trip.bookingAmount)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Budget</span>
                  <span className="font-medium text-navy-900">{formatCurrency(trip.budget)}</span>
                </div>
              </CardContent>
            </Card>

            <div className={`rounded-xl p-3 flex items-center gap-3 ${days > 30 ? "bg-slate-50 border" : days > 7 ? "bg-amber-50 border border-amber-200" : "bg-red-50 border border-red-200"}`}>
              <Clock className={`w-5 h-5 shrink-0 ${days > 30 ? "text-slate-500" : days > 7 ? "text-amber-600" : "text-red-600"}`} />
              <div>
                <div className={`font-semibold text-sm ${days > 30 ? "text-slate-700" : days > 7 ? "text-amber-700" : "text-red-700"}`}>
                  {days > 0 ? `${days} days until departure` : "Trip completed or in progress"}
                </div>
                <div className="text-xs text-muted-foreground">{formatDate(trip.departureDate)}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="upsells">
          <TabsList>
            <TabsTrigger value="upsells">Upsells</TabsTrigger>
            <TabsTrigger value="followups">Follow-Ups ({followUps.length})</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          <TabsContent value="upsells" className="mt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Current upsells */}
              <Card>
                <CardHeader className="pb-2"><CardTitle className="text-sm">Upsell Tracker</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                  {trip.upsells.map((u) => (
                    <div key={u.id} className="flex items-center justify-between gap-2 p-2 rounded-lg bg-slate-50">
                      <div>
                        <p className="text-sm font-medium text-navy-900">{u.type}</p>
                        <p className="text-xs text-muted-foreground">{u.description}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-xs font-semibold text-gold-600">{formatCurrency(u.estimatedValue)}</span>
                        <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${upsellStatusColors[u.status]}`}>{u.status}</span>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* AI upsell suggestions */}
              <Card className="border-gold-200 bg-gold-50/30">
                <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2 text-gold-800"><Sparkles className="w-4 h-4" />AI Upsell Suggestions</CardTitle></CardHeader>
                <CardContent className="p-4 pt-0 space-y-2">
                  {aiUpsells.map((u, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                      <span className="text-gold-500 mt-0.5">✦</span>{u}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="followups" className="mt-4 space-y-3">
            {followUps.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground text-sm">No follow-ups scheduled for this trip.</div>
            ) : (
              followUps.map((fu) => (
                <Card key={fu.id}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-navy-900 text-sm">{fu.type}</h4>
                          {fu.requiresApproval && <Badge variant="warning" className="text-xs">Needs approval</Badge>}
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{fu.triggerTiming} · {formatDate(fu.scheduledDate)}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{fu.message}</p>
                      </div>
                      <Badge variant={fu.status === "sent" ? "success" : fu.status === "pending" ? "warning" : "muted"} className="text-xs shrink-0">
                        {fu.status}
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>

          <TabsContent value="notes" className="mt-4">
            <Card>
              <CardContent className="p-5">
                <h4 className="font-semibold text-sm text-navy-900 mb-2">Trip Notes</h4>
                <p className="text-sm text-slate-700 leading-relaxed">{trip.notes || "No notes added."}</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
