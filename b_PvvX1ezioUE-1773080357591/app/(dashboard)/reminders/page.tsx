import { Suspense } from 'react'
import { RemindersList } from '@/components/reminders/reminders-list'
import { Skeleton } from '@/components/ui/skeleton'

export default function RemindersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Reminders</h1>
        <p className="text-muted-foreground">
          Stay on top of your deadlines and important tasks
        </p>
      </div>

      <Suspense fallback={<RemindersListSkeleton />}>
        <RemindersList />
      </Suspense>
    </div>
  )
}

function RemindersListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-36 w-full rounded-lg" />
      ))}
    </div>
  )
}
