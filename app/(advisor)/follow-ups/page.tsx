"use client";

import { useState } from "react";
import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Bell, Send, CheckCircle, Clock, Sparkles, Calendar, Mail, Shield, RefreshCw } from "lucide-react";
import { mockFollowUps, mockTrips } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";
import { generateFollowUpSequence } from "@/lib/ai/mock-ai";

const defaultSequence = [
  { timing: "Immediately", type: "Booking Confirmation", description: "Confirm the booking, share all details, build excitement." },
  { timing: "7 days after booking", type: "Travel Insurance Reminder", description: "Recommend Allianz or similar plan. High commission." },
  { timing: "90 days before departure", type: "Excursion Recommendations", description: "Share top excursion picks for the destination." },
  { timing: "60 days before departure", type: "Document Reminder", description: "Passport check, travel insurance, any visas needed." },
  { timing: "30 days before departure", type: "Final Payment Reminder", description: "Remind client of final payment deadline." },
  { timing: "14 days before departure", type: "Packing Tips", description: "Send destination-specific packing checklist." },
  { timing: "7 days before departure", type: "Pre-Trip Checklist", description: "Online check-in, transfer confirmation, emergency contacts." },
  { timing: "1 day before departure", type: "Day-Before Reminder", description: "Check-in open, pack documents, transfer pickup time." },
  { timing: "1 day after return", type: "Welcome Home", description: "Welcome home message, ask how the trip went." },
  { timing: "7 days after return", type: "Review Request", description: "Request Google review + referral offer." },
  { timing: "30 days after return", type: "Future Trip Suggestion", description: "Re-engage with next travel idea based on preferences." },
];

