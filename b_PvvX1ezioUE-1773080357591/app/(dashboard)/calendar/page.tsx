'use client'

import { useState, useEffect } from 'react'
import { Calendar } from '@/components/ui/calendar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { CalendarDays, Clock } from 'lucide-react'

interface CalendarEvent {
  id: string
  title: string
  date: string
  time: string
  type: string
  member: string
}

function parseEventDate(dateStr: string): Date | null {
  if (!dateStr) return null
  const date = new Date(dateStr)
  if (!isNaN(date.getTime())) return date
  return null
}

export default function CalendarPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date())
  const [events, setEvents] = useState<CalendarEvent[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchEvents() {
      try {
        const res = await fetch(
          'https://opensheet.elk.sh/139mMw4VrHBS58LHb78PfjrVy06lLfESNq4FAoUb3tOs/calendar'
        )
        if (!res.ok) throw new Error('Failed to fetch events')
        const data = await res.json()
        setEvents(data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch events')
      } finally {
        setIsLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const eventDates = events.reduce((acc, event) => {
    const date = parseEventDate(event.date)
    if (date) {
      const dateKey = date.toDateString()
      if (!acc[dateKey]) {
        acc[dateKey] = []
      }
      acc[dateKey].push(event)
    }
    return acc
  }, {} as Record<string, CalendarEvent[]>)

  const selectedDateEvents = selectedDate 
    ? eventDates[selectedDate.toDateString()] || []
    : []

  const getTypeVariant = (type: string): 'default' | 'secondary' | 'destructive' | 'outline' => {
    switch (type?.toLowerCase()) {
      case 'meeting':
        return 'default'
      case 'deadline':
        return 'destructive'
      case 'review':
        return 'secondary'
      default:
        return 'outline'
    }
  }

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Calendar</h1>
          <p className="text-muted-foreground">View and manage team events</p>
        </div>
        <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Calendar</h1>
          <p className="text-muted-foreground">View and manage team events</p>
        </div>
        <Card>
          <CardContent className="flex h-48 items-center justify-center text-muted-foreground">
            Failed to load calendar events
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Calendar</h1>
        <p className="text-muted-foreground">View and manage team events</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_350px]">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CalendarDays className="size-5" />
              Team Calendar
            </CardTitle>
            <CardDescription>Click on a date to view events</CardDescription>
          </CardHeader>
          <CardContent>
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={setSelectedDate}
              className="rounded-md border"
              modifiers={{
                hasEvents: Object.keys(eventDates).map((dateStr) => new Date(dateStr)),
              }}
              modifiersClassNames={{
                hasEvents: 'bg-primary/20 font-semibold',
              }}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>
              {selectedDate ? (
                <>Events for {selectedDate.toLocaleDateString('en-US', { 
                  month: 'short', 
                  day: 'numeric',
                  year: 'numeric'
                })}</>
              ) : (
                'Select a date'
              )}
            </CardTitle>
            <CardDescription>
              {selectedDateEvents.length} event{selectedDateEvents.length !== 1 ? 's' : ''} scheduled
            </CardDescription>
          </CardHeader>
          <CardContent>
            {selectedDateEvents.length === 0 ? (
              <div className="flex h-48 items-center justify-center text-muted-foreground">
                No events for this date
              </div>
            ) : (
              <div className="space-y-4">
                {selectedDateEvents.map((event, index) => (
                  <div
                    key={event.id || index}
                    className="rounded-lg border p-3 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium">{event.title}</p>
                      <Badge variant={getTypeVariant(event.type)}>
                        {event.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      {event.time && (
                        <div className="flex items-center gap-1">
                          <Clock className="size-3" />
                          <span>{event.time}</span>
                        </div>
                      )}
                      {event.member && <span>{event.member}</span>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* All Events List */}
      <Card>
        <CardHeader>
          <CardTitle>All Upcoming Events</CardTitle>
          <CardDescription>Complete list of scheduled events</CardDescription>
        </CardHeader>
        <CardContent>
          {events.length === 0 ? (
            <div className="flex h-32 items-center justify-center text-muted-foreground">
              No events found
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {events.map((event, index) => (
                <div
                  key={event.id || index}
                  className="rounded-lg border p-4 space-y-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-medium line-clamp-1">{event.title}</p>
                    <Badge variant={getTypeVariant(event.type)} className="shrink-0">
                      {event.type}
                    </Badge>
                  </div>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>{event.date}</div>
                    {event.time && (
                      <div className="flex items-center gap-1">
                        <Clock className="size-3" />
                        <span>{event.time}</span>
                      </div>
                    )}
                    {event.member && <div>{event.member}</div>}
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
