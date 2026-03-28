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
import { ClipboardList, Plus, MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { demands, projects } from "@/lib/mock-data"

const statusColor: Record<string, string> = {
  Open: "bg-accent text-accent-foreground",
  "Partially Filled": "bg-primary text-primary-foreground",
  "On Hold": "bg-secondary text-secondary-foreground",
  Filled: "bg-muted text-muted-foreground",
}

function DemandsContent() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground text-balance">Demands</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage hiring demands across projects</p>
        </div>
        <Button>
          <Plus className="mr-2 size-4" />
          Create Demand
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <ClipboardList className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{demands.length}</p>
                <p className="text-sm text-muted-foreground">Total Demands</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-accent/10">
                <ClipboardList className="size-5 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{demands.filter(d => d.status === "Open").length}</p>
                <p className="text-sm text-muted-foreground">Open Demands</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-secondary">
                <ClipboardList className="size-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{demands.reduce((sum, d) => sum + d.totalPositions, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Positions</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center gap-3">
              <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10">
                <ClipboardList className="size-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{demands.filter(d => d.status === "Filled").length}</p>
                <p className="text-sm text-muted-foreground">Filled</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-semibold">All Demands</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Demand Title</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Total Positions</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="w-10"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {demands.map((demand) => {
                const project = projects.find(p => p.id === demand.projectId)
                return (
                  <TableRow key={demand.id}>
                    <TableCell className="font-medium">{demand.title}</TableCell>
                    <TableCell className="text-muted-foreground">{project?.name || "Unknown"}</TableCell>
                    <TableCell>{demand.totalPositions}</TableCell>
                    <TableCell>
                      <Badge className={statusColor[demand.status] || ""}>{demand.status}</Badge>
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
                          <DropdownMenuItem>Edit Demand</DropdownMenuItem>
                          <DropdownMenuItem>View Positions</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

export default function DemandsPage() {
  return (
    <AppLayout>
      <DemandsContent />
    </AppLayout>
  )
}
