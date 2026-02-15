'use client'

import { useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { useContentStore } from '@/lib/stores/content-store'
import { GeneratedIdea } from '@/types'

const ideaTemplates: GeneratedIdea[] = [
  {
    id: 'idea-1',
    title: 'The 3-Act Storytelling Carousel',
    content: 'A LinkedIn carousel that follows setup, tension, and resolution for creator growth.',
    outline: ['Hook: The problem creators face', 'Middle: What actually fixes it', 'Close: Actionable steps'],
    format: 'carousel',
    platform: 'linkedin',
    predictedEngagement: 7.2,
    whyItWorks: ['Narrative progression', 'High save intent', 'Optimized for carousel format'],
  },
  {
    id: 'idea-2',
    title: '60-Second Founder POV Reel',
    content: 'A quick POV video that shows a founder insight with a bold on-screen statement.',
    outline: ['Opening: POV statement', 'Middle: Lesson learned', 'CTA: Ask viewers to share'],
    format: 'video',
    platform: 'instagram',
    predictedEngagement: 6.4,
    whyItWorks: ['Short-form hook', 'Strong creator POV', 'Relatable pain point'],
  },
  {
    id: 'idea-3',
    title: 'Twitter Thread: Playbook Edition',
    content: 'A 7-tweet thread walking through a repeatable playbook for growth.',
    outline: ['Tweet 1: Big claim', 'Tweet 2-5: Steps', 'Tweet 6: Proof', 'Tweet 7: CTA'],
    format: 'text',
    platform: 'twitter',
    predictedEngagement: 5.9,
    whyItWorks: ['Clear steps', 'Quick skimmability', 'Call-to-action optimized'],
  },
]

export default function IdeationPage() {
  const router = useRouter()
  const competitors = useOnboardingStore((state) => state.competitors)
  const setCurrentIdea = useContentStore((state) => state.setCurrentIdea)
  const setInspirationPostId = useContentStore((state) => state.setInspirationPostId)
  const [activePostId, setActivePostId] = useState<string | null>(null)

  const allPosts = useMemo(() => competitors.flatMap((competitor) => competitor.posts), [competitors])

  return (
    <div className="space-y-8">
      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Inspiration source</p>
            <p className="font-display text-lg font-semibold">Select a post to remix</p>
          </div>
          <Badge className="bg-secondary text-secondary-foreground">{allPosts.length} posts</Badge>
        </div>
        {allPosts.length ? (
          <Tabs defaultValue="competitors" className="mt-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="competitors">Competitors</TabsTrigger>
              <TabsTrigger value="top">Top performers</TabsTrigger>
            </TabsList>
            <TabsContent value="competitors">
              <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                {allPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => {
                      setActivePostId(post.id)
                      setInspirationPostId(post.id)
                    }}
                    className={`text-left rounded-2xl border border-border/60 bg-background/70 p-4 transition hover:border-primary/60 ${
                      activePostId === post.id ? 'border-primary bg-primary/10' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="capitalize">{post.platform}</span>
                      <span>{post.engagementRate}% engagement</span>
                    </div>
                    <p className="mt-3 text-sm font-semibold text-foreground">{post.content}</p>
                  </button>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="top">
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {allPosts.slice(0, 4).map((post) => (
                  <div key={post.id} className="rounded-2xl border border-border/60 bg-background/70 p-4">
                    <p className="text-sm font-semibold text-foreground">{post.content}</p>
                    <p className="mt-2 text-xs text-muted-foreground">
                      {post.engagementRate}% engagement · {post.platform}
                    </p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-border/60 bg-background/70 p-6 text-sm text-muted-foreground">
            Add competitors during onboarding to unlock inspiration posts.
          </div>
        )}
      </Card>

      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Generated ideas</p>
            <p className="font-display text-lg font-semibold">AI recommendations</p>
          </div>
          <Button variant="secondary" size="sm" className="gap-2">
            <Sparkles className="size-4" />
            Regenerate
          </Button>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {ideaTemplates.map((idea) => (
            <div
              key={idea.id}
              className="flex h-full flex-col justify-between rounded-2xl border border-border/60 bg-background/70 p-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge className="bg-secondary text-secondary-foreground capitalize">{idea.platform}</Badge>
                  <span className="text-xs text-muted-foreground">{idea.predictedEngagement}% predicted</span>
                </div>
                <p className="text-sm font-semibold text-foreground">{idea.title}</p>
                <p className="text-xs text-muted-foreground">{idea.content}</p>
                <ul className="space-y-1 text-xs text-muted-foreground">
                  {idea.outline.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>
              <Button
                size="sm"
                className="mt-4"
                onClick={() => {
                  setCurrentIdea(idea)
                  router.push('/content/create')
                }}
              >
                Edit & create
              </Button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
