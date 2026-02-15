import Link from 'next/link'
import { ArrowRight, BarChart3, Layers3, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

const features = [
  {
    title: 'Creator command center',
    description: 'One workspace to monitor performance, campaigns, and calendar commitments.',
    icon: BarChart3,
  },
  {
    title: 'Competitor intelligence',
    description: 'Track how competitors perform, what formats win, and where gaps emerge.',
    icon: Layers3,
  },
  {
    title: 'AI ideation engine',
    description: 'Generate content angles and outlines tuned to your best performing posts.',
    icon: Sparkles,
  },
  {
    title: 'Publishing confidence',
    description: 'Forecast engagement before you hit publish with predictive guidance.',
    icon: ShieldCheck,
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      <header className="flex items-center justify-between px-6 py-6 sm:px-10">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Sparkles className="size-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">Creovate</p>
            <p className="text-xs text-muted-foreground">Creator intelligence suite</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm">
            See pricing
          </Button>
          <Button size="sm" asChild>
            <Link href="/onboarding/platforms">
              Try the demo
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </header>

      <main className="px-6 pb-20 sm:px-10">
        <section className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
              Creator operations, upgraded
            </div>
            <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl">
              The creator intelligence suite for teams who want repeatable wins.
            </h1>
            <p className="max-w-xl text-lg text-muted-foreground">
              Creovate brings performance analytics, competitor research, and AI ideation into a single
              workflow so you can ship smarter content at scale.
            </p>
          <div className="flex flex-wrap gap-3">
            <Button size="lg" asChild>
              <Link href="/onboarding/platforms">
                Launch demo workspace
                <ArrowRight className="size-4" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" asChild>
              <Link href="/dashboard">Go to dashboard</Link>
            </Button>
          </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              {['120%', '24h', '3x', '18k'].map((stat, index) => (
                <div key={stat} className="rounded-2xl border border-border/70 bg-card/70 p-4">
                  <p className="font-display text-2xl font-semibold text-foreground">{stat}</p>
                  <p className="text-xs text-muted-foreground">
                    {['Lift in saves', 'Turnaround', 'Idea velocity', 'Audience growth'][index]}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-4 rounded-[32px] border border-border/70 bg-card/70 p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold">Weekly creator pulse</p>
              <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                Updated today
              </span>
            </div>
            <div className="space-y-3">
              {[
                'Engagement rate +22% vs last week',
                'Carousel posts outperforming video by 1.6x',
                'Top competitor posting 5x more on LinkedIn',
              ].map((insight) => (
                <div
                  key={insight}
                  className="rounded-2xl border border-border/60 bg-background/80 p-4 text-sm"
                >
                  {insight}
                </div>
              ))}
            </div>
            <div className="rounded-2xl bg-primary/10 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Next up</p>
              <p className="font-display text-lg font-semibold text-foreground">Ideation sprint</p>
              <p className="text-sm text-muted-foreground">
                Generate 6 posts tuned for LinkedIn + Instagram.
              </p>
            </div>
          </div>
        </section>

        <section className="mt-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Why Creovate</p>
              <h2 className="font-display text-3xl font-semibold tracking-tight">Everything you need to scale</h2>
            </div>
            <Button variant="outline">See feature tour</Button>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex h-full flex-col gap-4 rounded-3xl border border-border/70 bg-card/70 p-6 shadow-sm"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <feature.icon className="size-5" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-display text-lg font-semibold">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  )
}
