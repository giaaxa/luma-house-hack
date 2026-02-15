'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bell, Link2, Search, Sparkles, Wand2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const pageTitles: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/insights/my-content': 'My Content',
  '/insights/competitors': 'Competitor Radar',
  '/content/ideation': 'Ideation Lab',
  '/content/create': 'Content Studio',
  '/content/calendar': 'Publishing Calendar',
}

export function Topbar() {
  const pathname = usePathname()
  const title = pageTitles[pathname ?? ''] ?? 'Workspace'

  return (
    <div className="sticky top-0 z-20 border-b border-border/60 bg-background/70 px-6 py-4 backdrop-blur sm:px-8 lg:px-10">
      <div className="flex flex-wrap items-center gap-4">
        <div className="flex min-w-[200px] flex-1 flex-col">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Creovate</p>
          <h1 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
        </div>
        <div className="flex w-full max-w-sm items-center gap-2 rounded-full border border-border/70 bg-card/70 px-3 py-2 sm:w-[240px] lg:w-[320px]">
          <Search className="size-4 text-muted-foreground" />
          <Input
            placeholder="Search metrics, posts, or competitors"
            className="border-0 bg-transparent px-0 text-sm shadow-none focus-visible:ring-0"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Link2 className="size-4" />
            <span className="hidden sm:inline">Connect accounts</span>
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Wand2 className="size-4" />
            <span className="hidden sm:inline">New brief</span>
          </Button>
          <Button size="sm" className="gap-2">
            <Sparkles className="size-4" />
            <span className="hidden sm:inline">Generate</span>
          </Button>
          <Link
            href="/content/create"
            className={cn(
              'relative flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm'
            )}
          >
            <Bell className="size-4" />
            <Badge className="absolute -right-1 -top-1 h-5 w-5 justify-center rounded-full px-0 text-[10px]">3</Badge>
          </Link>
        </div>
      </div>
    </div>
  )
}
