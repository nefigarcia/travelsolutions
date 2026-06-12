"use client";

import { Topbar } from "@/components/Topbar";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart2, TrendingUp, DollarSign, Users, Plane, Ship, Calendar } from "lucide-react";
import { mockTrips, mockInquiries, mockClients, dashboardStats } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend, AreaChart, Area,
} from "recharts";

const COLORS = ["#0B1F3A", "#C9A227", "#2F64A8", "#E7B95D", "#64748B", "#10B981"];

const tripTypeData = [
  { name: "Cruise", value: 8 },
  { name: "All-Inclusive", value: 12 },
  { name: "Europe", value: 4 },
  { name: "Disney", value: 3 },
  { name: "Group", value: 5 },
  { name: "Other", value: 6 },
];

const destinationData = [
  { name: "Cancun", leads: 8 },
  { name: "Caribbean Cruise", leads: 6 },
  { name: "Punta Cana", leads: 7 },
  { name: "Greece", leads: 4 },
  { name: "Jamaica", leads: 5 },
  { name: "Hawaii", leads: 3 },
  { name: "Orlando", leads: 5 },
];

const conversionData = [
  { stage: "Leads", count: 38 },
  { stage: "Contacted", count: 28 },
  { stage: "Quote Sent", count: 18 },
  { stage: "Deposit Taken", count: 12 },
  { stage: "Booked", count: 10 },
];

const clientTypeData = [
  { name: "Couples/Romantic", value: 35 },
  { name: "Families", value: 30 },
  { name: "Groups", value: 20 },
  { name: "Solo", value: 15 },
];

export default function ReportsPage() {
  const totalCommission = mockTrips.reduce((s, t) => s + t.bookingAmount * t.commissionRate, 0);
  const totalBookingValue = mockTrips.reduce((s, t) => s + t.bookingAmount, 0);
  const avgCommissionPct = 10;

  return (
    <div>
      <Topbar title="Reports" subtitle="Business analytics and performance overview" />
      <div className="p-6 space-y-6">
        <PageHeader title="Reports & Analytics" description="Track your business performance, pipeline, and revenue trends." icon={BarChart2} />

        {/* KPI row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Total Leads (YTD)", value: "48", icon: Users, color: "text-navy-900" },
            { label: "Booked Revenue", value: formatCurrency(totalBookingValue), icon: DollarSign, color: "text-emerald-600" },
            { label: "Est. Commission", value: formatCurrency(totalCommission), icon: DollarSign, color: "text-gold-600" },
            { label: "Lead-to-Book Rate", value: "26%", icon: TrendingUp, color: "text-blue-600" },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <Card key={kpi.label}>
                <CardContent className="p-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl gradient-navy flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-gold-400" />
                  </div>
                  <div>
                    <div className={`text-xl font-bold ${kpi.color}`}>{kpi.value}</div>
                    <div className="text-xs text-muted-foreground">{kpi.label}</div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Monthly Revenue Trend</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={dashboardStats.monthlyRevenue}>
                  <defs>
                    <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0B1F3A" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0B1F3A" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatCurrency(v)} />
                  <Area type="monotone" dataKey="revenue" stroke="#0B1F3A" strokeWidth={2} fill="url(#rev)" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Lead Conversion Funnel</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={conversionData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
                  <XAxis type="number" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <YAxis dataKey="stage" type="category" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} width={90} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0B1F3A" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Trip Types Breakdown</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={tripTypeData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                    {tripTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-2 gap-1.5 w-full mt-1">
                {tripTypeData.map((d, i) => (
                  <div key={d.name} className="flex items-center gap-1.5 text-xs">
                    <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="text-slate-600 truncate">{d.name} ({d.value})</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Top Requested Destinations</CardTitle></CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={destinationData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
                  <Tooltip />
                  <Bar dataKey="leads" fill="#C9A227" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2"><CardTitle className="text-sm">Client Type Mix</CardTitle></CardHeader>
            <CardContent className="flex flex-col items-center">
              <ResponsiveContainer width="100%" height={180}>
                <PieChart>
                  <Pie data={clientTypeData} cx="50%" cy="50%" outerRadius={80} paddingAngle={3} dataKey="value">
                    {clientTypeData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="grid grid-cols-1 gap-1.5 w-full mt-1">
                {clientTypeData.map((d, i) => (
                  <div key={d.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                      <span className="text-slate-600">{d.name}</span>
                    </div>
                    <span className="font-semibold text-navy-900">{d.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Upcoming payments */}
        <Card>
          <CardHeader className="pb-2"><CardTitle className="text-sm flex items-center gap-2"><Calendar className="w-4 h-4 text-gold-600" />Upcoming Final Payments</CardTitle></CardHeader>
          <CardContent className="p-4 pt-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 text-xs font-semibold text-muted-foreground">Trip</th>
                    <th className="text-left py-2 text-xs font-semibold text-muted-foreground">Client</th>
                    <th className="text-left py-2 text-xs font-semibold text-muted-foreground">Payment Due</th>
                    <th className="text-right py-2 text-xs font-semibold text-muted-foreground">Amount</th>
                    <th className="text-right py-2 text-xs font-semibold text-muted-foreground">Commission</th>
                  </tr>
                </thead>
                <tbody>
                  {mockTrips.filter((t) => t.finalPaymentDate).map((t) => (
                    <tr key={t.id} className="border-b last:border-0">
                      <td className="py-2.5 font-medium text-navy-900">{t.title.slice(0, 30)}...</td>
                      <td className="py-2.5 text-muted-foreground">{t.clientName}</td>
                      <td className="py-2.5 text-muted-foreground">{t.finalPaymentDate}</td>
                      <td className="py-2.5 text-right font-semibold">{formatCurrency(t.bookingAmount)}</td>
                      <td className="py-2.5 text-right text-gold-600 font-semibold">{formatCurrency(t.bookingAmount * t.commissionRate)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
