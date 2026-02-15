'use client'

import { useMemo } from 'react'
import { useRouter } from 'next/navigation'
import { competitors as competitorData, platformConfig } from '@/lib/mock-data'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

export default function CompetitorsPage() {
  const router = useRouter()
  const selectedPlatforms = useOnboardingStore((state) => state.selectedPlatforms)
  const selectedCompetitors = useOnboardingStore((state) => state.competitors)
  const addCompetitor = useOnboardingStore((state) => state.addCompetitor)
  const removeCompetitor = useOnboardingStore((state) => state.removeCompetitor)
  const completeOnboarding = useOnboardingStore((state) => state.completeOnboarding)

  const filteredCompetitors = useMemo(() => {
    if (!selectedPlatforms.length) return competitorData
    return competitorData.filter((competitor) => selectedPlatforms.includes(competitor.platform))
  }, [selectedPlatforms])

  const handleToggle = (id: string) => {
    const exists = selectedCompetitors.find((competitor) => competitor.id === id)
    if (exists) {
      removeCompetitor(id)
    } else {
      const data = competitorData.find((competitor) => competitor.id === id)
      if (data) addCompetitor(data)
    }
  }

  const handleFinish = () => {
    if (!selectedCompetitors.length) {
      competitorData.slice(0, 3).forEach((competitor) => addCompetitor(competitor))
    }
    completeOnboarding()
    router.push('/dashboard')
  }

  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Competitive radar</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Choose the creators you watch.</h1>
        <p className="text-muted-foreground">
          Add competitors to benchmark your output. You can swap these later in the dashboard.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredCompetitors.map((competitor) => {
          const isSelected = selectedCompetitors.some((item) => item.id === competitor.id)
          return (
            <Card
              key={competitor.id}
              className="flex h-full flex-col justify-between rounded-3xl border border-border/70 bg-card/70 p-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={competitor.avatar} alt={competitor.displayName} />
                    <AvatarFallback>{competitor.displayName[0]}</AvatarFallback>
                  </Avatar>
                  <Badge className="bg-secondary text-secondary-foreground">
                    {platformConfig[competitor.platform].name}
                  </Badge>
                </div>
                <div>
                  <p className="font-display text-lg font-semibold">{competitor.displayName}</p>
                  <p className="text-sm text-muted-foreground">@{competitor.handle}</p>
                </div>
                <p className="text-sm text-muted-foreground">{competitor.bio}</p>
                <div className="grid grid-cols-3 gap-2 text-xs text-muted-foreground">
                  <div className="rounded-xl border border-border/60 bg-background/60 p-2 text-center">
                    <p className="font-semibold text-foreground">
                      {(competitor.followers / 1000).toFixed(0)}k
                    </p>
                    <p>Followers</p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-background/60 p-2 text-center">
                    <p className="font-semibold text-foreground">{competitor.engagementRate}%</p>
                    <p>Engagement</p>
                  </div>
                  <div className="rounded-xl border border-border/60 bg-background/60 p-2 text-center">
                    <p className="font-semibold text-foreground">{competitor.postsPerWeek}</p>
                    <p>Posts/wk</p>
                  </div>
                </div>
              </div>
              <Button
                variant={isSelected ? 'secondary' : 'default'}
                className="mt-4"
                onClick={() => handleToggle(competitor.id)}
              >
                {isSelected ? 'Remove' : 'Track competitor'}
              </Button>
            </Card>
          )}
        )}
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/onboarding/personas')}>
          Back
        </Button>
        <Button onClick={handleFinish}>Finish & open dashboard</Button>
      </div>
    </div>
  )
}
