'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { CheckCircle2, Instagram, Linkedin, Music2, Twitter, Youtube } from 'lucide-react'
import { platformConfig } from '@/lib/mock-data'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

const platformEntries = Object.entries(platformConfig)

export default function PlatformsPage() {
  const router = useRouter()
  const selectedPlatforms = useOnboardingStore((state) => state.selectedPlatforms)
  const setSelectedPlatforms = useOnboardingStore((state) => state.setSelectedPlatforms)

  const togglePlatform = (platform: keyof typeof platformConfig) => {
    const updated = selectedPlatforms.includes(platform)
      ? selectedPlatforms.filter((p) => p !== platform)
      : [...selectedPlatforms, platform]
    setSelectedPlatforms(updated)
  }

  const selectionCount = useMemo(() => selectedPlatforms.length, [selectedPlatforms])
  const connectTargets = selectionCount ? selectedPlatforms : (['linkedin', 'instagram', 'twitter'] as const)
  const platformIcons = {
    linkedin: Linkedin,
    instagram: Instagram,
    twitter: Twitter,
    tiktok: Music2,
    youtube: Youtube,
  }

  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Platform mix</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Which channels power your strategy?</h1>
        <p className="text-muted-foreground">
          Select the platforms you want Creovate to optimize. You can refine these later.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {platformEntries.map(([key, platform]) => {
          const isActive = selectedPlatforms.includes(key as keyof typeof platformConfig)
          return (
            <Card
              key={key}
              className={cn(
                'flex cursor-pointer items-center justify-between rounded-3xl border border-border/70 bg-card/80 p-6 transition',
                isActive ? 'border-primary bg-primary/5 shadow-md' : 'hover:border-primary/50'
              )}
              onClick={() => togglePlatform(key as keyof typeof platformConfig)}
            >
              <div>
                <p className="font-display text-lg font-semibold">{platform.name}</p>
                <p className="text-sm text-muted-foreground">Character limit: {platform.charLimit}</p>
              </div>
              <div
                className={cn(
                  'flex h-10 w-10 items-center justify-center rounded-full border',
                  isActive ? 'border-primary bg-primary text-primary-foreground' : 'border-border'
                )}
              >
                <CheckCircle2 className="size-5" />
              </div>
            </Card>
          )}
        )}
      </div>

      <Card className="rounded-3xl border border-border/70 bg-card/70 p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Connect accounts</p>
            <p className="font-display text-lg font-semibold">Link your social profiles</p>
            <p className="text-sm text-muted-foreground">
              Connect accounts to pull data via API for content analysis.
            </p>
          </div>
          <span className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
            OAuth placeholder
          </span>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {connectTargets.map((platform) => {
            const Icon = platformIcons[platform]
            return (
              <div
                key={platform}
                className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/70 p-3"
              >
                <div className="flex items-center gap-3 text-sm">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon className="size-4" />
                  </div>
                  <span className="font-semibold">{platformConfig[platform].name}</span>
                </div>
                <Button variant="outline" size="sm">
                  Connect
                </Button>
              </div>
            )
          })}
        </div>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          {selectionCount} platform{selectionCount === 1 ? '' : 's'} selected
        </p>
        <div className="flex gap-3">
          <Button variant="outline" asChild>
            <Link href="/">Back to landing</Link>
          </Button>
          <Button
            onClick={() => {
              if (!selectionCount) {
                setSelectedPlatforms(['linkedin', 'instagram', 'twitter'])
              }
              router.push('/onboarding/personas')
            }}
          >
            Continue to personas
          </Button>
        </div>
      </div>
    </div>
  )
}
