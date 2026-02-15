'use client'

import { useMemo } from 'react'
import { Filter, Sparkles } from 'lucide-react'
import { useContentStore } from '@/lib/stores/content-store'
import { useUIStore } from '@/lib/stores/ui-store'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/lib/utils'

const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value)

export default function MyContentPage() {
  const userPosts = useContentStore((state) => state.userPosts)
  const filters = useUIStore((state) => state.filters)
  const setFilter = useUIStore((state) => state.setFilter)

  const filteredPosts = useMemo(() => {
    return userPosts.filter((post) => {
      if (filters.platform !== 'all' && post.platform !== filters.platform) return false
      if (filters.contentType !== 'all' && post.type !== filters.contentType) return false
      return true
    })
  }, [filters.contentType, filters.platform, userPosts])

  const totals = useMemo(() => {
    return filteredPosts.reduce(
      (acc, post) => {
        acc.likes += post.metrics.likes
        acc.comments += post.metrics.comments
        acc.shares += post.metrics.shares
        acc.saves += post.metrics.saves ?? 0
        return acc
      },
      { likes: 0, comments: 0, shares: 0, saves: 0 }
    )
  }, [filteredPosts])

  return (
    <div className="space-y-8">
      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Filters</p>
            <p className="font-display text-lg font-semibold">Performance controls</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Select
              value={filters.platform}
              onValueChange={(value) => setFilter('platform', value as typeof filters.platform)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All platforms</SelectItem>
                <SelectItem value="linkedin">LinkedIn</SelectItem>
                <SelectItem value="instagram">Instagram</SelectItem>
                <SelectItem value="twitter">Twitter</SelectItem>
                <SelectItem value="tiktok">TikTok</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
              </SelectContent>
            </Select>
            <Select
              value={filters.contentType}
              onValueChange={(value) => setFilter('contentType', value as typeof filters.contentType)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All types</SelectItem>
                <SelectItem value="text">Text</SelectItem>
                <SelectItem value="image">Image</SelectItem>
                <SelectItem value="carousel">Carousel</SelectItem>
                <SelectItem value="video">Video</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="size-4" />
              Advanced
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Likes', value: totals.likes },
          { label: 'Comments', value: totals.comments },
          { label: 'Shares', value: totals.shares },
          { label: 'Saves', value: totals.saves },
        ].map((item) => (
          <Card key={item.label} className="rounded-3xl border border-border/70 bg-card/70 p-5">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
            <p className="mt-3 font-display text-2xl font-semibold">
              {formatNumber(item.value)}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredPosts.map((post) => (
          <Card key={post.id} className="flex h-full flex-col justify-between rounded-3xl border border-border/70 bg-card/70 p-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Badge className="bg-secondary text-secondary-foreground capitalize">{post.platform}</Badge>
                <span className="text-xs text-muted-foreground">
                  {new Date(post.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </span>
              </div>
              <p className="font-semibold text-foreground">{post.content}</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                <div className="rounded-xl border border-border/60 bg-background/70 p-2 text-center">
                  <p className="font-semibold text-foreground">{post.engagementRate}%</p>
                  <p>Engagement</p>
                </div>
                <div className="rounded-xl border border-border/60 bg-background/70 p-2 text-center">
                  <p className="font-semibold text-foreground">{formatNumber(post.metrics.impressions ?? 0)}</p>
                  <p>Impressions</p>
                </div>
              </div>
            </div>
            <Button variant="secondary" size="sm" className="mt-4 gap-2">
              <Sparkles className="size-4" />
              Generate follow-up
            </Button>
          </Card>
        ))}
      </div>

      {!filteredPosts.length && (
        <Card className={cn('rounded-3xl border border-border/70 bg-card/70 p-8 text-center text-sm text-muted-foreground')}>
          No posts match those filters yet.
        </Card>
      )}
    </div>
  )
}
