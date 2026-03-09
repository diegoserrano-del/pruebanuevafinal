import { StatsCards } from '@/components/dashboard/stats-cards'
import { TeamChart } from '@/components/dashboard/team-chart'
import { RecentReminders } from '@/components/dashboard/recent-reminders'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Track your team's productivity and progress
        </p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-2">
        <TeamChart />
        <RecentReminders />
      </div>
    </div>
  )
}
