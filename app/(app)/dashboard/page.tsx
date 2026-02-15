'use client'

import { useMemo } from 'react'
import { CalendarDays, Flame, TrendingUp } from 'lucide-react'
import { useContentStore } from '@/lib/stores/content-store'
import { StatCard } from '@/components/dashboard/stat-card'
import { EngagementChart } from '@/components/dashboard/engagement-chart'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value)

export default function DashboardPage() {
  const userPosts = useContentStore((state) => state.userPosts)
  const scheduledPosts = useContentStore((state) => state.scheduledPosts)

  const totals = useMemo(() => {
    const likes = userPosts.reduce((sum, post) => sum + post.metrics.likes, 0)
    const comments = userPosts.reduce((sum, post) => sum + post.metrics.comments, 0)
    const shares = userPosts.reduce((sum, post) => sum + post.metrics.shares, 0)
    return { likes, comments, shares }
  }, [userPosts])

  const chartData = useMemo(() => {
    return userPosts
      .slice()
      .sort((a, b) => new Date(a.postedAt).getTime() - new Date(b.postedAt).getTime())
      .slice(-14)
      .map((post) => ({
        label: new Date(post.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        engagement: Math.round(post.engagementRate * 10 + post.metrics.likes / 200),
      }))
  }, [userPosts])

  const recentPosts = useMemo(() => userPosts.slice(0, 5), [userPosts])

  return (
    <div className="space-y-8">
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Total likes"
            value={formatNumber(totals.likes)}
            delta="+14%"
          />
          <StatCard
            label="Comments"
            value={formatNumber(totals.comments)}
            delta="+9%"
          />
          <StatCard
            label="Shares"
            value={formatNumber(totals.shares)}
            delta="+6%"
          />
        </div>
        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Momentum</p>
              <p className="font-display text-lg font-semibold">This week</p>
            </div>
            <Badge className="bg-secondary text-secondary-foreground">Trending up</Badge>
          </div>
          <div className="mt-6 space-y-4">
            {[
              { label: 'Avg engagement rate', value: '6.1%', icon: TrendingUp },
              { label: 'Top format', value: 'Carousel posts', icon: Flame },
              { label: 'Next publish', value: 'Tomorrow 9:00 AM', icon: CalendarDays },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/70 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-4" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-semibold text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <EngagementChart data={chartData} />
        <div className="grid gap-4">
          <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Connected accounts</p>
            <h3 className="font-display text-lg font-semibold">Link your profiles</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Connect social media accounts to pull data via API for content analysis.
            </p>
            <div className="mt-4 rounded-2xl border border-dashed border-border/60 bg-background/70 p-4 text-sm text-muted-foreground">
              No profiles connected yet.
            </div>
            <Button className="mt-4">Connect social accounts</Button>
          </Card>
          <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Upcoming</p>
            <h3 className="font-display text-lg font-semibold">Scheduled posts</h3>
            <div className="mt-4 space-y-3">
              {scheduledPosts.slice(0, 4).map((post) => (
                <div
                  key={post.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-background/70 p-3 text-sm"
                >
                  <div>
                    <p className="font-semibold text-foreground">{post.content}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(post.scheduledFor).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: 'numeric',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                  <span
                    className={cn(
                      'rounded-full px-3 py-1 text-xs font-semibold',
                      post.status === 'draft'
                        ? 'bg-amber-100 text-amber-700'
                        : post.status === 'scheduled'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-slate-100 text-slate-700'
                    )}
                  >
                    {post.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Recent posts</p>
            <h3 className="font-display text-lg font-semibold">Performance recap</h3>
          </div>
          <Badge className="bg-secondary text-secondary-foreground">Last 10 days</Badge>
        </div>
        <div className="mt-6 overflow-hidden rounded-2xl border border-border/60">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Post</TableHead>
                <TableHead>Platform</TableHead>
                <TableHead>Engagement</TableHead>
                <TableHead>Impressions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {recentPosts.map((post) => (
                <TableRow key={post.id}>
                  <TableCell className="font-medium">{post.content}</TableCell>
                  <TableCell className="capitalize">{post.platform}</TableCell>
                  <TableCell>{post.engagementRate}%</TableCell>
                  <TableCell>{formatNumber(post.metrics.impressions ?? 0)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  )
}
