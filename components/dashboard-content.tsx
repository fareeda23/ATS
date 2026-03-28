"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Building2,
  FolderKanban,
  ClipboardList,
  Briefcase,
  Users,
  TrendingUp,
  UserCheck,
  Clock,
  Upload,
  CalendarCheck,
  Star,
  MessageSquare,
} from "lucide-react"
import {
  companyStats,
  clientStats,
  agencyStats,
  recruiterStats,
  interviewerStats,
  hiringTrend,
  recentActivity,
  candidates,
  interviews,
} from "@/lib/mock-data"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts"

interface StatCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: string
  trendUp?: boolean
}

function StatCard({ title, value, icon, trend, trendUp }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-1">
            <span className="text-sm text-muted-foreground">{title}</span>
            <span className="text-2xl font-bold text-card-foreground">{value}</span>
            {trend && (
              <span className={`text-xs font-medium flex items-center gap-1 ${trendUp ? 'text-accent' : 'text-destructive'}`}>
                <TrendingUp className={`size-3 ${!trendUp ? 'rotate-180' : ''}`} />
                {trend}
              </span>
            )}
          </div>
          <div className="flex size-11 items-center justify-center rounded-lg bg-primary/10">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

const CHART_COLORS = [
  "oklch(0.55 0.18 250)",
  "oklch(0.62 0.16 175)",
  "oklch(0.70 0.17 55)",
  "oklch(0.60 0.20 310)",
]

function CompanyDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Company Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Overview of your recruitment operations</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Total Clients" value={companyStats.totalClients} icon={<Building2 className="size-5 text-primary" />} trend="+12% from last month" trendUp />
        <StatCard title="Active Projects" value={companyStats.activeProjects} icon={<FolderKanban className="size-5 text-primary" />} trend="+8% from last month" trendUp />
        <StatCard title="Total Demands" value={companyStats.totalDemands} icon={<ClipboardList className="size-5 text-primary" />} trend="+15% from last month" trendUp />
        <StatCard title="Positions Open" value={companyStats.positionsOpen} icon={<Briefcase className="size-5 text-primary" />} trend="+5% from last month" trendUp />
        <StatCard title="Agencies Connected" value={companyStats.agenciesConnected} icon={<Users className="size-5 text-primary" />} />
        <StatCard title="Candidates in Pipeline" value={companyStats.candidatesInPipeline.toLocaleString()} icon={<UserCheck className="size-5 text-primary" />} trend="+22% from last month" trendUp />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-semibold">Hiring Trend</CardTitle>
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
            <CardTitle className="text-base font-semibold">Source Pipeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-72 flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height="80%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Direct", value: 35 },
                      { name: "Agency", value: 40 },
                      { name: "Referral", value: 15 },
                      { name: "Job Board", value: 10 },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {CHART_COLORS.map((color, index) => (
                      <Cell key={`cell-${index}`} fill={color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.005 240)", fontSize: "13px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap justify-center gap-3 text-xs">
                {["Direct", "Agency", "Referral", "Job Board"].map((label, i) => (
                  <div key={label} className="flex items-center gap-1.5">
                    <div className="size-2.5 rounded-full" style={{ backgroundColor: CHART_COLORS[i] }} />
                    <span className="text-muted-foreground">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start gap-3 rounded-lg p-3 hover:bg-secondary/50 transition-colors">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                  <Clock className="size-3.5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground">{activity.action}</p>
                  <p className="text-xs text-muted-foreground truncate">{activity.detail}</p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function ClientDashboard() {
  const pipeline = [
    { stage: "Applied", count: 245 },
    { stage: "Screened", count: 180 },
    { stage: "Shortlisted", count: 67 },
    { stage: "Interviewing", count: 23 },
    { stage: "Offered", count: 8 },
    { stage: "Hired", count: 5 },
  ]
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Client Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Track your hiring progress and pipeline</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Your Projects" value={clientStats.projects} icon={<FolderKanban className="size-5 text-primary" />} />
        <StatCard title="Active Demands" value={clientStats.activeDemands} icon={<ClipboardList className="size-5 text-primary" />} />
        <StatCard title="Positions" value={clientStats.positions} icon={<Briefcase className="size-5 text-primary" />} />
        <StatCard title="Candidates Submitted" value={clientStats.candidatesSubmitted} icon={<UserCheck className="size-5 text-primary" />} trend="+18% this month" trendUp />
        <StatCard title="Shortlisted" value={clientStats.shortlisted} icon={<Star className="size-5 text-primary" />} />
        <StatCard title="Interviews Scheduled" value={clientStats.interviewsScheduled} icon={<CalendarCheck className="size-5 text-primary" />} />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Candidate Pipeline Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={pipeline}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.91 0.005 240)" />
                <XAxis dataKey="stage" tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                <YAxis tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.005 240)", fontSize: "13px" }} />
                <Area type="monotone" dataKey="count" fill="oklch(0.55 0.18 250 / 0.15)" stroke="oklch(0.55 0.18 250)" strokeWidth={2} name="Candidates" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function AgencyDashboard() {
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Agency Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Monitor your agency performance and placements</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Recruiters" value={agencyStats.recruiters} icon={<Users className="size-5 text-primary" />} />
        <StatCard title="Submitted Candidates" value={agencyStats.submittedCandidates} icon={<Upload className="size-5 text-primary" />} trend="+14% this month" trendUp />
        <StatCard title="Shortlisted Candidates" value={agencyStats.shortlistedCandidates} icon={<UserCheck className="size-5 text-primary" />} />
        <StatCard title="Interview Scheduled" value={agencyStats.interviewScheduled} icon={<CalendarCheck className="size-5 text-primary" />} />
        <StatCard title="Offers Made" value={agencyStats.offersMade} icon={<Briefcase className="size-5 text-primary" />} />
        <StatCard title="Hire Rate" value={`${agencyStats.hireRate}%`} icon={<TrendingUp className="size-5 text-primary" />} trend="+3% improvement" trendUp />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Submission Trend</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={hiringTrend}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="oklch(0.91 0.005 240)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                <YAxis tick={{ fontSize: 12 }} stroke="oklch(0.50 0.02 260)" />
                <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid oklch(0.91 0.005 240)", fontSize: "13px" }} />
                <Bar dataKey="applications" fill="oklch(0.55 0.18 250)" radius={[4, 4, 0, 0]} name="Submitted" />
                <Bar dataKey="shortlisted" fill="oklch(0.62 0.16 175)" radius={[4, 4, 0, 0]} name="Shortlisted" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function RecruiterDashboard() {
  const mySubmissions = candidates.slice(0, 4)
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Recruiter Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">Manage your assigned positions and candidate submissions</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Assigned Positions" value={recruiterStats.assignedPositions} icon={<Briefcase className="size-5 text-primary" />} />
        <StatCard title="Submitted Resumes" value={recruiterStats.submittedResumes} icon={<Upload className="size-5 text-primary" />} />
        <StatCard title="Shortlisted" value={recruiterStats.shortlisted} icon={<UserCheck className="size-5 text-primary" />} />
        <StatCard title="Pending Review" value={recruiterStats.pendingReview} icon={<Clock className="size-5 text-primary" />} />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Recent Submissions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {mySubmissions.map((c) => (
              <div key={c.id} className="flex items-center gap-4 rounded-lg border p-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  {c.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground">{c.name}</p>
                  <p className="text-xs text-muted-foreground">{c.position}</p>
                </div>
                <Badge variant={c.matchScore >= 90 ? "default" : "secondary"} className={c.matchScore >= 90 ? "bg-accent text-accent-foreground" : ""}>
                  {c.matchScore}% Match
                </Badge>
                <Badge variant="outline">{c.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function InterviewerDashboard() {
  const myInterviews = interviews.filter(i => i.status === "Scheduled")
  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Interviewer Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">View your scheduled interviews and submit feedback</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard title="Scheduled Interviews" value={interviewerStats.scheduledInterviews} icon={<CalendarCheck className="size-5 text-primary" />} />
        <StatCard title="Completed Today" value={interviewerStats.completedToday} icon={<UserCheck className="size-5 text-primary" />} />
        <StatCard title="Pending Feedback" value={interviewerStats.pendingFeedback} icon={<MessageSquare className="size-5 text-primary" />} />
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">Upcoming Interviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col gap-3">
            {myInterviews.map((interview) => (
              <div key={interview.id} className="flex items-center gap-4 rounded-lg border p-4">
                <div className="flex size-10 items-center justify-center rounded-full bg-primary/10">
                  <CalendarCheck className="size-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-card-foreground">{interview.candidate}</p>
                  <p className="text-xs text-muted-foreground">{interview.position}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-card-foreground">{interview.date}</p>
                  <p className="text-xs text-muted-foreground">{interview.time}</p>
                </div>
                <Badge variant="outline">{interview.status}</Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export function DashboardContent({ currentRole }: { currentRole?: string }) {
  switch (currentRole) {
    case "client":
      return <ClientDashboard />
    case "agency":
      return <AgencyDashboard />
    case "recruiter":
      return <RecruiterDashboard />
    case "interviewer":
      return <InterviewerDashboard />
    default:
      return <CompanyDashboard />
  }
}
