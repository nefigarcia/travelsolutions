"use client";

import { Topbar } from "@/components/Topbar";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { TripStatusBadge, InquiryStatusBadge } from "@/components/StatusBadge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Users, Briefcase, DollarSign, Bell, TrendingUp, Ship, Sparkles,
  Calendar, ArrowRight, Clock, CheckCircle, AlertCircle, Plane,
} from "lucide-react";
import { dashboardStats, mockClients, mockTrips, mockInquiries, mockFollowUps } from "@/lib/mock-data";
import { formatCurrency, formatDate, daysUntil, initials } from "@/lib/utils";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Area, AreaChart } from "recharts";
import Link from "next/link";

export default function DashboardPage() {
  const upcomingTrips = mockTrips.filter((t) => t.status === "traveling_soon" || t.status === "final_payment_due");
  const pendingFollowUps = mockFollowUps.filter((f) => f.status === "pending").slice(0, 4);
  const recentInquiries = mockInquiries.slice(0, 4);
  const totalCommission = mockTrips.reduce((sum, t) => sum + t.bookingAmount * t.commissionRate, 0);

  return (
    <div>
      <Topbar title="Dashboard" subtitle="Welcome back! Here's your business overview." action={{ label: "New Inquiry", href: "/intake" }} />

      <div className="p-6 space-y-6 animate-fade-in">
        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="New Leads" value={dashboardStats.newLeads} subtitle="This week" icon={TrendingUp} variant="navy" trend={{ value: 14, label: "vs last week" }} />
          <StatCard title="Active Clients" value={dashboardStats.activeClients} subtitle="Total managed" icon={Users} variant="default" />
          <StatCard title="Trips in Planning" value={dashboardStats.tripsInPlanning} subtitle="Needs attention" icon={Briefcase} variant="default" />
          <StatCard title="Est. Commission" value={formatCurrency(totalCommission)} subtitle="From booked trips" icon={DollarSign} variant="gold" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Booked Trips" value={dashboardStats.bookedTrips} icon={CheckCircle} variant="success" />
          <StatCard title="Follow-Ups Due" value={dashboardStats.followUpsDue} subtitle="Action needed" icon={Bell} variant="warning" />
          <StatCard title="Group Inquiries" value={dashboardStats.groupInquiries} subtitle="Awaiting response" icon={Ship} variant="default" />
          <StatCard title="AI Drafts Ready" value={3} subtitle="Pending review" icon={Sparkles} variant="default" />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Revenue chart */}
          <Card className="lg:col-span-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Monthly Revenue & Leads</CardTitle>
                <Badge variant="secondary" className="text-xs">6-month trend</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={dashboardStats.monthlyRevenue}>
                  <defs>
                    <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0B1F3A" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#0B1F3A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#64748b" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(value: number, name: string) => [name === "revenue" ? formatCurrency(value) : value, name === "revenue" ? "Revenue" : "Leads"]} />
                  <Area type="monotone" dataKey="revenue" stroke="#0B1F3A" strokeWidth={2} fill="url(#revenueGrad)" />
                  <Bar dataKey="leads" fill="#C9A227" opacity={0.6} radius={[3, 3, 0, 0]} />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Trip status breakdown */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Trip Pipeline</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { label: "Leads", count: 4, pct: 30, color: "bg-slate-300" },
                { label: "Planning", count: 3, pct: 45, color: "bg-blue-400" },
                { label: "Booked", count: 5, pct: 70, color: "bg-emerald-500" },
                { label: "Awaiting Deposit", count: 2, pct: 20, color: "bg-amber-400" },
                { label: "Completed", count: 8, pct: 100, color: "bg-navy-900" },
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-700">{item.label}</span>
                    <span className="font-semibold text-navy-900">{item.count}</span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
              <div className="pt-2 border-t">
                <Button variant="ghost" size="sm" className="w-full text-xs" asChild>
                  <Link href="/trips">View All Trips <ArrowRight className="w-3 h-3 ml-1" /></Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Recent Inquiries */}
          <Card className="lg:col-span-1">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Recent Inquiries</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs h-7" asChild>
                  <Link href="/group-cruise">View all</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 p-4 pt-0">
              {recentInquiries.map((inq) => (
                <div key={inq.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarFallback className="text-xs bg-navy-900 text-white">{initials(inq.clientName)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy-900 truncate">{inq.clientName}</p>
                    <p className="text-xs text-muted-foreground truncate">{inq.destination} · {inq.travelers} travelers</p>
                    <InquiryStatusBadge status={inq.status} className="mt-1" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Upcoming trips */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Upcoming Trips</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs h-7" asChild>
                  <Link href="/trips">View all</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 p-4 pt-0">
              {mockTrips.slice(0, 4).map((trip) => {
                const days = daysUntil(trip.departureDate);
                return (
                  <div key={trip.id} className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer">
                    <div className="w-9 h-9 rounded-lg gradient-navy flex items-center justify-center shrink-0">
                      <Plane className="w-4 h-4 text-gold-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-navy-900 truncate">{trip.clientName}</p>
                      <p className="text-xs text-muted-foreground truncate">{trip.destination}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xs font-semibold text-navy-900">{days > 0 ? `${days}d` : "Now"}</div>
                      <TripStatusBadge status={trip.status} className="mt-0.5" />
                    </div>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          {/* Follow-ups due */}
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Follow-Ups Due</CardTitle>
                <Button variant="ghost" size="sm" className="text-xs h-7" asChild>
                  <Link href="/follow-ups">View all</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3 p-4 pt-0">
              {pendingFollowUps.map((fu) => (
                <div key={fu.id} className="flex items-start gap-3 p-3 rounded-lg bg-slate-50">
                  <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${fu.requiresApproval ? "bg-amber-500" : "bg-emerald-500"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-navy-900 truncate">{fu.clientName}</p>
                    <p className="text-xs text-muted-foreground truncate">{fu.type}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{formatDate(fu.scheduledDate)}</p>
                  </div>
                  {fu.requiresApproval && (
                    <Badge variant="warning" className="text-xs shrink-0">Needs approval</Badge>
                  )}
                </div>
              ))}
              <div className="p-3 rounded-lg bg-gold-50 border border-gold-200">
                <p className="text-xs text-gold-800 font-medium">
                  💡 {dashboardStats.followUpsDue} follow-ups need attention today
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI Quick Actions */}
        <Card className="border-gold-200 bg-gradient-to-r from-gold-50 to-amber-50/40">
          <CardContent className="p-5">
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-5 h-5 text-gold-600" />
              <div>
                <h3 className="font-semibold text-navy-900">AI Quick Actions</h3>
                <p className="text-xs text-muted-foreground">Jump into your most common tasks</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: "Generate Itinerary", href: "/itinerary-builder", icon: Sparkles },
                { label: "Handle Cruise Inquiry", href: "/group-cruise", icon: Ship },
                { label: "New Client Intake", href: "/intake", icon: Users },
                { label: "Review Follow-Ups", href: "/follow-ups", icon: Bell },
              ].map((action) => {
                const Icon = action.icon;
                return (
                  <Button key={action.label} variant="sand" size="sm" asChild className="h-auto py-3 flex-col gap-1.5">
                    <Link href={action.href}>
                      <Icon className="w-4 h-4 text-gold-600" />
                      <span className="text-xs font-medium">{action.label}</span>
                    </Link>
                  </Button>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
