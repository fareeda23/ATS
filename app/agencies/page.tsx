"use client"

import { AppLayout } from "@/components/app-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Users, Plus, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { agencies } from "@/lib/mock-data"

function AgenciesContent() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">Agencies</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage recruitment agencies and partnerships</p>
        </div>
        <Button>
          <Plus className="mr-2 size-4" />
          Add Agency
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <Users className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{agencies.length}</p>
                <p className="text-sm text-muted-foreground">Total Agencies</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                <Users className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{agencies.reduce((sum, a) => sum + a.recruiters, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Recruiters</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                <Users className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{Math.round(agencies.reduce((sum, a) => sum + a.hireRate, 0) / agencies.length)}%</p>
                <p className="text-sm text-muted-foreground">Avg Hire Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">All Agencies</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Agency Name</TableHead>
                <TableHead>Recruiters</TableHead>
                <TableHead>Submitted Candidates</TableHead>
                <TableHead>Hire Rate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agencies.map((agency) => (
                <TableRow key={agency.id}>
                  <TableCell className="font-medium">{agency.name}</TableCell>
                  <TableCell>{agency.recruiters}</TableCell>
                  <TableCell>{agency.submittedCandidates}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 rounded-full bg-secondary">
                        <div className="h-2 rounded-full bg-accent" style={{ width: `${agency.hireRate}%` }} />
                      </div>
                      <span className="text-sm">{agency.hireRate}%</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="default" className="bg-accent text-accent-foreground">{agency.status}</Badge>
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="size-8">
                          <MoreHorizontal className="size-4" />
                          <span className="sr-only">Open menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Edit Agency</DropdownMenuItem>
                        <DropdownMenuItem>View Recruiters</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function AgenciesPage() {
  return (
    <AppLayout>
      <AgenciesContent />
    </AppLayout>
  )
}
