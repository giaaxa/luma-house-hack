'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  CalendarDays,
  Crown,
  Home,
  LineChart,
  PenSquare,
  Sparkles,
  TrendingUp,
  Users2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useContentStore } from '@/lib/stores/content-store'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { useUIStore } from '@/lib/stores/ui-store'

const navigation = [
  {
    label: 'Overview',
    items: [
      { label: 'Dashboard', href: '/dashboard', icon: Home },
      { label: 'Performance', href: '/insights/my-content', icon: LineChart },
    ],
  },
  {
    label: 'Insights',
    items: [
      { label: 'Competitors', href: '/insights/competitors', icon: Users2 },
      { label: 'Trends', href: '/content/ideation', icon: TrendingUp },
    ],
  },
  {
    label: 'Content',
    items: [
      { label: 'Create', href: '/content/create', icon: PenSquare },
      { label: 'Calendar', href: '/content/calendar', icon: CalendarDays },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()
  const sidebarOpen = useUIStore((state) => state.sidebarOpen)
  const setSidebarOpen = useUIStore((state) => state.setSidebarOpen)
  const resetOnboarding = useOnboardingStore((state) => state.resetOnboarding)
  const setUserPosts = useContentStore((state) => state.setUserPosts)
  const setScheduledPosts = useContentStore((state) => state.setScheduledPosts)
  const setCurrentIdea = useContentStore((state) => state.setCurrentIdea)

  const handleReset = () => {
    resetOnboarding()
    setUserPosts([])
    setScheduledPosts([])
    setCurrentIdea(null)
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem('creovate-onboarding')
      window.localStorage.removeItem('creovate-content')
      window.location.href = '/'
    }
  }

  return (
    <aside
      className={cn(
        'sticky top-0 hidden h-screen w-72 flex-col border-r border-sidebar-border bg-sidebar px-6 py-8 lg:flex',
        sidebarOpen ? 'opacity-100' : 'opacity-95'
      )}
    >
      <div className="flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg">
            <Crown className="size-5" />
          </div>
          <div>
            <p className="font-display text-lg font-semibold tracking-tight">Creovate</p>
            <p className="text-xs text-muted-foreground">Creator intelligence</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="text-xs text-muted-foreground"
        >
          {sidebarOpen ? 'Hide' : 'Show'}
        </button>
      </div>

      <div className="mt-10 space-y-7">
        {navigation.map((section) => (
          <div key={section.label} className="space-y-2">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
              {section.label}
            </p>
            <div className="space-y-1">
              {section.items.map((item) => {
                const isActive = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition',
                      isActive
                        ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-sm'
                        : 'text-muted-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-foreground'
                    )}
                  >
                    <item.icon className="size-4" />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto space-y-4 rounded-2xl border border-dashed border-border bg-card/60 p-4">
        <div className="flex items-center gap-3 text-sm font-medium">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground">
            <Sparkles className="size-4" />
          </div>
          <div>
            <p className="font-semibold">Reset demo</p>
            <p className="text-xs text-muted-foreground">Clear local data</p>
          </div>
        </div>
        <Button variant="secondary" size="sm" onClick={handleReset}>
          Reset workspace
        </Button>
      </div>
    </aside>
  )
}
