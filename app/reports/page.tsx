"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  BarChart3,
  TrendingUp,
  Users,
  Briefcase,
  CalendarCheck,
  Clock,
} from "lucide-react"
import { hiringTrend, candidates, interviews } from "@/lib/mock-data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts"

const timeToHire = [
  { month: "Sep", days: 32 },
  { month: "Oct", days: 28 },
  { month: "Nov", days: 25 },
  { month: "Dec", days: 30 },
  { month: "Jan", days: 22 },
  { month: "Feb", days: 19 },
]

function ReportsContent() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Reports</h1>
        <p className="text-muted-foreground text-sm mt-1">Analytics and insights for your recruitment operations</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{candidates.length}</p>
                <p className="text-sm text-muted-foreground">Total Candidates</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                <CalendarCheck className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{interviews.length}</p>
                <p className="text-sm text-muted-foreground">Total Interviews</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Clock className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">19 days</p>
                <p className="text-sm text-muted-foreground">Avg Time to Hire</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                <TrendingUp className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">68%</p>
                <p className="text-sm text-muted-foreground">Offer Accept Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Hiring Funnel</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={hiringTrend}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.91 0.005 240)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.005 240)", fontSize: "13px" }} />
                  <Bar dataKey="applications" fill="oklch(0.55 0.18 250)" radius={[4, 4, 0, 0]} name="Applications" />
                  <Bar dataKey="shortlisted" fill="oklch(0.62 0.16 175)" radius={[4, 4, 0, 0]} name="Shortlisted" />
                  <Bar dataKey="hired" fill="oklch(0.70 0.17 55)" radius={[4, 4, 0, 0]} name="Hired" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Time to Hire (Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={timeToHire}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.91 0.005 240)" />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.005 240)", fontSize: "13px" }} />
                  <Line type="monotone" dataKey="days" stroke="oklch(0.55 0.18 250)" strokeWidth={2} dot={{ fill: "oklch(0.55 0.18 250)", r: 4 }} name="Days" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-card-foreground">Top Positions by Applications</h3>
              <div className="flex flex-col gap-2">
                {["Full Stack Developer", "Senior React Developer", "ML Engineer"].map((pos, i) => (
                  <div key={pos} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary/10 text-[10px] font-bold text-primary">{i + 1}</span>
                      <span className="text-sm text-card-foreground">{pos}</span>
                    </div>
                    <Badge variant="secondary">{42 - i * 8}</Badge>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-card-foreground">Top Agencies by Placements</h3>
              <div className="flex flex-col gap-2">
                {["RecruitPro Partners", "PrimeHire", "TopTalent Agency"].map((agency, i) => (
                  <div key={agency} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex size-5 items-center justify-center rounded-full bg-accent/10 text-[10px] font-bold text-accent">{i + 1}</span>
                      <span className="text-sm text-card-foreground">{agency}</span>
                    </div>
                    <Badge variant="secondary">{75 - i * 5}%</Badge>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3">
              <h3 className="text-sm font-medium text-card-foreground">Match Score Distribution</h3>
              <div className="flex flex-col gap-2">
                {[
                  { range: "90-100%", count: 3, color: "bg-accent" },
                  { range: "75-89%", count: 3, color: "bg-primary" },
                  { range: "Below 75%", count: 2, color: "bg-muted" },
                ].map((item) => (
                  <div key={item.range} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`size-2.5 rounded-full ${item.color}`} />
                      <span className="text-sm text-card-foreground">{item.range}</span>
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{item.count} candidates</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default function ReportsPage() {
  return (
    <AppLayout>
      <ReportsContent />
    </AppLayout>
  )
}
