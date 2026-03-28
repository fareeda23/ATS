// Mock data for RecruitPro ATS

export const organizations = [
  { id: "1", name: "TechCorp Inc.", type: "Company" as const },
  { id: "2", name: "Acme Solutions", type: "Client" as const },
  { id: "3", name: "TopTalent Agency", type: "Agency" as const },
]

export const companyStats = {
  totalClients: 24,
  activeProjects: 18,
  totalDemands: 47,
  positionsOpen: 132,
  agenciesConnected: 8,
  candidatesInPipeline: 1240,
}

export const clientStats = {
  projects: 6,
  activeDemands: 14,
  positions: 38,
  candidatesSubmitted: 245,
  shortlisted: 67,
  interviewsScheduled: 23,
}

export const agencyStats = {
  recruiters: 12,
  submittedCandidates: 189,
  shortlistedCandidates: 54,
  interviewScheduled: 18,
  offersMade: 7,
  hireRate: 68,
}

export const recruiterStats = {
  assignedPositions: 8,
  submittedResumes: 34,
  shortlisted: 12,
  pendingReview: 9,
}

export const interviewerStats = {
  scheduledInterviews: 5,
  completedToday: 2,
  pendingFeedback: 3,
}

export const projects = [
  { id: "1", name: "Digital Transformation", client: "Acme Solutions", status: "Active", activeDemands: 5, createdDate: "2025-11-15" },
  { id: "2", name: "Cloud Migration", client: "Global Finance Ltd.", status: "Active", activeDemands: 3, createdDate: "2025-12-01" },
  { id: "3", name: "Mobile App Dev", client: "RetailMax", status: "Active", activeDemands: 4, createdDate: "2026-01-10" },
  { id: "4", name: "Data Analytics Platform", client: "HealthPlus", status: "On Hold", activeDemands: 0, createdDate: "2025-10-22" },
  { id: "5", name: "ERP Implementation", client: "Acme Solutions", status: "Active", activeDemands: 6, createdDate: "2026-01-20" },
  { id: "6", name: "Security Audit", client: "CyberShield", status: "Completed", activeDemands: 0, createdDate: "2025-09-05" },
  { id: "7", name: "AI Integration", client: "Global Finance Ltd.", status: "Active", activeDemands: 2, createdDate: "2026-02-01" },
]

export const demands = [
  { id: "1", title: "Senior React Developer", projectId: "1", totalPositions: 3, status: "Open" },
  { id: "2", title: "DevOps Engineer", projectId: "1", totalPositions: 2, status: "Open" },
  { id: "3", title: "AWS Solutions Architect", projectId: "2", totalPositions: 1, status: "Open" },
  { id: "4", title: "Full Stack Developer", projectId: "3", totalPositions: 4, status: "Open" },
  { id: "5", title: "React Native Developer", projectId: "3", totalPositions: 2, status: "Partially Filled" },
  { id: "6", title: "Data Scientist", projectId: "4", totalPositions: 2, status: "On Hold" },
  { id: "7", title: "SAP Consultant", projectId: "5", totalPositions: 3, status: "Open" },
  { id: "8", title: "Penetration Tester", projectId: "6", totalPositions: 1, status: "Filled" },
  { id: "9", title: "ML Engineer", projectId: "7", totalPositions: 2, status: "Open" },
]

