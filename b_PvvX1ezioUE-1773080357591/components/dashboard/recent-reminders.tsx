'use client'

import { useState, useEffect } from 'react'
import { Bell, Clock } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

interface Reminder {
  id: string
  title: string
  dueDate: string
  priority: string
  member: string
}

function getPriorityVariant(priority: string): 'default' | 'secondary' | 'destructive' | 'outline' {
  switch (priority?.toLowerCase()) {
    case 'high':
      return 'destructive'
    case 'medium':
      return 'default'
    case 'low':
      return 'secondary'
    default:
      return 'outline'
  }
}

export function RecentReminders() {
  const [reminders, setReminders] = useState<Reminder[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchReminders() {
      try {
        const res = await fetch(
          'https://opensheet.elk.sh/139mMw4VrHBS58LHb78PfjrVy06lLfESNq4FAoUb3tOs/reminders'
        )
        if (!res.ok) throw new Error('Failed to fetch reminders')
        const data = await res.json()
        setReminders(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch reminders')
      } finally {
        setIsLoading(false)
      }
    }

    fetchReminders()
  }, [])

  const recentReminders = reminders.slice(0, 5)

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-5" />
            Recent Reminders
          </CardTitle>
          <CardDescription>Your latest reminders and deadlines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-5" />
            Recent Reminders
          </CardTitle>
          <CardDescription>Your latest reminders and deadlines</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            Failed to load reminders
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="size-5" />
          Recent Reminders
        </CardTitle>
        <CardDescription>Your latest reminders and deadlines</CardDescription>
      </CardHeader>
      <CardContent>
        {recentReminders.length === 0 ? (
          <div className="flex h-48 items-center justify-center text-muted-foreground">
            No reminders found
          </div>
        ) : (
          <div className="space-y-4">
            {recentReminders.map((reminder, index) => (
              <div
                key={reminder.id || index}
                className="flex items-start justify-between gap-4 rounded-lg border p-3"
              >
                <div className="space-y-1">
                  <p className="font-medium leading-none">{reminder.title}</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="size-3" />
                    <span>{reminder.dueDate}</span>
                    {reminder.member && (
                      <>
                        <span>-</span>
                        <span>{reminder.member}</span>
                      </>
                    )}
                  </div>
                </div>
                <Badge variant={getPriorityVariant(reminder.priority)}>
                  {reminder.priority}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
