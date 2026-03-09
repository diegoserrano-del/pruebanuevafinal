'use client'

import { useState, useEffect } from 'react'
import { Bar, BarChart, XAxis, YAxis, CartesianGrid, Line, LineChart } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart'
import { Skeleton } from '@/components/ui/skeleton'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { BarChart3, TrendingUp, Users, Clock } from 'lucide-react'

interface ReportEntry {
  member: string
  tasksCompleted: string
  hoursWorked: string
  efficiency: string
}

const performanceConfig = {
  tasksCompleted: {
    label: 'Tasks Completed',
    color: 'var(--chart-1)',
  },
  hoursWorked: {
    label: 'Hours Worked',
    color: 'var(--chart-2)',
  },
} satisfies ChartConfig

const efficiencyConfig = {
  efficiency: {
    label: 'Efficiency %',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportEntry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchReports() {
      try {
        const res = await fetch(
          'https://opensheet.elk.sh/139mMw4VrHBS58LHb78PfjrVy06lLfESNq4FAoUb3tOs/reports'
        )
        if (!res.ok) throw new Error('Failed to fetch reports')
        const data = await res.json()
        setReports(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch reports')
      } finally {
        setIsLoading(false)
      }
    }

    fetchReports()
  }, [])

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Team performance analytics and insights</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="h-80" />
          <Skeleton className="h-80" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
          <p className="text-muted-foreground">Team performance analytics and insights</p>
        </div>
        <Card>
          <CardContent className="flex h-48 items-center justify-center text-muted-foreground">
            Failed to load report data
          </CardContent>
        </Card>
      </div>
    )
  }

  const chartData = reports.map((entry) => ({
    member: entry.member,
    tasksCompleted: parseInt(entry.tasksCompleted) || 0,
    hoursWorked: parseInt(entry.hoursWorked) || 0,
    efficiency: parseInt(entry.efficiency) || 0,
  }))

  const totalTasks = chartData.reduce((acc, curr) => acc + curr.tasksCompleted, 0)
  const totalHours = chartData.reduce((acc, curr) => acc + curr.hoursWorked, 0)
  const avgEfficiency = chartData.length > 0 
    ? Math.round(chartData.reduce((acc, curr) => acc + curr.efficiency, 0) / chartData.length)
    : 0
  const teamSize = chartData.length

  const getEfficiencyBadge = (efficiency: number) => {
    if (efficiency >= 90) return <Badge className="bg-chart-2 text-foreground">Excellent</Badge>
    if (efficiency >= 75) return <Badge className="bg-chart-4 text-foreground">Good</Badge>
    if (efficiency >= 60) return <Badge variant="secondary">Average</Badge>
    return <Badge variant="destructive">Needs Improvement</Badge>
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reports</h1>
        <p className="text-muted-foreground">Team performance analytics and insights</p>
      </div>

      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Team Members
            </CardTitle>
            <Users className="size-4 text-chart-1" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{teamSize}</div>
            <p className="text-xs text-muted-foreground mt-1">Active contributors</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Tasks Completed
            </CardTitle>
            <BarChart3 className="size-4 text-chart-2" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalTasks}</div>
            <p className="text-xs text-muted-foreground mt-1">Across all members</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Hours Worked
            </CardTitle>
            <Clock className="size-4 text-chart-4" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalHours}</div>
            <p className="text-xs text-muted-foreground mt-1">Hours logged</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Avg Efficiency
            </CardTitle>
            <TrendingUp className="size-4 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{avgEfficiency}%</div>
            <p className="text-xs text-muted-foreground mt-1">Team average</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Tasks & Hours by Member</CardTitle>
            <CardDescription>Compare task completion and hours worked</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={performanceConfig} className="h-64 w-full">
              <BarChart data={chartData} layout="vertical" margin={{ left: 0, right: 16 }}>
                <CartesianGrid horizontal={false} strokeDasharray="3 3" />
                <YAxis
                  dataKey="member"
                  type="category"
                  tickLine={false}
                  axisLine={false}
                  width={80}
                  tick={{ fontSize: 12 }}
                />
                <XAxis type="number" hide />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="tasksCompleted" fill="var(--color-tasksCompleted)" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Efficiency Breakdown</CardTitle>
            <CardDescription>Individual efficiency scores</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={efficiencyConfig} className="h-64 w-full">
              <LineChart data={chartData} margin={{ left: 0, right: 16, top: 16, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="member" 
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                />
                <YAxis 
                  domain={[0, 100]}
                  tickLine={false}
                  axisLine={false}
                  tick={{ fontSize: 12 }}
                />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="efficiency" 
                  stroke="var(--color-efficiency)" 
                  strokeWidth={2}
                  dot={{ fill: 'var(--color-efficiency)', strokeWidth: 2 }}
                />
              </LineChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Performance Report</CardTitle>
          <CardDescription>Individual team member metrics</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Member</TableHead>
                <TableHead className="text-right">Tasks Completed</TableHead>
                <TableHead className="text-right">Hours Worked</TableHead>
                <TableHead className="text-right">Efficiency</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {chartData.map((member, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{member.member}</TableCell>
                  <TableCell className="text-right">{member.tasksCompleted}</TableCell>
                  <TableCell className="text-right">{member.hoursWorked}h</TableCell>
                  <TableCell className="text-right">{member.efficiency}%</TableCell>
                  <TableCell className="text-right">
                    {getEfficiencyBadge(member.efficiency)}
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