export const positions = [
  { id: "1", title: "Senior React Developer", skills: ["React", "TypeScript", "Node.js"], experience: "5+ years", aiMatchedCount: 24, status: "Open" },
  { id: "2", title: "DevOps Engineer", skills: ["AWS", "Docker", "Kubernetes", "Terraform"], experience: "4+ years", aiMatchedCount: 18, status: "Open" },
  { id: "3", title: "AWS Solutions Architect", skills: ["AWS", "Cloud Architecture", "Security"], experience: "7+ years", aiMatchedCount: 8, status: "Open" },
  { id: "4", title: "Full Stack Developer", skills: ["React", "Python", "PostgreSQL"], experience: "3+ years", aiMatchedCount: 42, status: "Open" },
  { id: "5", title: "React Native Developer", skills: ["React Native", "JavaScript", "iOS", "Android"], experience: "3+ years", aiMatchedCount: 15, status: "Partially Filled" },
  { id: "6", title: "Data Scientist", skills: ["Python", "ML", "TensorFlow", "Statistics"], experience: "4+ years", aiMatchedCount: 0, status: "On Hold" },
  { id: "7", title: "SAP Consultant", skills: ["SAP FICO", "SAP MM", "ABAP"], experience: "6+ years", aiMatchedCount: 11, status: "Open" },
  { id: "8", title: "ML Engineer", skills: ["Python", "PyTorch", "MLOps", "Docker"], experience: "4+ years", aiMatchedCount: 19, status: "Open" },
]

export const candidates = [
  {
    id: "1", name: "Sarah Johnson", email: "sarah.j@email.com", phone: "+1 555-0101",
    skills: ["React", "TypeScript", "Node.js", "GraphQL"], experience: "6 years",
    matchScore: 95, status: "Shortlisted" as const, position: "Senior React Developer",
    avatar: "SJ"
  },
  {
    id: "2", name: "Michael Chen", email: "m.chen@email.com", phone: "+1 555-0102",
    skills: ["AWS", "Docker", "Kubernetes", "CI/CD"], experience: "5 years",
    matchScore: 88, status: "Interview Scheduled" as const, position: "DevOps Engineer",
    avatar: "MC"
  },
  {
    id: "3", name: "Emily Rodriguez", email: "e.rodriguez@email.com", phone: "+1 555-0103",
    skills: ["React", "Python", "PostgreSQL", "REST APIs"], experience: "4 years",
    matchScore: 82, status: "Submitted" as const, position: "Full Stack Developer",
    avatar: "ER"
  },
  {
    id: "4", name: "David Kim", email: "d.kim@email.com", phone: "+1 555-0104",
    skills: ["Python", "PyTorch", "MLOps", "Data Pipelines"], experience: "5 years",
    matchScore: 91, status: "Shortlisted" as const, position: "ML Engineer",
    avatar: "DK"
  },
  {
    id: "5", name: "Jessica Williams", email: "j.williams@email.com", phone: "+1 555-0105",
    skills: ["React Native", "JavaScript", "iOS", "Firebase"], experience: "4 years",
    matchScore: 78, status: "Submitted" as const, position: "React Native Developer",
    avatar: "JW"
  },
  {
    id: "6", name: "James Thompson", email: "j.thompson@email.com", phone: "+1 555-0106",
    skills: ["AWS", "Cloud Architecture", "Security", "Networking"], experience: "8 years",
    matchScore: 96, status: "Shortlisted" as const, position: "AWS Solutions Architect",
    avatar: "JT"
  },
  {
    id: "7", name: "Priya Patel", email: "p.patel@email.com", phone: "+1 555-0107",
    skills: ["SAP FICO", "SAP MM", "ABAP", "S/4HANA"], experience: "7 years",
    matchScore: 85, status: "Interview Scheduled" as const, position: "SAP Consultant",
    avatar: "PP"
  },
  {
    id: "8", name: "Alex Martinez", email: "a.martinez@email.com", phone: "+1 555-0108",
    skills: ["React", "TypeScript", "Next.js", "Tailwind CSS"], experience: "5 years",
    matchScore: 72, status: "Rejected" as const, position: "Senior React Developer",
    avatar: "AM"
  },
]

