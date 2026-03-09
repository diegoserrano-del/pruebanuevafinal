'use client'

import { useState, useEffect } from 'react'
import { Bell, Clock, User } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

interface Reminder {
  id: string
  title: string
  dueDate: string
  priority: string
  member: string
  description?: string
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

function getPriorityColor(priority: string): string {
  switch (priority?.toLowerCase()) {
    case 'high':
      return 'border-l-destructive'
    case 'medium':
      return 'border-l-chart-4'
    case 'low':
      return 'border-l-chart-2'
    default:
      return 'border-l-border'
  }
}

export function RemindersList() {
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

  if (isLoading) {
    return (
      <div className="space-y-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="pb-2">
                <Skeleton className="h-4 w-24" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-12" />
              </CardContent>
            </Card>
          ))}
        </div>
        <Card>
          <CardHeader>
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-4 w-24" />
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="flex h-48 items-center justify-center text-muted-foreground">
          Failed to load reminders
        </CardContent>
      </Card>
    )
  }

  const highPriority = reminders.filter((r) => r.priority?.toLowerCase() === 'high')
  const mediumPriority = reminders.filter((r) => r.priority?.toLowerCase() === 'medium')
  const lowPriority = reminders.filter((r) => r.priority?.toLowerCase() === 'low')

  return (
    <div className="space-y-8">
      {/* Summary Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              High Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{highPriority.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Medium Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-4">{mediumPriority.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Low Priority
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-2">{lowPriority.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* All Reminders */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-5" />
            All Reminders
          </CardTitle>
          <CardDescription>
            {reminders.length} total reminder{reminders.length !== 1 ? 's' : ''}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {reminders.length === 0 ? (
            <div className="flex h-48 items-center justify-center text-muted-foreground">
              No reminders found
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {reminders.map((reminder, index) => (
                <div
                  key={reminder.id || index}
                  className={`rounded-lg border border-l-4 p-4 space-y-3 ${getPriorityColor(reminder.priority)}`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-medium leading-tight">{reminder.title}</h3>
                    <Badge variant={getPriorityVariant(reminder.priority)} className="shrink-0">
                      {reminder.priority}
                    </Badge>
                  </div>
                  
                  {reminder.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {reminder.description}
                    </p>
                  )}
                  
                  <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                    {reminder.dueDate && (
                      <div className="flex items-center gap-1">
                        <Clock className="size-3" />
                        <span>{reminder.dueDate}</span>
                      </div>
                    )}
                    {reminder.member && (
                      <div className="flex items-center gap-1">
                        <User className="size-3" />
                        <span>{reminder.member}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
