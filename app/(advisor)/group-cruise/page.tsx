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
import { InquiryStatusBadge } from "@/components/StatusBadge";
import { AIOutputPanel } from "@/components/AIOutputPanel";
import { Separator } from "@/components/ui/separator";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Ship, Users, Sparkles, RefreshCw, Calendar, DollarSign,
  Phone, Mail, MessageSquare, CheckCircle, ArrowRight, Plus
} from "lucide-react";
import { mockInquiries } from "@/lib/mock-data";
import { generateCruiseResponse, type CruiseResponse } from "@/lib/ai/mock-ai";
import { formatDate, initials } from "@/lib/utils";

const statusOptions = ["new", "contacted", "waiting_client", "quote_prepared", "booked", "lost", "follow_up_needed"];

export default function GroupCruisePage() {
  const [activeTab, setActiveTab] = useState<"list" | "new">("list");
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<CruiseResponse | null>(null);
  const [form, setForm] = useState({
    groupName: "",
    contactName: "",
    email: "",
    phone: "",
    groupSize: "14",
    tripType: "cruise",
    cruiseLine: "",
    destination: "Caribbean",
    travelMonth: "",
    budgetPerPerson: "$1,200–$1,800",
    cabinPreference: "balcony",
    occasion: "",
    notes: "",
  });

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleGenerate = async () => {
    setLoading(true);
    setAiResponse(null);
    try {
      const res = await generateCruiseResponse({
        ...form,
        groupSize: parseInt(form.groupSize) || 14,
      });
      setAiResponse(res);
    } finally {
      setLoading(false);
    }
  };

  const inquiries = mockInquiries.filter((i) => i.type === "group" || i.type === "cruise" || i.tripType === "cruise");

  return (
    <div>
      <Topbar title="Cruise & Group Inquiries" subtitle="Manage and respond to group travel and cruise leads" action={{ label: "New Inquiry", onClick: () => setActiveTab("new") }} />

      <div className="p-6 space-y-5">
        <PageHeader title="Cruise & Group Inquiries" description="Handle incoming group and cruise leads with AI-assisted responses and follow-up planning." icon={Ship}>
          <div className="flex bg-slate-100 rounded-lg p-0.5">
            <button onClick={() => setActiveTab("list")} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === "list" ? "bg-white shadow-sm text-navy-900" : "text-slate-500 hover:text-slate-700"}`}>
              Inquiries ({mockInquiries.length})
            </button>
            <button onClick={() => setActiveTab("new")} className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${activeTab === "new" ? "bg-white shadow-sm text-navy-900" : "text-slate-500 hover:text-slate-700"}`}>
              New / AI Response
            </button>
          </div>
        </PageHeader>

        {activeTab === "list" && (
          <div className="space-y-3">
            {mockInquiries.map((inq) => (
              <Card key={inq.id} className="card-hover cursor-pointer">
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="w-10 h-10 shrink-0">
                      <AvatarFallback className="bg-navy-900 text-white text-sm">{initials(inq.clientName)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <h3 className="font-semibold text-navy-900">{inq.clientName}</h3>
                          {inq.groupName && <p className="text-xs text-muted-foreground">{inq.groupName}</p>}
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <InquiryStatusBadge status={inq.status} />
                          <Badge variant="muted" className="text-xs">{inq.tripType.replace("_", " ")}</Badge>
                        </div>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><Ship className="w-3 h-3" />{inq.destination}</span>
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" />{inq.travelers} travelers</span>
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{inq.travelDates}</span>
                        <span className="flex items-center gap-1"><DollarSign className="w-3 h-3" />{inq.budget}</span>
                      </div>
                      {inq.aiSummary && (
                        <div className="mt-2 p-2 rounded-md bg-gold-50 border border-gold-100">
                          <p className="text-xs text-gold-800"><span className="font-semibold">AI:</span> {inq.aiSummary}</p>
                        </div>
                      )}
                      <div className="mt-3 flex flex-wrap gap-2">
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                          <Mail className="w-3 h-3" />Send Response
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                          <Phone className="w-3 h-3" />Call
                        </Button>
                        <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                          <Sparkles className="w-3 h-3" />AI Assist
                        </Button>
                        <Select defaultValue={inq.status} onValueChange={() => {}}>
                          <SelectTrigger className="h-7 text-xs w-36">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {statusOptions.map((s) => <SelectItem key={s} value={s}>{s.replace("_", " ")}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "new" && (
          <div className="grid grid-cols-1 xl:grid-cols-5 gap-6">
            {/* Input form */}
            <Card className="xl:col-span-2">
              <CardHeader className="pb-3"><CardTitle className="text-base">Group / Cruise Inquiry Details</CardTitle></CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5 col-span-2">
                    <Label>Group Name</Label>
                    <Input placeholder="e.g. Williams Family Reunion" value={form.groupName} onChange={(e) => update("groupName", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Contact Person *</Label>
                    <Input placeholder="Full name" value={form.contactName} onChange={(e) => update("contactName", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Group Size *</Label>
                    <Input type="number" min="2" value={form.groupSize} onChange={(e) => update("groupSize", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Email</Label>
                    <Input type="email" placeholder="email@example.com" value={form.email} onChange={(e) => update("email", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Phone</Label>
                    <Input placeholder="(305) 555-0000" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                  </div>
                </div>

                <Separator />

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Trip Type</Label>
                    <Select onValueChange={(v) => update("tripType", v)} defaultValue="cruise">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["cruise", "family_reunion", "church_group", "corporate", "friends_trip", "birthday", "wedding_group", "school_group", "incentive"].map((t) => (
                          <SelectItem key={t} value={t}>{t.replace("_", " ")}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Cruise Line Preference</Label>
                    <Select onValueChange={(v) => update("cruiseLine", v)}>
                      <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                      <SelectContent>
                        {["Royal Caribbean", "Carnival", "Norwegian", "MSC", "Celebrity", "Holland America", "Princess"].map((l) => (
                          <SelectItem key={l} value={l}>{l}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Destination</Label>
                    <Input placeholder="e.g. Caribbean" value={form.destination} onChange={(e) => update("destination", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Travel Month</Label>
                    <Input placeholder="e.g. March 2025" value={form.travelMonth} onChange={(e) => update("travelMonth", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Budget Per Person</Label>
                    <Input placeholder="e.g. $1,200–$1,800" value={form.budgetPerPerson} onChange={(e) => update("budgetPerPerson", e.target.value)} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Cabin Preference</Label>
                    <Select onValueChange={(v) => update("cabinPreference", v)} defaultValue="balcony">
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["interior", "ocean view", "balcony", "suite", "mix"].map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Special Occasion</Label>
                    <Input placeholder="e.g. 50th birthday, family reunion" value={form.occasion} onChange={(e) => update("occasion", e.target.value)} />
                  </div>
                  <div className="space-y-1.5 col-span-2">
                    <Label>Notes</Label>
                    <Textarea placeholder="Any special requirements, accessibility needs, dietary restrictions..." value={form.notes} onChange={(e) => update("notes", e.target.value)} className="h-20" />
                  </div>
                </div>

                <Button className="w-full gap-2" onClick={handleGenerate} disabled={loading || !form.contactName}>
                  {loading ? <><RefreshCw className="w-4 h-4 animate-spin" />Generating...</> : <><Sparkles className="w-4 h-4" />Generate AI Response</>}
                </Button>
              </CardContent>
            </Card>

            {/* AI Output */}
            <div className="xl:col-span-3 space-y-4">
              {!aiResponse && !loading && (
                <div className="flex flex-col items-center justify-center py-16 text-center border-2 border-dashed border-gold-200 rounded-xl bg-gold-50/30">
                  <Ship className="w-12 h-12 text-gold-300 mb-3" />
                  <h3 className="font-semibold text-navy-900 mb-1">Ready to generate cruise response</h3>
                  <p className="text-sm text-muted-foreground max-w-xs">Enter the group inquiry details and click Generate AI Response.</p>
                </div>
              )}

              {(aiResponse || loading) && (
                <div className="space-y-4">
                  {/* Lead Summary */}
                  <Card className="border-blue-100 bg-sky-50/50">
                    <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2 text-blue-700"><Sparkles className="w-4 h-4" />Lead Summary</CardTitle></CardHeader>
                    <CardContent className="p-4 pt-0">
                      {loading ? <div className="h-12 bg-blue-200/50 rounded animate-pulse" /> : (
                        <p className="text-sm text-slate-700">{aiResponse?.leadSummary}</p>
                      )}
                    </CardContent>
                  </Card>

                  {/* Recommended Options */}
                  {!loading && aiResponse && (
                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm">Recommended Options</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0 space-y-3">
                        {aiResponse.recommendedOptions.map((opt, i) => (
                          <div key={i} className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="text-sm font-semibold text-navy-900">{opt.option}</p>
                              <Badge variant="secondary" className="text-xs shrink-0">{opt.priceRange}</Badge>
                            </div>
                            <p className="text-xs text-slate-600">{opt.description}</p>
                          </div>
                        ))}
                      </CardContent>
                    </Card>
                  )}

                  {/* Questions to ask */}
                  {!loading && aiResponse && (
                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><MessageSquare className="w-4 h-4 text-gold-600" />Questions to Ask Next</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <ul className="space-y-1.5">
                          {aiResponse.questionsToAsk.map((q, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                              <span className="text-gold-500 font-bold mt-0.5">{i + 1}.</span>{q}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Follow-up schedule */}
                  {!loading && aiResponse && (
                    <Card>
                      <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Calendar className="w-4 h-4 text-gold-600" />Recommended Follow-Up Schedule</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <div className="space-y-2">
                          {aiResponse.followUpSchedule.map((step, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="w-14 text-xs font-semibold text-gold-700 shrink-0 pt-0.5">{step.day}</div>
                              <div className="flex-1 text-xs text-slate-700 pb-2 border-b border-dashed border-slate-200 last:border-0">{step.action}</div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Upsells */}
                  {!loading && aiResponse && (
                    <Card className="border-gold-200 bg-gold-50/30">
                      <CardHeader className="pb-2"><CardTitle className="text-sm text-gold-800">Upsell Ideas</CardTitle></CardHeader>
                      <CardContent className="p-4 pt-0">
                        <ul className="space-y-1 grid grid-cols-1 md:grid-cols-2">
                          {aiResponse.upsellIdeas.map((u, i) => (
                            <li key={i} className="text-xs text-slate-700 flex items-start gap-2">
                              <span className="text-gold-500">✦</span>{u}
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  )}

                  {/* Client response */}
                  <AIOutputPanel
                    title="Client-Ready Response"
                    content={aiResponse?.clientResponse || ""}
                    onRegenerate={handleGenerate}
                    loading={loading}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