export const interviews = [
  {
    id: "1", candidate: "Michael Chen", position: "DevOps Engineer",
    interviewer: "Robert Taylor", date: "2026-02-25", time: "10:00 AM",
    feedback: "", rating: 0, status: "Scheduled" as const
  },
  {
    id: "2", candidate: "Priya Patel", position: "SAP Consultant",
    interviewer: "Linda Garcia", date: "2026-02-25", time: "2:00 PM",
    feedback: "Strong domain knowledge. Good communication skills.", rating: 4, status: "Completed" as const
  },
  {
    id: "3", candidate: "Sarah Johnson", position: "Senior React Developer",
    interviewer: "Robert Taylor", date: "2026-02-26", time: "11:00 AM",
    feedback: "", rating: 0, status: "Scheduled" as const
  },
  {
    id: "4", candidate: "David Kim", position: "ML Engineer",
    interviewer: "Amanda White", date: "2026-02-26", time: "3:00 PM",
    feedback: "", rating: 0, status: "Scheduled" as const
  },
  {
    id: "5", candidate: "James Thompson", position: "AWS Solutions Architect",
    interviewer: "Linda Garcia", date: "2026-02-27", time: "9:00 AM",
    feedback: "", rating: 0, status: "Scheduled" as const
  },
  {
    id: "6", candidate: "Emily Rodriguez", position: "Full Stack Developer",
    interviewer: "Amanda White", date: "2026-02-24", time: "10:00 AM",
    feedback: "Good technical foundation. Needs more experience with system design.", rating: 3, status: "Completed" as const
  },
]

export const clients = [
  { id: "1", name: "Acme Solutions", industry: "Technology", projects: 2, activePositions: 14, status: "Active" },
  { id: "2", name: "Global Finance Ltd.", industry: "Finance", projects: 2, activePositions: 3, status: "Active" },
  { id: "3", name: "RetailMax", industry: "Retail", projects: 1, activePositions: 6, status: "Active" },
  { id: "4", name: "HealthPlus", industry: "Healthcare", projects: 1, activePositions: 0, status: "Inactive" },
  { id: "5", name: "CyberShield", industry: "Cybersecurity", projects: 1, activePositions: 0, status: "Completed" },
]

export const agencies = [
  { id: "1", name: "TopTalent Agency", recruiters: 12, submittedCandidates: 189, hireRate: 68, status: "Active" },
  { id: "2", name: "PrimeHire", recruiters: 8, submittedCandidates: 124, hireRate: 72, status: "Active" },
  { id: "3", name: "TalentBridge", recruiters: 6, submittedCandidates: 87, hireRate: 61, status: "Active" },
  { id: "4", name: "RecruitPro Partners", recruiters: 15, submittedCandidates: 256, hireRate: 75, status: "Active" },
]

// Chart data for dashboards
export const hiringTrend = [
  { month: "Sep", applications: 120, shortlisted: 45, hired: 12 },
  { month: "Oct", applications: 145, shortlisted: 52, hired: 18 },
  { month: "Nov", applications: 168, shortlisted: 61, hired: 22 },
  { month: "Dec", applications: 132, shortlisted: 48, hired: 15 },
  { month: "Jan", applications: 195, shortlisted: 72, hired: 28 },
  { month: "Feb", applications: 210, shortlisted: 85, hired: 32 },
]

export const sourcePipeline = [
  { name: "Direct", value: 35 },
  { name: "Agency", value: 40 },
  { name: "Referral", value: 15 },
  { name: "Job Board", value: 10 },
]

export const recentActivity = [
  { id: "1", action: "New candidate submitted", detail: "Sarah Johnson for Senior React Developer", time: "2 min ago" },
  { id: "2", action: "Interview scheduled", detail: "Michael Chen - DevOps Engineer", time: "15 min ago" },
  { id: "3", action: "Candidate shortlisted", detail: "David Kim for ML Engineer position", time: "1 hour ago" },
  { id: "4", action: "Project created", detail: "AI Integration - Global Finance Ltd.", time: "2 hours ago" },
  { id: "5", action: "Demand updated", detail: "SAP Consultant positions increased to 3", time: "3 hours ago" },
  { id: "6", action: "Feedback submitted", detail: "Emily Rodriguez - Full Stack Developer", time: "4 hours ago" },
]
