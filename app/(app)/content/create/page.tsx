'use client'

import { useMemo, useState } from 'react'
import { CalendarDays, Copy, Save, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { useContentStore } from '@/lib/stores/content-store'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { platformConfig } from '@/lib/mock-data'

export default function ContentCreatePage() {
  const currentIdea = useContentStore((state) => state.currentIdea)
  const inspirationPostId = useContentStore((state) => state.inspirationPostId)
  const competitors = useOnboardingStore((state) => state.competitors)
  const personas = useOnboardingStore((state) => state.personas)

  const [title, setTitle] = useState(currentIdea?.title ?? '')
  const [content, setContent] = useState(currentIdea?.content ?? '')

  const inspirationPost = useMemo(() => {
    return competitors.flatMap((competitor) => competitor.posts).find((post) => post.id === inspirationPostId)
  }, [competitors, inspirationPostId])

  const primaryPersona = personas[0]

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Content studio</p>
              <p className="font-display text-lg font-semibold">Draft your post</p>
            </div>
            <Badge className="bg-secondary text-secondary-foreground">
              {currentIdea?.platform ?? 'linkedin'}
            </Badge>
          </div>

          <div className="mt-6 space-y-4">
            <Input
              placeholder="Post title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
            />
            <div className="rounded-2xl border border-border/60 bg-background/70 p-4">
              <textarea
                className="min-h-[220px] w-full resize-none bg-transparent text-sm outline-none"
                placeholder="Write your post or paste the generated outline here..."
                value={content}
                onChange={(event) => setContent(event.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['Add hook', 'Shorten', 'Improve clarity', 'Rewrite tone'].map((action) => (
                <Button key={action} variant="outline" size="sm">
                  {action}
                </Button>
              ))}
            </div>
          </div>
        </Card>

        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Prediction</p>
          <p className="font-display text-lg font-semibold">Estimated performance</p>
          <div className="mt-4 grid grid-cols-3 gap-3 text-xs text-muted-foreground">
            {[
              { label: 'Engagement', value: '6.8%' },
              { label: 'Saves', value: '1.2k' },
              { label: 'Impressions', value: '42k' },
            ].map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-border/60 bg-background/70 p-3 text-center">
                <p className="font-semibold text-foreground">{stat.value}</p>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="space-y-6">
        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Persona focus</p>
          <p className="font-display text-lg font-semibold">Voice settings</p>
          <div className="mt-4 space-y-3 text-sm text-muted-foreground">
            <div className="rounded-2xl border border-border/60 bg-background/70 p-3">
              <p className="font-semibold text-foreground">{primaryPersona?.name ?? 'Founder voice'}</p>
              <p>Tone: {primaryPersona?.tone ?? 'professional'}</p>
              <p>Goal: {primaryPersona?.goal ?? 'Drive qualified creator leads'}</p>
            </div>
            <div className="rounded-2xl border border-border/60 bg-background/70 p-3">
              <p className="font-semibold text-foreground">Platform requirements</p>
              <p>Character limit: {platformConfig[currentIdea?.platform ?? 'linkedin'].charLimit}</p>
              <p>Recommended format: {currentIdea?.format ?? 'carousel'}</p>
            </div>
          </div>
        </Card>

        <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Inspiration</p>
          <p className="font-display text-lg font-semibold">Source post</p>
          {inspirationPost ? (
            <div className="mt-4 rounded-2xl border border-border/60 bg-background/70 p-4 text-sm">
              <p className="font-semibold text-foreground">{inspirationPost.content}</p>
              <p className="mt-2 text-xs text-muted-foreground">
                {inspirationPost.platform} · {inspirationPost.engagementRate}% engagement
              </p>
            </div>
          ) : (
            <p className="mt-4 text-sm text-muted-foreground">Select an inspiration post in Ideation Lab.</p>
          )}
        </Card>

        <div className="flex flex-col gap-3">
          <Button className="gap-2">
            <Save className="size-4" />
            Save draft
          </Button>
          <Button variant="secondary" className="gap-2">
            <CalendarDays className="size-4" />
            Add to calendar
          </Button>
          <Button variant="outline" className="gap-2">
            <Copy className="size-4" />
            Copy content
          </Button>
          <Button variant="outline" className="gap-2">
            <Sparkles className="size-4" />
            Polish with AI
          </Button>
        </div>
      </div>
    </div>
  )
}
