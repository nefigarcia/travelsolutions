import Link from "next/link";
import { Plane, Sparkles, Users, BarChart2, Bell, Ship, Globe, CheckCircle, ArrowRight, Star } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  { icon: Sparkles, title: "AI Itinerary Builder", desc: "Generate professional, client-ready itineraries in seconds with realistic day-by-day plans, hotel recommendations, and upsell opportunities." },
  { icon: Ship, title: "Cruise & Group Inquiries", desc: "Handle group and cruise leads intelligently. Get AI-generated response drafts, follow-up schedules, and package comparisons instantly." },
  { icon: Users, title: "Client CRM", desc: "Keep every client's preferences, trip history, and follow-up notes organized in one elegant dashboard built for travel advisors." },
  { icon: Bell, title: "Follow-Up Automation", desc: "Never miss a upsell. Automated touchpoints from booking confirmation to welcome home — travel insurance, excursions, and more." },
  { icon: BarChart2, title: "Commission Pipeline", desc: "Track estimated commissions, booking amounts, and revenue trends with a clear view of your entire business pipeline." },
  { icon: Globe, title: "Vendor & Destination Library", desc: "Your curated resource library for cruise lines, resorts, tour operators, and top destinations — with commission notes included." },
];

const testimonials = [
  { name: "Michelle T.", role: "InteleTravel Agent", text: "I went from spending 2 hours on every inquiry to 15 minutes. The AI drafts are so good my clients think I wrote them personally." },
  { name: "Robert K.", role: "Independent Travel Advisor", text: "The follow-up automation alone has increased my upsell revenue by 30%. I catch every travel insurance and excursion opportunity now." },
  { name: "Sandra M.", role: "Group Travel Specialist", text: "Managing 8 group inquiries at once used to be overwhelming. Now I have a clear pipeline with AI-drafted responses ready to send." },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="border-b border-border bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg gradient-gold flex items-center justify-center">
              <Plane className="w-4 h-4 text-white" />
            </div>
            <div>
              <div className="text-navy-900 font-bold text-sm leading-tight">Creative Travel Solutions</div>
              <div className="text-gold-600 text-xs leading-tight">AI Advisor Platform</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/dashboard">Advisor Login</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/dashboard">Open Dashboard</Link>
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-navy opacity-95" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40" />

        <div className="relative max-w-5xl mx-auto px-6 py-24 text-center">
          <div className="inline-flex items-center gap-2 bg-gold-500/20 text-gold-300 text-xs font-semibold px-4 py-2 rounded-full border border-gold-500/30 mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            AI-Powered Travel Advising Platform
          </div>

          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Plan faster.<br />
            <span className="text-gold-400">Sell smarter.</span><br />
            Follow up automatically.
          </h1>

          <p className="text-lg text-white/70 max-w-2xl mx-auto mb-8 leading-relaxed">
            The professional AI advisor platform built for InteleTravel agents, cruise specialists, and
            independent travel consultants who want to book more, earn more, and stress less.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto text-base px-8">
              <Link href="/dashboard">
                Open Advisor Dashboard
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild className="w-full sm:w-auto text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20">
              <Link href="/intake">
                Submit Client Intake
              </Link>
            </Button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-8 text-white/50 text-sm">
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-gold-400" /> No credit card required</div>
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-gold-400" /> Instant access</div>
            <div className="flex items-center gap-1.5"><CheckCircle className="w-4 h-4 text-gold-400" /> Built for advisors</div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-gold-500 py-4">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "2 hrs → 15 min", label: "Inquiry response time" },
              { value: "30%", label: "More upsell revenue" },
              { value: "10+", label: "Automated follow-ups per trip" },
              { value: "$4,850+", label: "Avg. commission pipeline" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-gold-100 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-sand/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-3">Everything you need in one dashboard</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Built specifically for travel advisors — not generic CRM software. Every feature maps to how you actually work.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <div key={feature.title} className="bg-white rounded-xl p-6 border border-border shadow-sm card-hover">
                  <div className="w-10 h-10 rounded-xl gradient-navy flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <h3 className="font-semibold text-navy-900 mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-navy-900 mb-3">Loved by travel advisors</h2>
            <div className="flex items-center justify-center gap-1 text-gold-500">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              <span className="text-sm text-muted-foreground ml-2">5.0 from 200+ advisors</span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-sky rounded-xl p-6 border border-blue-100">
                <div className="flex items-center gap-1 text-gold-500 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <div className="font-semibold text-navy-900 text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 gradient-navy">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready to transform your travel business?</h2>
          <p className="text-white/70 mb-8">Start using Creative Travel AI Advisor today — no setup fee, no contracts.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button size="lg" variant="secondary" asChild className="w-full sm:w-auto text-base px-8">
              <Link href="/dashboard">Open Advisor Dashboard <ArrowRight className="w-4 h-4 ml-1" /></Link>
            </Button>
            <Button size="lg" asChild className="w-full sm:w-auto text-base px-8 bg-white/10 hover:bg-white/20 text-white border border-white/30">
              <Link href="/intake">Submit Client Intake</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-navy-900 border-t border-white/10 py-8">
        <div className="max-w-5xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg gradient-gold flex items-center justify-center">
              <Plane className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-white/70 text-sm">Creative Travel Solutions © 2024</span>
          </div>
          <div className="flex items-center gap-6 text-white/40 text-sm">
            <Link href="/dashboard" className="hover:text-white/70 transition-colors">Dashboard</Link>
            <Link href="/intake" className="hover:text-white/70 transition-colors">Client Intake</Link>
            <Link href="/settings" className="hover:text-white/70 transition-colors">Settings</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
