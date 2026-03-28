"use client"

import * as React from "react"
import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Brain, FileText, CheckCircle2, ArrowUpDown, Filter } from "lucide-react"
import { candidates, positions } from "@/lib/mock-data"

function AIShortlistingContent() {
  const [selectedPosition, setSelectedPosition] = React.useState("all")
  const [sortBy, setSortBy] = React.useState("score-desc")
  const [expFilter, setExpFilter] = React.useState("all")

  let filtered = selectedPosition === "all"
    ? [...candidates]
    : candidates.filter((c) => c.position === selectedPosition)

  // Experience filter
  if (expFilter !== "all") {
    const years = parseInt(expFilter)
    filtered = filtered.filter((c) => {
      const exp = parseInt(c.experience)
      if (expFilter === "3") return exp >= 3 && exp < 5
      if (expFilter === "5") return exp >= 5 && exp < 7
      if (expFilter === "7") return exp >= 7
      return true
    })
  }

  // Sort
  if (sortBy === "score-desc") {
    filtered.sort((a, b) => b.matchScore - a.matchScore)
  } else if (sortBy === "score-asc") {
    filtered.sort((a, b) => a.matchScore - b.matchScore)
  } else if (sortBy === "name") {
    filtered.sort((a, b) => a.name.localeCompare(b.name))
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-3 mb-1">
          <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
            <Brain className="size-5 text-primary" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground text-balance">AI Shortlisting</h1>
            <p className="text-muted-foreground text-sm">AI-powered candidate matching and scoring</p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <Select value={selectedPosition} onValueChange={setSelectedPosition}>
          <SelectTrigger className="w-64">
            <SelectValue placeholder="Select Position" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Positions</SelectItem>
            {positions.map((pos) => (
              <SelectItem key={pos.id} value={pos.title}>{pos.title}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-48">
            <ArrowUpDown className="mr-2 size-3.5" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="score-desc">Score: High to Low</SelectItem>
            <SelectItem value="score-asc">Score: Low to High</SelectItem>
            <SelectItem value="name">Name: A to Z</SelectItem>
          </SelectContent>
        </Select>

        <Select value={expFilter} onValueChange={setExpFilter}>
          <SelectTrigger className="w-48">
            <Filter className="mr-2 size-3.5" />
            <SelectValue placeholder="Experience" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Experience</SelectItem>
            <SelectItem value="3">3-5 years</SelectItem>
            <SelectItem value="5">5-7 years</SelectItem>
            <SelectItem value="7">7+ years</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Candidate Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((candidate) => {
          const matchedSkills = candidate.skills.slice(0, 3)
          const totalSkillsRequired = candidate.skills.length
          return (
            <Card key={candidate.id} className="overflow-hidden transition-shadow hover:shadow-md">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="size-11">
                      <AvatarFallback className="bg-primary/10 text-primary text-sm font-semibold">
                        {candidate.avatar}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-semibold text-card-foreground">{candidate.name}</p>
                      <p className="text-xs text-muted-foreground">{candidate.experience} exp</p>
                    </div>
                  </div>
                  <div className={`flex size-12 items-center justify-center rounded-full text-sm font-bold ${
                    candidate.matchScore >= 90
                      ? "bg-accent/15 text-accent"
                      : candidate.matchScore >= 75
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                  }`}>
                    {candidate.matchScore}%
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-3">
                  {/* Match Score Bar */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs font-medium text-muted-foreground">Match Score</span>
                    </div>
                    <Progress value={candidate.matchScore} className="h-2.5" />
                  </div>

                  {/* Skill Breakdown */}
                  <div>
                    <p className="text-xs font-medium text-muted-foreground mb-2">Skill Match Breakdown</p>
                    <div className="flex flex-col gap-1.5">
                      {matchedSkills.map((skill, i) => {
                        const skillScore = Math.max(60, candidate.matchScore - i * 8 + Math.floor(Math.random() * 10))
                        return (
                          <div key={skill} className="flex items-center gap-2">
                            <span className="text-xs text-card-foreground w-24 truncate">{skill}</span>
                            <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
                              <div
                                className="h-full rounded-full bg-primary"
                                style={{ width: `${Math.min(100, skillScore)}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-muted-foreground w-8 text-right">{Math.min(100, skillScore)}%</span>
                          </div>
                        )
                      })}
                      {totalSkillsRequired > 3 && (
                        <p className="text-[10px] text-muted-foreground">+{totalSkillsRequired - 3} more skills matched</p>
                      )}
                    </div>
                  </div>

                  {/* Position */}
                  <div className="flex items-center justify-between pt-1">
                    <Badge variant="outline" className="text-xs">{candidate.position}</Badge>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 pt-1">
                    <Button variant="outline" size="sm" className="flex-1">
                      <FileText className="mr-1.5 size-3.5" />
                      Resume
                    </Button>
                    <Button size="sm" className="flex-1">
                      <CheckCircle2 className="mr-1.5 size-3.5" />
                      Shortlist
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {filtered.length === 0 && (
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Brain className="size-12 text-muted-foreground/30 mb-3" />
            <p className="text-muted-foreground text-sm">No candidates match your filters</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

export default function AIShortlistingPage() {
  return (
    <AppLayout>
      <AIShortlistingContent />
    </AppLayout>
  )
}
