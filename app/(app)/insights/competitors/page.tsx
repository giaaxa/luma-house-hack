'use client'

import { useMemo, useState } from 'react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { platformConfig } from '@/lib/mock-data'

const formatNumber = (value: number) => new Intl.NumberFormat('en-US').format(value)

export default function CompetitorsPage() {
  const competitors = useOnboardingStore((state) => state.competitors)
  const [activeId, setActiveId] = useState(competitors[0]?.id ?? '')

  const activeCompetitor = useMemo(
    () => competitors.find((competitor) => competitor.id === activeId) ?? competitors[0],
    [activeId, competitors]
  )

  if (!activeCompetitor) {
    return (
      <Card className="rounded-3xl border border-border/70 bg-card/70 p-8 text-center text-sm text-muted-foreground">
        Add competitors in onboarding to unlock this view.
      </Card>
    )
  }

  return (
    <div className="space-y-8">
      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Competitive set</p>
            <p className="font-display text-lg font-semibold">Select a creator to analyze</p>
          </div>
          <Select value={activeCompetitor.id} onValueChange={(value) => setActiveId(value)}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Choose competitor" />
            </SelectTrigger>
            <SelectContent>
              {competitors.map((competitor) => (
                <SelectItem key={competitor.id} value={competitor.id}>
                  {competitor.displayName}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <div className="flex items-start gap-4">
            <Avatar className="h-14 w-14">
              <AvatarImage src={activeCompetitor.avatar} alt={activeCompetitor.displayName} />
              <AvatarFallback>{activeCompetitor.displayName[0]}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-display text-xl font-semibold">{activeCompetitor.displayName}</p>
              <p className="text-sm text-muted-foreground">@{activeCompetitor.handle}</p>
              <Badge className="mt-2 bg-secondary text-secondary-foreground">
                {platformConfig[activeCompetitor.platform].name}
              </Badge>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">{activeCompetitor.bio}</p>
          <div className="mt-6 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
            <div className="rounded-2xl border border-border/60 bg-background/70 p-3 text-center">
              <p className="font-semibold text-foreground">
                {formatNumber(activeCompetitor.followers)}
              </p>
              <p>Followers</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/70 p-3 text-center">
              <p className="font-semibold text-foreground">{activeCompetitor.engagementRate}%</p>
              <p>Engagement</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/70 p-3 text-center">
              <p className="font-semibold text-foreground">{activeCompetitor.postsPerWeek}</p>
              <p>Posts / week</p>
            </div>
          </div>
        </Card>

        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Performance gap</p>
          <h3 className="font-display text-lg font-semibold">How you compare</h3>
          <div className="mt-5 space-y-3 text-sm text-muted-foreground">
            {[
              'Competitor engagement is 1.4x higher on carousel posts.',
              'Their posting cadence is 2x weekly volume.',
              'Long-form content drives 60% of their saves.',
            ].map((line) => (
              <div
                key={line}
                className="rounded-2xl border border-border/60 bg-background/70 p-3"
              >
                {line}
              </div>
            ))}
          </div>
          <Button className="mt-5 w-full" variant="secondary">
            Generate counter-strategy
          </Button>
        </Card>
      </div>

      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Top posts</p>
            <h3 className="font-display text-lg font-semibold">What is winning for them</h3>
          </div>
          <Badge className="bg-secondary text-secondary-foreground">Last 30 days</Badge>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {activeCompetitor.posts.map((post) => (
            <div
              key={post.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-border/60 bg-background/70 p-4"
            >
              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground">{post.content}</p>
                <div className="flex items-center justify-between text-xs text-muted-foreground">
                  <span>{new Date(post.postedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
                  <span>{post.engagementRate}% engagement</span>
                </div>
              </div>
              <Button variant="outline" size="sm" className="mt-3">
                Generate similar
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
