"use client"

import * as React from "react"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  CalendarCheck,
  Clock,
  Star,
  User,
  Briefcase,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { interviews } from "@/lib/mock-data"

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

function CalendarView() {
  const [currentDate] = React.useState(new Date(2026, 1, 1)) // Feb 2026
  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()
  const firstDay = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const interviewDates = interviews.reduce<Record<string, typeof interviews>>((acc, interview) => {
    const day = new Date(interview.date).getDate()
    const key = `${day}`
    if (!acc[key]) acc[key] = []
    acc[key].push(interview)
    return acc
  }, {})

  const cells = []
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="min-h-24 border-b border-r bg-muted/30" />)
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dayInterviews = interviewDates[`${day}`] || []
    const isToday = day === 24
    cells.push(
      <div key={day} className={`min-h-24 border-b border-r p-1.5 ${isToday ? 'bg-primary/5' : ''}`}>
        <span className={`inline-flex size-6 items-center justify-center rounded-full text-xs font-medium ${isToday ? 'bg-primary text-primary-foreground' : 'text-card-foreground'}`}>
          {day}
        </span>
        <div className="mt-1 flex flex-col gap-0.5">
          {dayInterviews.map((interview) => (
            <div
              key={interview.id}
              className={`rounded px-1.5 py-0.5 text-[10px] font-medium truncate ${
                interview.status === "Completed"
                  ? "bg-accent/15 text-accent"
                  : "bg-primary/10 text-primary"
              }`}
            >
              {interview.time} - {interview.candidate}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold">
          {currentDate.toLocaleString("default", { month: "long", year: "numeric" })}
        </CardTitle>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" className="size-7">
            <ChevronLeft className="size-4" />
          </Button>
          <Button variant="outline" size="icon" className="size-7">
            <ChevronRight className="size-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 border-t border-l">
          {DAYS.map((day) => (
            <div key={day} className="border-b border-r p-2 text-center text-xs font-medium text-muted-foreground bg-muted/50">
              {day}
            </div>
          ))}
          {cells}
        </div>
      </CardContent>
    </Card>
  )
}

function InterviewsContent() {
  const [selectedInterview, setSelectedInterview] = React.useState<typeof interviews[0] | null>(null)
  const [rating, setRating] = React.useState(0)

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground text-balance">Interviews</h1>
        <p className="text-muted-foreground text-sm mt-1">Schedule and manage candidate interviews</p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <CalendarCheck className="size-5 text-primary" />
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
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                <Clock className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{interviews.filter(i => i.status === "Scheduled").length}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Star className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{interviews.filter(i => i.status === "Completed").length}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                <MessageSquare className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{interviews.filter(i => i.status === "Completed" && i.feedback).length}</p>
                <p className="text-sm text-muted-foreground">Feedback Given</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="calendar">
        <TabsList>
          <TabsTrigger value="calendar">Calendar View</TabsTrigger>
          <TabsTrigger value="list">List View</TabsTrigger>
        </TabsList>

        <TabsContent value="calendar">
          <CalendarView />
        </TabsContent>

        <TabsContent value="list">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base font-semibold">All Interviews</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Candidate</TableHead>
                    <TableHead>Position</TableHead>
                    <TableHead>Interviewer</TableHead>
                    <TableHead>Date & Time</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-24">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {interviews.map((interview) => (
                    <TableRow key={interview.id}>
                      <TableCell className="font-medium">{interview.candidate}</TableCell>
                      <TableCell className="text-muted-foreground">{interview.position}</TableCell>
                      <TableCell className="text-muted-foreground">{interview.interviewer}</TableCell>
                      <TableCell>
                        <div>
                          <p className="text-sm">{interview.date}</p>
                          <p className="text-xs text-muted-foreground">{interview.time}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        {interview.rating > 0 ? (
                          <div className="flex items-center gap-0.5">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star
                                key={i}
                                className={`size-3.5 ${i < interview.rating ? 'fill-chart-3 text-chart-3' : 'text-muted'}`}
                              />
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground">--</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={
                            interview.status === "Completed"
                              ? "bg-accent text-accent-foreground"
                              : "bg-primary text-primary-foreground"
                          }
                        >
                          {interview.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedInterview(interview)
                            setRating(interview.rating)
                          }}
                        >
                          Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Interview Details Modal */}
      <Dialog open={!!selectedInterview} onOpenChange={() => setSelectedInterview(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Interview Details</DialogTitle>
            <DialogDescription>View interview information and submit feedback.</DialogDescription>
          </DialogHeader>
          {selectedInterview && (
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Candidate</span>
                  <div className="flex items-center gap-2">
                    <User className="size-3.5 text-primary" />
                    <span className="text-sm font-medium text-card-foreground">{selectedInterview.candidate}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Position</span>
                  <div className="flex items-center gap-2">
                    <Briefcase className="size-3.5 text-primary" />
                    <span className="text-sm font-medium text-card-foreground">{selectedInterview.position}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Interviewer</span>
                  <span className="text-sm text-card-foreground">{selectedInterview.interviewer}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-xs text-muted-foreground">Date & Time</span>
                  <span className="text-sm text-card-foreground">{selectedInterview.date} at {selectedInterview.time}</span>
                </div>
              </div>

              {/* Rating */}
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-card-foreground">Rating (1-5 stars)</span>
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setRating(i + 1)}
                      className="p-0.5"
                      aria-label={`Rate ${i + 1} star${i > 0 ? 's' : ''}`}
                    >
                      <Star
                        className={`size-6 transition-colors ${i < rating ? 'fill-chart-3 text-chart-3' : 'text-muted hover:text-chart-3/50'}`}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Feedback */}
              <div className="flex flex-col gap-2">
                <span className="text-sm font-medium text-card-foreground">Feedback</span>
                <Textarea
                  placeholder="Enter your feedback for this candidate..."
                  defaultValue={selectedInterview.feedback}
                  rows={4}
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedInterview(null)}>Cancel</Button>
            <Button onClick={() => setSelectedInterview(null)}>Save Feedback</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default function InterviewsPage() {
  return (
    <AppLayout>
      <InterviewsContent />
    </AppLayout>
  )
}