export default function FollowUpsPage() {
  const [generating, setGenerating] = useState(false);
  const [generatedSequence, setGeneratedSequence] = useState<{ timing: string; type: string; subject: string; message: string }[] | null>(null);
  const [settings, setSettings] = useState({
    autoApprove: false,
    insuranceUpsell: true,
    excursionUpsell: true,
    reviewRequest: true,
  });

  const pending = mockFollowUps.filter((f) => f.status === "pending");
  const sent = mockFollowUps.filter((f) => f.status === "sent");

  const handleGenerate = async () => {
    setGenerating(true);
    const result = await generateFollowUpSequence({
      clientName: "Sarah Johnson",
      destination: "Cancun",
      departureDate: "2024-08-10",
      returnDate: "2024-08-17",
      tripType: "All-Inclusive",
      bookingAmount: 5200,
    });
    setGeneratedSequence(result.steps);
    setGenerating(false);
  };

  return (
    <div>
      <Topbar title="Follow-Up Automation" subtitle="Manage automated client touchpoints and upsell sequences" />
      <div className="p-6 space-y-6">
        <PageHeader title="Follow-Up Automation" description="Set up automated follow-up sequences to delight clients and never miss an upsell opportunity." icon={Bell} />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Queue */}
          <div className="lg:col-span-2 space-y-4">
            {/* Pending approvals */}
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-500" />Pending Follow-Ups
                    <Badge variant="warning">{pending.length}</Badge>
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-3">
                {pending.map((fu) => (
                  <div key={fu.id} className="border rounded-xl p-4 space-y-2">
                    <div className="flex items-start justify-between gap-2 flex-wrap">
                      <div>
                        <h4 className="font-semibold text-navy-900 text-sm">{fu.type}</h4>
                        <p className="text-xs text-muted-foreground">{fu.clientName} · Due {formatDate(fu.scheduledDate)}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        {fu.requiresApproval && <Badge variant="warning" className="text-xs">Approval needed</Badge>}
                        <Badge variant="muted" className="text-xs">{fu.triggerTiming}</Badge>
                      </div>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 rounded-lg p-2.5">
                      {fu.message.slice(0, 200)}...
                    </p>
                    <div className="flex gap-2 flex-wrap">
                      <Button size="sm" className="h-7 text-xs gap-1">
                        <Send className="w-3 h-3" />Send Now
                      </Button>
                      <Button size="sm" variant="outline" className="h-7 text-xs gap-1">
                        <Mail className="w-3 h-3" />Edit Message
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-muted-foreground">
                        Skip
                      </Button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Sent */}
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />Recently Sent
                  <Badge variant="success">{sent.length}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 space-y-2">
                {sent.map((fu) => (
                  <div key={fu.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy-900">{fu.type}</p>
                      <p className="text-xs text-muted-foreground">{fu.clientName} · Sent {formatDate(fu.scheduledDate)}</p>
                    </div>
                    <Badge variant="success" className="text-xs">Sent</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* AI Sequence Generator */}
            <Card className="border-gold-200 bg-gold-50/30">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base flex items-center gap-2 text-gold-800">
                    <Sparkles className="w-4 h-4" />AI Sequence Generator
                  </CardTitle>
                  <Button size="sm" onClick={handleGenerate} disabled={generating} className="gap-1.5 h-8 text-xs">
                    {generating ? <><RefreshCw className="w-3 h-3 animate-spin" />Generating...</> : <><Sparkles className="w-3 h-3" />Generate for Trip</>}
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-0">
                {generatedSequence ? (
                  <div className="space-y-2">
                    {generatedSequence.slice(0, 5).map((step, i) => (
                      <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white border border-gold-200">
                        <div className="w-6 h-6 rounded-full gradient-gold flex items-center justify-center shrink-0 text-white text-xs font-bold">{i + 1}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-navy-900">{step.type}</p>
                            <Badge variant="muted" className="text-xs">{step.timing}</Badge>
                          </div>
                          <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{step.message.slice(0, 120)}...</p>
                        </div>
                      </div>
                    ))}
                    <p className="text-xs text-muted-foreground text-center">{generatedSequence.length - 5} more steps not shown</p>
                  </div>
                ) : (
                  <p className="text-sm text-gold-700">Click "Generate for Trip" to create a full AI-powered follow-up sequence for any booked trip.</p>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: Settings + Default sequence */}
          <div className="space-y-4">
            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-sm">Automation Settings</CardTitle></CardHeader>
              <CardContent className="p-4 pt-0 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Auto-Send Approvals</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">Skip manual approval for standard messages</p>
                  </div>
                  <Switch checked={settings.autoApprove} onCheckedChange={(v) => setSettings((s) => ({ ...s, autoApprove: v }))} />
                </div>
                <Separator />
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Insurance Upsell</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">Include in every booking confirmation</p>
                  </div>
                  <Switch checked={settings.insuranceUpsell} onCheckedChange={(v) => setSettings((s) => ({ ...s, insuranceUpsell: v }))} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Excursion Upsell</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">Suggest excursions 90 days before departure</p>
                  </div>
                  <Switch checked={settings.excursionUpsell} onCheckedChange={(v) => setSettings((s) => ({ ...s, excursionUpsell: v }))} />
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="text-sm font-medium">Review Request</Label>
                    <p className="text-xs text-muted-foreground mt-0.5">Send 7 days after return</p>
                  </div>
                  <Switch checked={settings.reviewRequest} onCheckedChange={(v) => setSettings((s) => ({ ...s, reviewRequest: v }))} />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3"><CardTitle className="text-sm flex items-center gap-2"><Calendar className="w-4 h-4 text-gold-600" />Default Sequence</CardTitle></CardHeader>
              <CardContent className="p-4 pt-0">
                <div className="relative">
                  <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-slate-200" />
                  <div className="space-y-3">
                    {defaultSequence.map((step, i) => (
                      <div key={i} className="flex items-start gap-3 relative">
                        <div className="w-6 h-6 rounded-full bg-white border-2 border-navy-900 flex items-center justify-center shrink-0 text-xs font-bold text-navy-900 z-10">
                          {i + 1}
                        </div>
                        <div className="flex-1 pb-1">
                          <p className="text-xs font-semibold text-navy-900">{step.type}</p>
                          <p className="text-xs text-muted-foreground">{step.timing}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

function Separator({ className }: { className?: string }) {
  return <div className={`h-px bg-border ${className || ""}`} />;
}
