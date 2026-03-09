import { Suspense } from 'react'
import { TasksTable } from '@/components/tasks/tasks-table'
import { Skeleton } from '@/components/ui/skeleton'

export default function TasksPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tasks</h1>
        <p className="text-muted-foreground">
          Manage and track all team tasks
        </p>
      </div>

      <Suspense fallback={<TasksTableSkeleton />}>
        <TasksTable />
      </Suspense>
    </div>
  )
}

function TasksTableSkeleton() {
  return (
    <div className="space-y-4">
      <Skeleton className="h-10 w-full" />
      {Array.from({ length: 5 }).map((_, i) => (
        <Skeleton key={i} className="h-16 w-full" />
      ))}
    </div>
  )
}
