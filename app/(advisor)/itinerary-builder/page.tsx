"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { AIOutputPanel } from "@/components/AIOutputPanel";
import {
  Sparkles, Copy, FileText, Save, Send, RefreshCw, MapPin, Calendar,
  Users, DollarSign, Hotel, Star, CheckCircle, Plane, Utensils, Car,
} from "lucide-react";
import { generateItinerary, type ItineraryOutput } from "@/lib/ai/mock-ai";
import { formatCurrency } from "@/lib/utils";

const travelStyles = ["Luxury", "Budget-Friendly", "Family-Friendly", "Romantic", "Adventure", "Relaxation", "All-Inclusive", "Cruise", "Cultural", "Group Travel", "Honeymoon", "Destination Wedding"];
const tripPurposes = ["Anniversary", "Honeymoon", "Family Vacation", "Birthday Trip", "Girls/Guys Trip", "Corporate/Incentive", "Destination Wedding", "Solo Adventure", "Retirement Trip", "General Vacation"];

const defaultInput = {
  destination: "",
  departureCity: "",
  startDate: "",
  endDate: "",
  travelers: "2",
  budget: "$3,000–$5,000",
  travelStyle: "",
  tripPurpose: "",
  hotelPreference: "4-5 star resort",
  activityPreferences: "mix of relaxation and adventure",
  foodPreferences: "local cuisine and fine dining",
  mustSee: "",
  thingsToAvoid: "",
  advisorNotes: "",
};

