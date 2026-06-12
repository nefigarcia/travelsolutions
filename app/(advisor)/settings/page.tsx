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
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Settings, User, Bell, Sparkles, Save, Upload, CheckCircle } from "lucide-react";

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  const [profile, setProfile] = useState({
    advisorName: "Creative Travel Advisor",
    businessName: "Creative Travel Solutions",
    email: "advisor@creativetravelsolutions.com",
    phone: "(305) 555-0100",
    website: "www.creativetravelsolutions.com",
    brandColor: "#0B1F3A",
    signature: "Looking forward to planning your next adventure!\n\nWarm regards,\nYour Creative Travel Advisor\nCreative Travel Solutions\n📞 (305) 555-0100\n✉️ advisor@creativetravelsolutions.com",
  });

  const [automation, setAutomation] = useState({
    approvalMode: "manual",
    insuranceUpsell: true,
    excursionUpsell: true,
    reviewRequest: true,
    defaultFollowUpSequence: true,
  });

  const [aiSettings, setAiSettings] = useState({
    tone: "warm",
    defaultStyle: "luxury",
    responseLength: "medium",
  });

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <Topbar title="Settings" subtitle="Configure your advisor profile and preferences" />
      <div className="p-6 space-y-6 max-w-3xl">
        <PageHeader title="Settings" description="Manage your advisor profile, automation preferences, and AI configuration." icon={Settings} />

        {saved && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm">
            <CheckCircle className="w-4 h-4 shrink-0" />
            Settings saved successfully!
          </div>
        )}

        {/* Advisor Profile */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <User className="w-4 h-4 text-gold-600" />Advisor Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 mb-2">
              <div className="w-16 h-16 rounded-xl gradient-navy flex items-center justify-center text-white text-xl font-bold">
                CTS
              </div>
              <Button variant="outline" size="sm" className="gap-1.5">
                <Upload className="w-3.5 h-3.5" />Upload Logo
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>Advisor Name</Label>
                <Input value={profile.advisorName} onChange={(e) => setProfile((p) => ({ ...p, advisorName: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Business Name</Label>
                <Input value={profile.businessName} onChange={(e) => setProfile((p) => ({ ...p, businessName: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input type="email" value={profile.email} onChange={(e) => setProfile((p) => ({ ...p, email: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input value={profile.phone} onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Website</Label>
                <Input value={profile.website} onChange={(e) => setProfile((p) => ({ ...p, website: e.target.value }))} />
              </div>
              <div className="space-y-1.5">
                <Label>Brand Color</Label>
                <div className="flex gap-2">
                  <Input type="color" value={profile.brandColor} onChange={(e) => setProfile((p) => ({ ...p, brandColor: e.target.value }))} className="w-12 h-10 p-1 cursor-pointer" />
                  <Input value={profile.brandColor} onChange={(e) => setProfile((p) => ({ ...p, brandColor: e.target.value }))} className="font-mono" />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Email Signature</Label>
              <Textarea
                value={profile.signature}
                onChange={(e) => setProfile((p) => ({ ...p, signature: e.target.value }))}
                className="h-28 font-mono text-xs"
              />
            </div>
          </CardContent>
        </Card>

        {/* Automation Settings */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Bell className="w-4 h-4 text-gold-600" />Automation Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-1.5">
              <Label>Follow-Up Approval Mode</Label>
              <Select value={automation.approvalMode} onValueChange={(v) => setAutomation((a) => ({ ...a, approvalMode: v }))}>
                <SelectTrigger className="w-64">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="manual">Manual — approve each message</SelectItem>
                  <SelectItem value="auto">Automatic — send without review</SelectItem>
                  <SelectItem value="high_value">Auto except high-value upsells</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Separator />

            {[
              { key: "insuranceUpsell", label: "Insurance Upsell Reminder", desc: "Include travel insurance suggestion in every booking confirmation" },
              { key: "excursionUpsell", label: "Excursion Upsell (90 days out)", desc: "Automatically suggest excursions 90 days before departure" },
              { key: "reviewRequest", label: "Review/Referral Request", desc: "Send review request 7 days after return" },
              { key: "defaultFollowUpSequence", label: "Use Default Follow-Up Sequence", desc: "Apply the standard 11-step sequence to all new bookings" },
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">{setting.label}</Label>
                  <p className="text-xs text-muted-foreground mt-0.5">{setting.desc}</p>
                </div>
                <Switch
                  checked={automation[setting.key as keyof typeof automation] as boolean}
                  onCheckedChange={(v) => setAutomation((a) => ({ ...a, [setting.key]: v }))}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* AI Settings */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-600" />AI Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <Label>Default Tone</Label>
                <Select value={aiSettings.tone} onValueChange={(v) => setAiSettings((a) => ({ ...a, tone: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="warm">Warm & Friendly</SelectItem>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="excited">Excited & Energetic</SelectItem>
                    <SelectItem value="short">Short & Direct</SelectItem>
                    <SelectItem value="family">Family-Friendly</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Default Travel Style</Label>
                <Select value={aiSettings.defaultStyle} onValueChange={(v) => setAiSettings((a) => ({ ...a, defaultStyle: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="luxury">Luxury</SelectItem>
                    <SelectItem value="budget">Budget-Friendly</SelectItem>
                    <SelectItem value="family">Family</SelectItem>
                    <SelectItem value="romantic">Romantic</SelectItem>
                    <SelectItem value="adventure">Adventure</SelectItem>
                    <SelectItem value="all_inclusive">All-Inclusive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Response Length</Label>
                <Select value={aiSettings.responseLength} onValueChange={(v) => setAiSettings((a) => ({ ...a, responseLength: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="short">Short (1-2 paragraphs)</SelectItem>
                    <SelectItem value="medium">Medium (3-4 paragraphs)</SelectItem>
                    <SelectItem value="long">Detailed (5+ paragraphs)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="p-3 rounded-lg bg-gold-50 border border-gold-200 text-sm text-gold-800">
              <strong>Pro tip:</strong> "Warm & Friendly" tone with "Medium" length produces the best client engagement results for most travel advisors.
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button size="lg" onClick={handleSave} className="gap-2 min-w-32">
            <Save className="w-4 h-4" />
            {saved ? "Saved!" : "Save Settings"}
          </Button>
        </div>
      </div>
    </div>
  );
}
