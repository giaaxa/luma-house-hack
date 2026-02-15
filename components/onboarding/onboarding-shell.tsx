'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Crown } from 'lucide-react'
import { Progress } from '@/components/ui/progress'
import { cn } from '@/lib/utils'

const steps = [
  { label: 'Platforms', href: '/onboarding/platforms' },
  { label: 'Personas', href: '/onboarding/personas' },
  { label: 'Competitors', href: '/onboarding/competitors' },
]

export function OnboardingShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const currentIndex = steps.findIndex((step) => step.href === pathname)
  const progressValue = Math.max(1, currentIndex + 1)

  return (
    <div className="min-h-screen px-6 pb-16 pt-10 sm:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Crown className="size-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">Creovate</p>
            <p className="text-xs text-muted-foreground">Demo onboarding</p>
          </div>
        </Link>
        <div className="min-w-[240px] max-w-sm flex-1">
          <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-muted-foreground">
            <span>Step {progressValue} of {steps.length}</span>
            <span>{steps[currentIndex]?.label ?? 'Setup'}</span>
          </div>
          <Progress value={(progressValue / steps.length) * 100} className="mt-2" />
        </div>
      </header>

      <nav className="mt-8 flex flex-wrap gap-2">
        {steps.map((step, index) => {
          const active = step.href === pathname
          return (
            <Link
              key={step.href}
              href={step.href}
              className={cn(
                'rounded-full border border-border px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em]',
                active ? 'bg-primary text-primary-foreground' : 'bg-card/70 text-muted-foreground'
              )}
            >
              {index + 1}. {step.label}
            </Link>
          )
        })}
      </nav>

      <div className="mt-10">{children}</div>
    </div>
  )
}
