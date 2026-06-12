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
import { ClipboardList, CheckCircle, User, Plane, Sparkles, Send } from "lucide-react";

const travelStyles = ["Luxury", "Budget-Friendly", "Family-Friendly", "Romantic", "Adventure", "Relaxation", "All-Inclusive", "Cruise", "Cultural", "Group Travel", "Honeymoon", "Destination Wedding"];
const tripTypes = ["Cruise", "Resort Vacation", "All-Inclusive", "Disney / Theme Parks", "Europe Trip", "Mexico / Caribbean", "Family Vacation", "Honeymoon", "Group Trip", "Corporate Incentive Trip", "Destination Wedding", "Weekend Getaway"];
const budgetRanges = ["Under $1,500", "$1,500–$3,000", "$3,000–$5,000", "$5,000–$8,000", "$8,000–$15,000", "$15,000–$30,000", "$30,000+"];

export default function IntakePage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    preferredContact: "email",
    travelers: "2",
    childAges: "",
    destination: "",
    departureCity: "",
    startDate: "",
    endDate: "",
    flexibleDates: "no",
    budget: "",
    travelStyle: "",
    tripType: "",
    occasion: "",
    passportStatus: "valid",
    roomPreference: "",
    specialRequests: "",
  });

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div>
        <Topbar title="Client Intake" />
        <div className="p-6">
          <div className="max-w-lg mx-auto mt-12 text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-navy-900 mb-2">Inquiry Received!</h2>
            <p className="text-muted-foreground mb-6">
              Thank you for submitting your travel inquiry. Your travel advisor will review the details and be in touch within 24 hours with personalized recommendations.
            </p>
            <div className="p-4 bg-gold-50 border border-gold-200 rounded-xl text-left mb-6">
              <div className="font-semibold text-gold-800 mb-2 text-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4" />AI Advisor Preview
              </div>
              <p className="text-xs text-gold-700 leading-relaxed">
                Hi <strong>{form.fullName || "there"}</strong>! I've received your inquiry for a{" "}
                {form.tripType ? form.tripType.toLowerCase() : "trip"}{" "}
                {form.destination ? `to ${form.destination}` : ""}. I'm reviewing your preferences and will have personalized recommendations ready within 24 hours. I'm excited to help make your dream trip a reality!
              </p>
            </div>
            <div className="flex gap-3 justify-center">
              <Button onClick={() => setSubmitted(false)}>Submit Another Inquiry</Button>
              <Button variant="outline">Back to Dashboard</Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Topbar title="Client Intake Form" subtitle="Capture new client inquiries and travel preferences" />
      <div className="p-6 max-w-3xl mx-auto">
        <PageHeader
          title="Client Intake Form"
          description="Use this form to capture client details. Submit on behalf of a client or share the link directly."
          icon={ClipboardList}
        />

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Client Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <User className="w-4 h-4 text-gold-600" />Client Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Full Name *</Label>
                  <Input placeholder="e.g. Sarah Johnson" required value={form.fullName} onChange={(e) => update("fullName", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Email Address *</Label>
                  <Input type="email" placeholder="sarah@email.com" required value={form.email} onChange={(e) => update("email", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Phone Number</Label>
                  <Input placeholder="(305) 555-0000" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Preferred Contact Method</Label>
                  <Select onValueChange={(v) => update("preferredContact", v)} defaultValue="email">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="email">Email</SelectItem>
                      <SelectItem value="phone">Phone Call</SelectItem>
                      <SelectItem value="text">Text Message</SelectItem>
                      <SelectItem value="any">Any</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Number of Travelers *</Label>
                  <Input type="number" min="1" max="100" required value={form.travelers} onChange={(e) => update("travelers", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Children's Ages (if applicable)</Label>
                  <Input placeholder="e.g. 5, 8, 12" value={form.childAges} onChange={(e) => update("childAges", e.target.value)} />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Trip Info */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Plane className="w-4 h-4 text-gold-600" />Trip Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Destination or Destination Ideas *</Label>
                  <Input placeholder="e.g. Cancun, Mexico or Caribbean cruise" required value={form.destination} onChange={(e) => update("destination", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Departure City</Label>
                  <Input placeholder="e.g. Miami, FL" value={form.departureCity} onChange={(e) => update("departureCity", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Preferred Start Date</Label>
                  <Input type="date" value={form.startDate} onChange={(e) => update("startDate", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Preferred End Date</Label>
                  <Input type="date" value={form.endDate} onChange={(e) => update("endDate", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Are Dates Flexible?</Label>
                  <Select onValueChange={(v) => update("flexibleDates", v)} defaultValue="no">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes — flexible on dates</SelectItem>
                      <SelectItem value="somewhat">Somewhat — 1-2 weeks flexibility</SelectItem>
                      <SelectItem value="no">No — specific dates only</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Budget Range *</Label>
                  <Select onValueChange={(v) => update("budget", v)}>
                    <SelectTrigger><SelectValue placeholder="Select budget" /></SelectTrigger>
                    <SelectContent>
                      {budgetRanges.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Travel Style *</Label>
                  <Select onValueChange={(v) => update("travelStyle", v)}>
                    <SelectTrigger><SelectValue placeholder="Select style" /></SelectTrigger>
                    <SelectContent>
                      {travelStyles.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Trip Type *</Label>
                  <Select onValueChange={(v) => update("tripType", v)}>
                    <SelectTrigger><SelectValue placeholder="Select trip type" /></SelectTrigger>
                    <SelectContent>
                      {tripTypes.map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Trip Occasion (if any)</Label>
                  <Input placeholder="e.g. Honeymoon, 50th Birthday, Anniversary" value={form.occasion} onChange={(e) => update("occasion", e.target.value)} />
                </div>
                <div className="space-y-1.5">
                  <Label>Passport Status</Label>
                  <Select onValueChange={(v) => update("passportStatus", v)} defaultValue="valid">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="valid">Valid US Passport</SelectItem>
                      <SelectItem value="expired">Expired — needs renewal</SelectItem>
                      <SelectItem value="none">No passport</SelectItem>
                      <SelectItem value="unknown">Not sure</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>Preferred Room / Cabin Type</Label>
                  <Input placeholder="e.g. oceanview suite, balcony cabin, family suite" value={form.roomPreference} onChange={(e) => update("roomPreference", e.target.value)} />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>Special Requests or Notes</Label>
                <Textarea
                  placeholder="Dietary restrictions, accessibility needs, special occasions to celebrate, anything else we should know..."
                  value={form.specialRequests}
                  onChange={(e) => update("specialRequests", e.target.value)}
                  className="h-24"
                />
              </div>
            </CardContent>
          </Card>

          {/* Consent / Submit */}
          <Card className="border-gold-200 bg-gold-50/30">
            <CardContent className="p-5">
              <div className="flex items-start gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-gold-600 mt-0.5 shrink-0" />
                <p className="text-sm text-gold-800">
                  <strong>What happens next?</strong> Your advisor will review your inquiry and send personalized recommendations within 24 hours. AI will help generate an itinerary draft tailored specifically to your preferences.
                </p>
              </div>
              <Button type="submit" size="lg" className="w-full gap-2">
                <Send className="w-4 h-4" />
                Submit Travel Inquiry
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  );
}
