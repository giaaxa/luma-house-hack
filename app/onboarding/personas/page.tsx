'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { platformConfig, toneOptions, topicOptions } from '@/lib/mock-data'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { Persona, Platform, Tone } from '@/types'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const defaultPersona = (platform: Platform): Persona => ({
  id: `${platform}-persona`,
  platform,
  name: platform === 'linkedin' ? 'Founder voice' : platform === 'instagram' ? 'Lifestyle curator' : 'Thread builder',
  tone: 'professional',
  topics: ['AI & Tech', 'Marketing'],
  goal: 'Grow qualified audience with consistent value posts',
})

export default function PersonasPage() {
  const router = useRouter()
  const selectedPlatforms = useOnboardingStore((state) => state.selectedPlatforms)
  const personas = useOnboardingStore((state) => state.personas)
  const addPersona = useOnboardingStore((state) => state.addPersona)
  const updatePersona = useOnboardingStore((state) => state.updatePersona)

  const platforms = useMemo<Platform[]>(
    () => (selectedPlatforms.length ? selectedPlatforms : ['linkedin', 'instagram', 'twitter']),
    [selectedPlatforms]
  )

  const [drafts, setDrafts] = useState<Record<string, Persona>>({})

  useEffect(() => {
    setDrafts((prev) => {
      const next = { ...prev }
      platforms.forEach((platform) => {
        if (!next[platform]) {
          const existing = personas.find((persona) => persona.platform === platform)
          next[platform] = existing ?? defaultPersona(platform)
        }
      })
      return next
    })
  }, [platforms, personas])

  const updateDraft = (platform: Platform, updates: Partial<Persona>) => {
    setDrafts((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        ...updates,
      },
    }))
  }

  const handleContinue = () => {
    platforms.forEach((platform) => {
      const draft = drafts[platform]
      if (!draft) return
      const exists = personas.find((persona) => persona.id === draft.id)
      if (exists) {
        updatePersona(draft.id, draft)
      } else {
        addPersona(draft)
      }
    })
    router.push('/onboarding/competitors')
  }

  return (
    <div className="space-y-8">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Persona setup</p>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Define the voices you publish in.</h1>
        <p className="text-muted-foreground">
          Create one persona per platform so the AI understands tone, focus, and goals.
        </p>
      </div>

      <div className="grid gap-6">
        {platforms.map((platform) => {
          const draft = drafts[platform] ?? defaultPersona(platform)
          return (
            <Card key={platform} className="rounded-3xl border border-border/70 bg-card/70 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{platformConfig[platform].name}</p>
                  <p className="font-display text-xl font-semibold">Persona profile</p>
                </div>
                <div className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                  {platformConfig[platform].charLimit} character limit
                </div>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor={`${platform}-name`}>Persona name</Label>
                    <Input
                      id={`${platform}-name`}
                      value={draft.name}
                      onChange={(event) => updateDraft(platform, { name: event.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Tone</Label>
                    <Select
                      value={draft.tone}
                      onValueChange={(value) => updateDraft(platform, { tone: value as Tone })}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select tone" />
                      </SelectTrigger>
                      <SelectContent>
                        {toneOptions.map((tone) => (
                          <SelectItem key={tone.value} value={tone.value}>
                            {tone.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Primary goal</Label>
                    <Input
                      value={draft.goal}
                      onChange={(event) => updateDraft(platform, { goal: event.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label>Key topics</Label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {topicOptions.map((topic) => {
                      const active = draft.topics.includes(topic)
                      return (
                        <label
                          key={topic}
                          className="flex items-center gap-2 rounded-xl border border-border/60 bg-background/70 px-3 py-2 text-sm"
                        >
                          <Checkbox
                            checked={active}
                            onCheckedChange={(checked) => {
                              const nextTopics = checked
                                ? [...draft.topics, topic]
                                : draft.topics.filter((item) => item !== topic)
                              updateDraft(platform, { topics: nextTopics })
                            }}
                          />
                          {topic}
                        </label>
                      )}
                    )}
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={() => router.push('/onboarding/platforms')}>
          Back
        </Button>
        <Button onClick={handleContinue}>Continue to competitors</Button>
      </div>
    </div>
  )
}