export default function ItineraryBuilderPage() {
  const [form, setForm] = useState(defaultInput);
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<ItineraryOutput | null>(null);
  const [copied, setCopied] = useState(false);

  const update = (key: string, val: string) => setForm((prev) => ({ ...prev, [key]: val }));

  const handleGenerate = async () => {
    setLoading(true);
    setItinerary(null);
    try {
      const result = await generateItinerary({
        ...form,
        travelers: parseInt(form.travelers) || 2,
      });
      setItinerary(result);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (!itinerary) return;
    navigator.clipboard.writeText(itinerary.clientMessage);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <Topbar title="AI Itinerary Builder" subtitle="Generate professional itinerary drafts in seconds" />
      <div className="p-6 space-y-6">
        <PageHeader title="AI Itinerary Builder" description="Fill in the trip details and let AI create a professional, client-ready itinerary draft." icon={Sparkles} />

        <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
          {/* Input Form */}
          <Card className="xl:col-span-2">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Trip Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Destination *</Label>
                  <Input placeholder="e.g. Cancun, Mexico" value={form.destination} onChange={(e) => update("destination", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Departure City *</Label>
                  <Input placeholder="e.g. Miami, FL" value={form.departureCity} onChange={(e) => update("departureCity", e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Start Date</Label>
                  <Input type="date" value={form.startDate} onChange={(e) => update("startDate", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>End Date</Label>
                  <Input type="date" value={form.endDate} onChange={(e) => update("endDate", e.target.value)} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Travelers</Label>
                  <Input type="number" min="1" max="50" value={form.travelers} onChange={(e) => update("travelers", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Budget Range</Label>
                  <Select onValueChange={(v) => update("budget", v)} defaultValue={form.budget}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      {["Under $2,000", "$2,000–$4,000", "$3,000–$5,000", "$5,000–$8,000", "$8,000–$12,000", "$12,000–$20,000", "$20,000+"].map((b) => (
                        <SelectItem key={b} value={b}>{b}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Travel Style</Label>
                  <Select onValueChange={(v) => update("travelStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select style" /></SelectTrigger>
                    <SelectContent>
                      {travelStyles.map((s) => <SelectItem key={s} value={s.toLowerCase()}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Trip Purpose</Label>
                  <Select onValueChange={(v) => update("tripPurpose", v)}>
                    <SelectTrigger><SelectValue placeholder="Select purpose" /></SelectTrigger>
                    <SelectContent>
                      {tripPurposes.map((p) => <SelectItem key={p} value={p.toLowerCase()}>{p}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Hotel Preference</Label>
                <Input placeholder="e.g. 4-5 star resort, adults-only" value={form.hotelPreference} onChange={(e) => update("hotelPreference", e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <Label>Activity Preferences</Label>
                <Input placeholder="e.g. beach, excursions, spa, nightlife" value={form.activityPreferences} onChange={(e) => update("activityPreferences", e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <Label>Must-See / Special Requests</Label>
                <Input placeholder="e.g. Chichen Itza, catamaran tour" value={form.mustSee} onChange={(e) => update("mustSee", e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <Label>Things to Avoid</Label>
                <Input placeholder="e.g. crowded resorts, seafood" value={form.thingsToAvoid} onChange={(e) => update("thingsToAvoid", e.target.value)} />
              </div>

              <div className="space-y-1.5">
                <Label>Advisor Notes (Internal)</Label>
                <Textarea placeholder="Notes for this itinerary (not shown to client)..." value={form.advisorNotes} onChange={(e) => update("advisorNotes", e.target.value)} className="h-20" />
              </div>

              <Button className="w-full gap-2" onClick={handleGenerate} disabled={loading || !form.destination}>
                {loading ? <><RefreshCw className="w-4 h-4 animate-spin" />Generating...</> : <><Sparkles className="w-4 h-4" />Generate Itinerary</>}
              </Button>
            </CardContent>
          </Card>

          {/* Output Panel */}
          <div className="xl:col-span-3 space-y-4">
            {!itinerary && !loading && (
              <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-gold-200 rounded-xl bg-gold-50/30">
                <Sparkles className="w-12 h-12 text-gold-300 mb-3" />
                <h3 className="font-semibold text-navy-900 mb-1">Ready to generate</h3>
                <p className="text-sm text-muted-foreground max-w-xs">Fill in the trip details on the left and click Generate Itinerary to get a professional draft in seconds.</p>
              </div>
            )}

            {(itinerary || loading) && (
              <div className="space-y-4">
                {/* Action bar */}
                {itinerary && (
                  <div className="flex flex-wrap gap-2">
                    <Button size="sm" onClick={handleGenerate} variant="outline" className="gap-1.5">
                      <RefreshCw className="w-3.5 h-3.5" />Regenerate
                    </Button>
                    <Button size="sm" onClick={handleCopy} variant="outline" className="gap-1.5">
                      <Copy className="w-3.5 h-3.5" />{copied ? "Copied!" : "Copy Client Message"}
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1.5">
                      <Save className="w-3.5 h-3.5" />Save as Trip
                    </Button>
                    <Button size="sm" variant="outline" className="gap-1.5">
                      <FileText className="w-3.5 h-3.5" />Export PDF
                    </Button>
                    <Button size="sm" className="gap-1.5">
                      <Send className="w-3.5 h-3.5" />Send Email Draft
                    </Button>
                  </div>
                )}

                {/* Title */}
                {loading ? (
                  <div className="h-8 bg-slate-200 rounded animate-pulse w-2/3" />
                ) : (
                  <h2 className="text-xl font-bold text-navy-900">{itinerary?.title}</h2>
                )}

                {/* Client Summary */}
                {loading ? (
                  <Card className="animate-pulse"><CardContent className="p-4"><div className="space-y-2"><div className="h-4 bg-slate-200 rounded w-full" /><div className="h-4 bg-slate-200 rounded w-5/6" /></div></CardContent></Card>
                ) : itinerary && (
                  <Card className="border-blue-100 bg-sky-50/50">
                    <CardContent className="p-4 space-y-2">
                      <div className="flex items-center gap-2 text-blue-700 font-semibold text-sm mb-1">
                        <Users className="w-4 h-4" />Client Summary
                      </div>
                      <p className="text-sm text-slate-700">{itinerary.clientSummary}</p>
                      <Separator className="my-2" />
                      <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm mb-1">
                        <CheckCircle className="w-4 h-4" />Why This Trip Fits
                      </div>
                      <p className="text-sm text-slate-700">{itinerary.tripFit}</p>
                    </CardContent>
                  </Card>
                )}

                {/* Day-by-day */}
                {loading ? (
                  <div className="space-y-2 animate-pulse">
                    {[1, 2, 3].map((i) => <div key={i} className="h-20 bg-slate-200 rounded-xl" />)}
                  </div>
                ) : itinerary && (
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-gold-600" />Day-by-Day Itinerary
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 pt-0 space-y-3">
                      {itinerary.days.map((day) => (
                        <div key={day.day} className="flex gap-3">
                          <div className="w-8 h-8 rounded-lg gradient-navy flex items-center justify-center shrink-0 text-white text-xs font-bold">
                            {day.day}
                          </div>
                          <div>
                            <div className="font-semibold text-sm text-navy-900">{day.title}</div>
                            <div className="text-xs text-slate-600 mt-0.5 leading-relaxed">{day.description}</div>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Hotels, Activities, Budget, Upsells in grid */}
                {itinerary && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Hotel className="w-4 h-4 text-gold-600" />Hotel Options</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <ul className="space-y-1.5">
                          {itinerary.hotels.map((h, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                              <Star className="w-3 h-3 text-gold-500 mt-0.5 shrink-0" />{h}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><MapPin className="w-4 h-4 text-gold-600" />Activities</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <ul className="space-y-1.5">
                          {itinerary.activities.map((a, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                              <CheckCircle className="w-3 h-3 text-emerald-500 mt-0.5 shrink-0" />{a}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><DollarSign className="w-4 h-4 text-gold-600" />Budget Breakdown</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="space-y-1.5">
                          {itinerary.budgetBreakdown.map((b, i) => (
                            <div key={i} className="flex justify-between text-xs">
                              <span className="text-slate-600">{b.category}</span>
                              <span className="font-medium text-navy-900">{b.amount}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="border-gold-200 bg-gold-50/30">
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2 text-gold-800"><Sparkles className="w-4 h-4" />Upsell Opportunities</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <ul className="space-y-1.5">
                          {itinerary.upsells.map((u, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                              <span className="text-gold-500 mt-0.5">✦</span>{u}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Client message */}
                {itinerary && (
                  <AIOutputPanel
                    title="Client-Ready Message"
                    content={itinerary.clientMessage}
                    onRegenerate={handleGenerate}
                    loading={loading}
                  />
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
