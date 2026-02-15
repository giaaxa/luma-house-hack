'use client'

import { useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Sidebar } from '@/components/layout/sidebar'
import { Topbar } from '@/components/layout/topbar'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { useContentStore } from '@/lib/stores/content-store'
import { scheduledPosts, userPosts } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const isComplete = useOnboardingStore((state) => state.isComplete)
  const userPostData = useContentStore((state) => state.userPosts)
  const scheduledPostData = useContentStore((state) => state.scheduledPosts)
  const setUserPosts = useContentStore((state) => state.setUserPosts)
  const setScheduledPosts = useContentStore((state) => state.setScheduledPosts)
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(useOnboardingStore.persist.hasHydrated())
    const unsub = useOnboardingStore.persist.onFinishHydration(() => {
      setHydrated(true)
    })
    return () => {
      unsub()
    }
  }, [])

  useEffect(() => {
    if (!hydrated) return
    if (!isComplete) {
      router.replace('/onboarding/platforms')
    }
  }, [hydrated, isComplete, router])

  useEffect(() => {
    if (!hydrated) return
    if (!userPostData.length) setUserPosts(userPosts)
    if (!scheduledPostData.length) setScheduledPosts(scheduledPosts)
  }, [hydrated, scheduledPostData.length, setScheduledPosts, setUserPosts, userPostData.length])

  const isOnboarding = useMemo(() => pathname?.startsWith('/onboarding'), [pathname])

  if (!hydrated || isOnboarding) {
    return null
  }

  return (
    <div className="flex min-h-screen w-full">
      <Sidebar />
      <div className={cn('flex min-h-screen w-full flex-1 flex-col')}>
        <Topbar />
        <main className="flex-1 px-6 pb-16 pt-6 sm:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  )
}
