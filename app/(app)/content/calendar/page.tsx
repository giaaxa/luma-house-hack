'use client'

import { useMemo } from 'react'
import { Plus } from 'lucide-react'
import { useContentStore } from '@/lib/stores/content-store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

export default function CalendarPage() {
  const scheduledPosts = useContentStore((state) => state.scheduledPosts)

  const calendarDays = useMemo(() => {
    const today = new Date()
    const first = new Date(today.getFullYear(), today.getMonth(), 1)
    const last = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    const days = []
    for (let i = 1; i <= last.getDate(); i += 1) {
      const date = new Date(today.getFullYear(), today.getMonth(), i)
      days.push(date)
    }
    return { first, last, days }
  }, [])

  return (
    <div className="space-y-8">
      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Publishing calendar</p>
            <p className="font-display text-lg font-semibold">Plan your next releases</p>
          </div>
          <Button className="gap-2">
            <Plus className="size-4" />
            Quick add
          </Button>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{calendarDays.first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</p>
              <p className="font-display text-lg font-semibold">Monthly overview</p>
            </div>
            <Badge className="bg-secondary text-secondary-foreground">{scheduledPosts.length} items</Badge>
          </div>
          <div className="mt-6 grid grid-cols-7 gap-2 text-xs">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
              <span key={day} className="text-muted-foreground">
                {day}
              </span>
            ))}
            {calendarDays.days.map((date) => {
              const dayPosts = scheduledPosts.filter((post) =>
                new Date(post.scheduledFor).toDateString() === date.toDateString()
              )
              return (
                <div
                  key={date.toISOString()}
                  className={cn(
                    'min-h-[72px] rounded-2xl border border-border/60 bg-background/70 p-2',
                    date.toDateString() === new Date().toDateString() && 'border-primary bg-primary/10'
                  )}
                >
                  <p className="font-semibold text-foreground">{date.getDate()}</p>
                  <div className="mt-1 space-y-1">
                    {dayPosts.slice(0, 2).map((post) => (
                      <div key={post.id} className="rounded-full bg-secondary px-2 py-0.5 text-[10px] text-secondary-foreground">
                        {post.platform}
                      </div>
                    ))}
                    {dayPosts.length > 2 && (
                      <div className="text-[10px] text-muted-foreground">+{dayPosts.length - 2} more</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Upcoming</p>
          <p className="font-display text-lg font-semibold">Next 7 days</p>
          <div className="mt-4 space-y-3">
            {scheduledPosts.slice(0, 6).map((post) => (
              <div key={post.id} className="rounded-2xl border border-border/60 bg-background/70 p-3 text-sm">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-foreground">{post.content}</p>
                  <Badge className="bg-secondary text-secondary-foreground capitalize">{post.platform}</Badge>
                </div>
                <p className="mt-2 text-xs text-muted-foreground">
                  {new Date(post.scheduledFor).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                    hour: 'numeric',
                    minute: '2-digit',
                  })}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
