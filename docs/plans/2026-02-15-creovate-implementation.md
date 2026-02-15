# Creovate Frontend MVP Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a working demo frontend for a social media content management platform with 8 pages, mock data, and localStorage persistence.

**Architecture:** Next.js 14 App Router with Zustand state management. Modular page structure with shared UI components via shadcn/ui. All data is mocked - no backend.

**Tech Stack:** Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Recharts, Lucide React, Framer Motion, Zustand

---

## Phase 1: Project Setup

### Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `tailwind.config.ts`, `next.config.js`

**Step 1: Create Next.js app**

Run:
```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir=false --import-alias="@/*" --use-npm
```

**Step 2: Verify it runs**

Run: `npm run dev`
Expected: App runs on localhost:3000

**Step 3: Commit**

```bash
git add -A && git commit -m "chore: initialize Next.js 14 project"
```

---

### Task 2: Install Dependencies

**Step 1: Install core dependencies**

Run:
```bash
npm install zustand recharts framer-motion lucide-react clsx tailwind-merge class-variance-authority
```

**Step 2: Install shadcn/ui**

Run:
```bash
npx shadcn@latest init -d
```

**Step 3: Install shadcn components**

Run:
```bash
npx shadcn@latest add button card input label select tabs badge dialog dropdown-menu avatar checkbox progress separator sheet tooltip accordion table
```

**Step 4: Commit**

```bash
git add -A && git commit -m "chore: install dependencies and shadcn components"
```

---

### Task 3: Setup Types

**Files:**
- Create: `types/index.ts`

**Step 1: Create types file**

```typescript
// types/index.ts
export type Platform = 'linkedin' | 'instagram' | 'twitter' | 'tiktok' | 'youtube'
export type Tone = 'professional' | 'casual' | 'inspirational' | 'educational' | 'humorous'
export type ContentType = 'text' | 'image' | 'carousel' | 'video'
export type PostStatus = 'draft' | 'scheduled' | 'published'

export interface Persona {
  id: string
  platform: Platform
  name: string
  tone: Tone
  topics: string[]
  goal: string
}

export interface PostMetrics {
  likes: number
  comments: number
  shares: number
  saves?: number
  impressions?: number
}

export interface Post {
  id: string
  platform: Platform
  type: ContentType
  content: string
  thumbnail?: string
  postedAt: string
  metrics: PostMetrics
  engagementRate: number
}

export interface Competitor {
  id: string
  platform: Platform
  handle: string
  displayName: string
  avatar: string
  bio: string
  followers: number
  engagementRate: number
  postsPerWeek: number
  posts: Post[]
}

export interface ScheduledPost {
  id: string
  platform: Platform
  content: string
  type: ContentType
  scheduledFor: string
  status: PostStatus
  persona?: string
}

export interface GeneratedIdea {
  id: string
  title: string
  content: string
  outline: string[]
  basedOn?: string
  format: ContentType
  platform: Platform
  predictedEngagement: number
  whyItWorks: string[]
}
```

**Step 2: Commit**

```bash
git add types/index.ts && git commit -m "feat: add TypeScript type definitions"
```

---

### Task 4: Setup Zustand Stores

**Files:**
- Create: `lib/stores/onboarding-store.ts`
- Create: `lib/stores/content-store.ts`
- Create: `lib/stores/ui-store.ts`

**Step 1: Create onboarding store**

```typescript
// lib/stores/onboarding-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Platform, Persona, Competitor } from '@/types'

interface OnboardingState {
  selectedPlatforms: Platform[]
  personas: Persona[]
  competitors: Competitor[]
  isComplete: boolean
  setSelectedPlatforms: (platforms: Platform[]) => void
  addPersona: (persona: Persona) => void
  updatePersona: (id: string, persona: Partial<Persona>) => void
  addCompetitor: (competitor: Competitor) => void
  removeCompetitor: (id: string) => void
  completeOnboarding: () => void
  resetOnboarding: () => void
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      selectedPlatforms: [],
      personas: [],
      competitors: [],
      isComplete: false,
      setSelectedPlatforms: (platforms) => set({ selectedPlatforms: platforms }),
      addPersona: (persona) => set((state) => ({ personas: [...state.personas, persona] })),
      updatePersona: (id, updates) => set((state) => ({
        personas: state.personas.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      addCompetitor: (competitor) => set((state) => ({ competitors: [...state.competitors, competitor] })),
      removeCompetitor: (id) => set((state) => ({
        competitors: state.competitors.filter((c) => c.id !== id)
      })),
      completeOnboarding: () => set({ isComplete: true }),
      resetOnboarding: () => set({
        selectedPlatforms: [],
        personas: [],
        competitors: [],
        isComplete: false
      })
    }),
    { name: 'creovate-onboarding' }
  )
)
```

**Step 2: Create content store**

```typescript
// lib/stores/content-store.ts
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { Post, ScheduledPost, GeneratedIdea } from '@/types'

interface ContentState {
  userPosts: Post[]
  scheduledPosts: ScheduledPost[]
  drafts: ScheduledPost[]
  currentIdea: GeneratedIdea | null
  inspirationPostId: string | null
  setUserPosts: (posts: Post[]) => void
  addScheduledPost: (post: ScheduledPost) => void
  updateScheduledPost: (id: string, updates: Partial<ScheduledPost>) => void
  deleteScheduledPost: (id: string) => void
  setCurrentIdea: (idea: GeneratedIdea | null) => void
  setInspirationPostId: (id: string | null) => void
}

export const useContentStore = create<ContentState>()(
  persist(
    (set) => ({
      userPosts: [],
      scheduledPosts: [],
      drafts: [],
      currentIdea: null,
      inspirationPostId: null,
      setUserPosts: (posts) => set({ userPosts: posts }),
      addScheduledPost: (post) => set((state) => ({
        scheduledPosts: [...state.scheduledPosts, post]
      })),
      updateScheduledPost: (id, updates) => set((state) => ({
        scheduledPosts: state.scheduledPosts.map((p) => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteScheduledPost: (id) => set((state) => ({
        scheduledPosts: state.scheduledPosts.filter((p) => p.id !== id)
      })),
      setCurrentIdea: (idea) => set({ currentIdea: idea }),
      setInspirationPostId: (id) => set({ inspirationPostId: id })
    }),
    { name: 'creovate-content' }
  )
)
```

**Step 3: Create UI store**

```typescript
// lib/stores/ui-store.ts
import { create } from 'zustand'
import { Platform, ContentType } from '@/types'

interface UIState {
  sidebarOpen: boolean
  activeModal: string | null
  filters: {
    platform: Platform | 'all'
    dateRange: '7d' | '30d' | '90d' | 'all'
    contentType: ContentType | 'all'
    sortBy: 'engagement' | 'reach' | 'saves' | 'comments'
  }
  setSidebarOpen: (open: boolean) => void
  setActiveModal: (modal: string | null) => void
  setFilter: <K extends keyof UIState['filters']>(key: K, value: UIState['filters'][K]) => void
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  activeModal: null,
  filters: {
    platform: 'all',
    dateRange: '30d',
    contentType: 'all',
    sortBy: 'engagement'
  },
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  setActiveModal: (modal) => set({ activeModal: modal }),
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value }
  }))
}))
```

**Step 4: Commit**

```bash
git add lib/stores && git commit -m "feat: add Zustand stores with persistence"
```

---

### Task 5: Setup Mock Data

**Files:**
- Create: `lib/mock-data/user-posts.ts`
- Create: `lib/mock-data/competitors.ts`
- Create: `lib/mock-data/calendar.ts`
- Create: `lib/mock-data/index.ts`

**Step 1: Create user posts mock data**

```typescript
// lib/mock-data/user-posts.ts
import { Post } from '@/types'

export const userPosts: Post[] = [
  // LinkedIn posts
  {
    id: 'lp1',
    platform: 'linkedin',
    type: 'carousel',
    content: '5 AI tools that changed how I work in 2024...',
    thumbnail: '/thumbnails/carousel-ai.jpg',
    postedAt: '2026-02-10T09:00:00Z',
    metrics: { likes: 892, comments: 67, shares: 134, saves: 245, impressions: 24500 },
    engagementRate: 5.4
  },
  {
    id: 'lp2',
    platform: 'linkedin',
    type: 'text',
    content: 'Hot take: Most LinkedIn advice is terrible. Here is what actually works...',
    postedAt: '2026-02-08T14:30:00Z',
    metrics: { likes: 1245, comments: 189, shares: 78, impressions: 31200 },
    engagementRate: 4.8
  },
  {
    id: 'lp3',
    platform: 'linkedin',
    type: 'image',
    content: 'My morning routine that helped me 10x my productivity',
    thumbnail: '/thumbnails/routine.jpg',
    postedAt: '2026-02-05T08:00:00Z',
    metrics: { likes: 567, comments: 45, shares: 23, impressions: 15600 },
    engagementRate: 4.1
  },
  {
    id: 'lp4',
    platform: 'linkedin',
    type: 'carousel',
    content: 'From 0 to 10K followers: What I learned',
    thumbnail: '/thumbnails/growth.jpg',
    postedAt: '2026-02-03T10:00:00Z',
    metrics: { likes: 2100, comments: 234, shares: 312, saves: 567, impressions: 45000 },
    engagementRate: 7.1
  },
  {
    id: 'lp5',
    platform: 'linkedin',
    type: 'text',
    content: 'The best career advice I ever received...',
    postedAt: '2026-02-01T11:00:00Z',
    metrics: { likes: 445, comments: 89, shares: 34, impressions: 12300 },
    engagementRate: 4.6
  },
  // Instagram posts
  {
    id: 'ip1',
    platform: 'instagram',
    type: 'carousel',
    content: 'Save this for later: 7 content ideas that always perform',
    thumbnail: '/thumbnails/ig-content.jpg',
    postedAt: '2026-02-11T18:00:00Z',
    metrics: { likes: 1567, comments: 89, shares: 234, saves: 890, impressions: 28000 },
    engagementRate: 6.2
  },
  {
    id: 'ip2',
    platform: 'instagram',
    type: 'video',
    content: 'POV: You finally figured out the algorithm',
    thumbnail: '/thumbnails/ig-algo.jpg',
    postedAt: '2026-02-09T12:00:00Z',
    metrics: { likes: 2340, comments: 156, shares: 445, saves: 678, impressions: 52000 },
    engagementRate: 7.0
  },
  {
    id: 'ip3',
    platform: 'instagram',
    type: 'image',
    content: 'Monday motivation: Your only limit is your mind',
    thumbnail: '/thumbnails/ig-monday.jpg',
    postedAt: '2026-02-04T07:00:00Z',
    metrics: { likes: 890, comments: 34, shares: 67, saves: 123, impressions: 18000 },
    engagementRate: 3.9
  },
  // Twitter posts
  {
    id: 'tp1',
    platform: 'twitter',
    type: 'text',
    content: 'Thread: 10 things I wish I knew before starting my creator journey',
    postedAt: '2026-02-12T15:00:00Z',
    metrics: { likes: 456, comments: 78, shares: 234, impressions: 45000 },
    engagementRate: 1.7
  },
  {
    id: 'tp2',
    platform: 'twitter',
    type: 'text',
    content: 'Controversial opinion: You do not need 10K followers to make money online.',
    postedAt: '2026-02-10T10:00:00Z',
    metrics: { likes: 1234, comments: 189, shares: 567, impressions: 89000 },
    engagementRate: 2.2
  },
  {
    id: 'tp3',
    platform: 'twitter',
    type: 'image',
    content: 'My content creation setup (2024 edition)',
    thumbnail: '/thumbnails/tw-setup.jpg',
    postedAt: '2026-02-07T14:00:00Z',
    metrics: { likes: 678, comments: 45, shares: 89, impressions: 34000 },
    engagementRate: 2.4
  }
]
```

**Step 2: Create competitors mock data**

```typescript
// lib/mock-data/competitors.ts
import { Competitor } from '@/types'

export const competitors: Competitor[] = [
  // LinkedIn competitors
  {
    id: 'c1',
    platform: 'linkedin',
    handle: 'lennysan',
    displayName: 'Lenny Rachitsky',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lenny',
    bio: 'Writing Lenny\'s Newsletter. Ex-Airbnb. Helping PMs grow.',
    followers: 456000,
    engagementRate: 5.8,
    postsPerWeek: 7,
    posts: [
      {
        id: 'c1p1',
        platform: 'linkedin',
        type: 'carousel',
        content: 'The best product managers I know all do these 5 things differently...',
        thumbnail: '/thumbnails/lenny-1.jpg',
        postedAt: '2026-02-11T09:00:00Z',
        metrics: { likes: 8900, comments: 456, shares: 890, saves: 2300, impressions: 180000 },
        engagementRate: 6.8
      },
      {
        id: 'c1p2',
        platform: 'linkedin',
        type: 'text',
        content: 'I interviewed 50 top PMs. Here is what surprised me most...',
        postedAt: '2026-02-09T14:00:00Z',
        metrics: { likes: 12400, comments: 678, shares: 1200, impressions: 245000 },
        engagementRate: 5.8
      },
      {
        id: 'c1p3',
        platform: 'linkedin',
        type: 'carousel',
        content: 'Framework: How to prioritize when everything feels urgent',
        thumbnail: '/thumbnails/lenny-2.jpg',
        postedAt: '2026-02-07T10:00:00Z',
        metrics: { likes: 7600, comments: 345, shares: 567, saves: 1890, impressions: 156000 },
        engagementRate: 6.7
      }
    ]
  },
  {
    id: 'c2',
    platform: 'linkedin',
    handle: 'elenaverna',
    displayName: 'Elena Verna',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elena',
    bio: 'Growth advisor. Board member. Ex-Miro, Amplitude, SurveyMonkey.',
    followers: 234000,
    engagementRate: 6.2,
    postsPerWeek: 5,
    posts: [
      {
        id: 'c2p1',
        platform: 'linkedin',
        type: 'text',
        content: 'PLG is not a strategy. It is an outcome. Here is what most people get wrong...',
        postedAt: '2026-02-10T08:00:00Z',
        metrics: { likes: 5600, comments: 234, shares: 445, impressions: 98000 },
        engagementRate: 6.4
      },
      {
        id: 'c2p2',
        platform: 'linkedin',
        type: 'carousel',
        content: '7 growth experiments that actually moved the needle',
        thumbnail: '/thumbnails/elena-1.jpg',
        postedAt: '2026-02-08T11:00:00Z',
        metrics: { likes: 4500, comments: 189, shares: 567, saves: 1200, impressions: 87000 },
        engagementRate: 7.4
      }
    ]
  },
  // Instagram competitors
  {
    id: 'c3',
    platform: 'instagram',
    handle: 'garyvee',
    displayName: 'Gary Vaynerchuk',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=gary',
    bio: 'CEO of VaynerMedia. 5x NYT Bestselling Author. Speaker.',
    followers: 10200000,
    engagementRate: 3.2,
    postsPerWeek: 14,
    posts: [
      {
        id: 'c3p1',
        platform: 'instagram',
        type: 'video',
        content: 'Stop waiting for permission. Start creating.',
        thumbnail: '/thumbnails/gary-1.jpg',
        postedAt: '2026-02-12T17:00:00Z',
        metrics: { likes: 89000, comments: 2300, shares: 12000, saves: 34000, impressions: 2800000 },
        engagementRate: 4.9
      },
      {
        id: 'c3p2',
        platform: 'instagram',
        type: 'carousel',
        content: '5 mindset shifts that changed everything for me',
        thumbnail: '/thumbnails/gary-2.jpg',
        postedAt: '2026-02-10T12:00:00Z',
        metrics: { likes: 156000, comments: 4500, shares: 23000, saves: 67000, impressions: 4500000 },
        engagementRate: 5.6
      }
    ]
  },
  {
    id: 'c4',
    platform: 'instagram',
    handle: 'chrisdo',
    displayName: 'Chris Do',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=chris',
    bio: 'Founder of The Futur. Emmy-winning designer. Educator.',
    followers: 1450000,
    engagementRate: 4.8,
    postsPerWeek: 8,
    posts: [
      {
        id: 'c4p1',
        platform: 'instagram',
        type: 'carousel',
        content: 'How to price your creative work (without undervaluing yourself)',
        thumbnail: '/thumbnails/chris-1.jpg',
        postedAt: '2026-02-11T14:00:00Z',
        metrics: { likes: 23000, comments: 890, shares: 4500, saves: 12000, impressions: 450000 },
        engagementRate: 9.0
      }
    ]
  },
  // Twitter competitors
  {
    id: 'c5',
    platform: 'twitter',
    handle: 'dickiebush',
    displayName: 'Dickie Bush',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=dickie',
    bio: 'Co-founder Ship 30 for 30. Writing online since 2020.',
    followers: 245000,
    engagementRate: 2.8,
    postsPerWeek: 21,
    posts: [
      {
        id: 'c5p1',
        platform: 'twitter',
        type: 'text',
        content: 'Thread: 10 writing frameworks I use every single day',
        postedAt: '2026-02-12T10:00:00Z',
        metrics: { likes: 4500, comments: 234, shares: 1200, impressions: 180000 },
        engagementRate: 3.3
      },
      {
        id: 'c5p2',
        platform: 'twitter',
        type: 'text',
        content: 'The fastest way to grow on Twitter: Write threads that solve problems.',
        postedAt: '2026-02-10T15:00:00Z',
        metrics: { likes: 2300, comments: 145, shares: 567, impressions: 98000 },
        engagementRate: 3.1
      }
    ]
  }
]
```

**Step 3: Create calendar mock data**

```typescript
// lib/mock-data/calendar.ts
import { ScheduledPost } from '@/types'

const today = new Date()
const addDays = (days: number) => {
  const d = new Date(today)
  d.setDate(d.getDate() + days)
  return d.toISOString()
}

export const scheduledPosts: ScheduledPost[] = [
  {
    id: 'sp1',
    platform: 'linkedin',
    content: '5 lessons from my first year as a content creator...',
    type: 'carousel',
    scheduledFor: addDays(1),
    status: 'scheduled'
  },
  {
    id: 'sp2',
    platform: 'instagram',
    content: 'Behind the scenes of my content creation process',
    type: 'video',
    scheduledFor: addDays(2),
    status: 'scheduled'
  },
  {
    id: 'sp3',
    platform: 'twitter',
    content: 'Thread: How I grew from 0 to 5K followers in 90 days',
    type: 'text',
    scheduledFor: addDays(3),
    status: 'scheduled'
  },
  {
    id: 'sp4',
    platform: 'linkedin',
    content: 'The biggest mistake I see new creators make...',
    type: 'text',
    scheduledFor: addDays(4),
    status: 'draft'
  },
  {
    id: 'sp5',
    platform: 'instagram',
    content: 'Save this: My favorite AI tools for creators',
    type: 'carousel',
    scheduledFor: addDays(5),
    status: 'draft'
  },
  {
    id: 'sp6',
    platform: 'linkedin',
    content: 'Why consistency beats virality every time',
    type: 'text',
    scheduledFor: addDays(-2),
    status: 'published'
  },
  {
    id: 'sp7',
    platform: 'twitter',
    content: 'Hot take: Engagement pods are killing your reach',
    type: 'text',
    scheduledFor: addDays(-1),
    status: 'published'
  }
]
```

**Step 4: Create index file**

```typescript
// lib/mock-data/index.ts
export { userPosts } from './user-posts'
export { competitors } from './competitors'
export { scheduledPosts } from './calendar'

export const platformConfig = {
  linkedin: {
    name: 'LinkedIn',
    color: '#0A66C2',
    icon: 'Linkedin',
    charLimit: 3000
  },
  instagram: {
    name: 'Instagram',
    color: '#E4405F',
    icon: 'Instagram',
    charLimit: 2200
  },
  twitter: {
    name: 'Twitter',
    color: '#1DA1F2',
    icon: 'Twitter',
    charLimit: 280
  },
  tiktok: {
    name: 'TikTok',
    color: '#000000',
    icon: 'Music2',
    charLimit: 2200
  },
  youtube: {
    name: 'YouTube',
    color: '#FF0000',
    icon: 'Youtube',
    charLimit: 5000
  }
} as const

export const toneOptions = [
  { value: 'professional', label: 'Professional' },
  { value: 'casual', label: 'Casual' },
  { value: 'inspirational', label: 'Inspirational' },
  { value: 'educational', label: 'Educational' },
  { value: 'humorous', label: 'Humorous' }
]

export const topicOptions = [
  'AI & Tech',
  'Marketing',
  'Career Growth',
  'Entrepreneurship',
  'Productivity',
  'Leadership',
  'Personal Branding',
  'Content Creation',
  'SaaS',
  'Finance'
]
```

**Step 5: Commit**

```bash
git add lib/mock-data && git commit -m "feat: add mock data for posts, competitors, and calendar"
```

---

### Task 6: Setup Utility Functions

**Files:**
- Create: `lib/utils.ts`

**Step 1: Create utilities**

```typescript
// lib/utils.ts
import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export function formatRelativeDate(dateString: string): string {
  const date = new Date(dateString)
  const now = new Date()
  const diffMs = now.getTime() - date.getTime()
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays < 7) return `${diffDays} days ago`
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`
  return formatDate(dateString)
}

export function getEngagementColor(rate: number): string {
  if (rate >= 5) return 'text-emerald-600 bg-emerald-50'
  if (rate >= 3) return 'text-amber-600 bg-amber-50'
  return 'text-red-600 bg-red-50'
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 9)
}
```

**Step 2: Commit**

```bash
git add lib/utils.ts && git commit -m "feat: add utility functions"
```

---

## Phase 2: Layout Components

### Task 7: Create Root Layout

**Files:**
- Modify: `app/layout.tsx`
- Create: `app/globals.css` (update)

**Step 1: Update globals.css**

```css
/* app/globals.css */
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 98%;
    --foreground: 240 10% 3.9%;
    --card: 0 0% 100%;
    --card-foreground: 240 10% 3.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 240 10% 3.9%;
    --primary: 263 70% 58%;
    --primary-foreground: 0 0% 100%;
    --secondary: 187 94% 43%;
    --secondary-foreground: 0 0% 100%;
    --muted: 240 4.8% 95.9%;
    --muted-foreground: 240 3.8% 46.1%;
    --accent: 240 4.8% 95.9%;
    --accent-foreground: 240 5.9% 10%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 0 0% 98%;
    --border: 240 5.9% 90%;
    --input: 240 5.9% 90%;
    --ring: 263 70% 58%;
    --radius: 0.75rem;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

**Step 2: Update root layout**

```typescript
// app/layout.tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Creovate - Turn Competitor Insights Into Content Gold',
  description: 'AI-powered social media content management platform'
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
```

**Step 3: Commit**

```bash
git add app/layout.tsx app/globals.css && git commit -m "feat: setup root layout with theme"
```

---

### Task 8: Create Sidebar Component

**Files:**
- Create: `components/layout/sidebar.tsx`

**Step 1: Create sidebar**

```typescript
// components/layout/sidebar.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  BarChart3,
  Users,
  PenSquare,
  Lightbulb,
  Calendar,
  Settings,
  ChevronDown,
  Menu
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { useUIStore } from '@/lib/stores/ui-store'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger
} from '@/components/ui/collapsible'
import { useState } from 'react'

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  {
    name: 'Insights',
    icon: BarChart3,
    children: [
      { name: 'My Content', href: '/insights/my-content' },
      { name: 'Competitors', href: '/insights/competitors' }
    ]
  },
  {
    name: 'Content',
    icon: PenSquare,
    children: [
      { name: 'Create New', href: '/content/create' },
      { name: 'Ideation', href: '/content/ideation' },
      { name: 'Calendar', href: '/content/calendar' }
    ]
  }
]

export function Sidebar() {
  const pathname = usePathname()
  const { sidebarOpen, setSidebarOpen } = useUIStore()
  const [openSections, setOpenSections] = useState<string[]>(['Insights', 'Content'])

  const toggleSection = (name: string) => {
    setOpenSections((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]
    )
  }

  return (
    <>
      {/* Mobile toggle */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-50 lg:hidden"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu className="h-5 w-5" />
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-40 w-64 transform bg-white border-r transition-transform duration-200 ease-in-out lg:translate-x-0',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <div className="flex h-16 items-center gap-2 px-6 border-b">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600" />
          <span className="font-semibold text-lg">Creovate</span>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navigation.map((item) =>
            item.children ? (
              <Collapsible
                key={item.name}
                open={openSections.includes(item.name)}
                onOpenChange={() => toggleSection(item.name)}
              >
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-100">
                  <div className="flex items-center gap-3">
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </div>
                  <ChevronDown
                    className={cn(
                      'h-4 w-4 transition-transform',
                      openSections.includes(item.name) && 'rotate-180'
                    )}
                  />
                </CollapsibleTrigger>
                <CollapsibleContent className="ml-8 mt-1 space-y-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        'block rounded-lg px-3 py-2 text-sm',
                        pathname === child.href
                          ? 'bg-violet-50 text-violet-700 font-medium'
                          : 'text-zinc-600 hover:bg-zinc-100'
                      )}
                    >
                      {child.name}
                    </Link>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            ) : (
              <Link
                key={item.href}
                href={item.href!}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
                  pathname === item.href
                    ? 'bg-violet-50 text-violet-700'
                    : 'text-zinc-700 hover:bg-zinc-100'
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.name}
              </Link>
            )
          )}
        </nav>

        <div className="border-t p-4">
          <Link
            href="/settings"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-zinc-600 hover:bg-zinc-100"
          >
            <Settings className="h-5 w-5" />
            Settings
          </Link>
        </div>
      </aside>
    </>
  )
}
```

**Step 2: Commit**

```bash
git add components/layout/sidebar.tsx && git commit -m "feat: add sidebar navigation component"
```

---

### Task 9: Create App Layout

**Files:**
- Create: `components/layout/app-layout.tsx`
- Create: `app/(app)/layout.tsx`

**Step 1: Create app layout wrapper**

```typescript
// components/layout/app-layout.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Sidebar } from './sidebar'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'

export function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const { isComplete } = useOnboardingStore()

  useEffect(() => {
    if (!isComplete) {
      router.push('/onboarding/platforms')
    }
  }, [isComplete, router])

  if (!isComplete) {
    return null
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <Sidebar />
      <main className="lg:pl-64">
        <div className="p-6 lg:p-8">{children}</div>
      </main>
    </div>
  )
}
```

**Step 2: Create app route group layout**

```typescript
// app/(app)/layout.tsx
import { AppLayout } from '@/components/layout/app-layout'

export default function Layout({ children }: { children: React.ReactNode }) {
  return <AppLayout>{children}</AppLayout>
}
```

**Step 3: Commit**

```bash
git add components/layout/app-layout.tsx app/\(app\)/layout.tsx && git commit -m "feat: add app layout with route protection"
```

---

## Phase 3: Landing Page

### Task 10: Create Landing Page Components

**Files:**
- Create: `components/landing/hero.tsx`
- Create: `components/landing/features.tsx`
- Create: `components/landing/footer.tsx`

**Step 1: Create Hero component**

```typescript
// components/landing/hero.tsx
'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700 text-white">
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
      <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8 lg:py-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur">
            <Sparkles className="h-4 w-4" />
            AI-Powered Content Intelligence
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Turn Competitor Insights Into Your{' '}
            <span className="bg-gradient-to-r from-cyan-300 to-cyan-100 bg-clip-text text-transparent">
              Content Gold Mine
            </span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-violet-100 sm:text-xl">
            Analyze what works for top creators, generate content ideas in your unique voice,
            and grow your audience faster with data-driven insights.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-violet-700 hover:bg-violet-50"
            >
              <Link href="/onboarding/platforms">
                Try Demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="ghost"
              size="lg"
              className="text-white hover:bg-white/10"
            >
              <Link href="#features">See How It Works</Link>
            </Button>
          </div>
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-white to-transparent" />
    </section>
  )
}
```

**Step 2: Create Features component**

```typescript
// components/landing/features.tsx
'use client'

import { motion } from 'framer-motion'
import { BarChart3, Users, Lightbulb, Mic2 } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: BarChart3,
    title: 'AI-Powered Competitive Analysis',
    description:
      'See exactly what content performs best for top creators in your niche. Understand the patterns behind viral posts.'
  },
  {
    icon: Users,
    title: 'Multi-Platform Strategy',
    description:
      'Manage LinkedIn, Instagram, Twitter, and more from one dashboard. Tailor content for each platform\'s unique audience.'
  },
  {
    icon: Lightbulb,
    title: 'Performance-Driven Insights',
    description:
      'Get actionable recommendations based on real data. Know what topics, formats, and timing work best.'
  },
  {
    icon: Mic2,
    title: 'Content in Your Voice',
    description:
      'Generate content ideas that match your unique style. AI learns your tone and adapts suggestions accordingly.'
  }
]

export function Features() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Everything you need to create winning content
          </h2>
          <p className="mt-4 text-lg text-zinc-600">
            Stop guessing. Start creating with confidence.
          </p>
        </div>
        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full border-zinc-200 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-violet-100">
                    <feature.icon className="h-6 w-6 text-violet-600" />
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

**Step 3: Create Footer component**

```typescript
// components/landing/footer.tsx
export function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-500 to-purple-600" />
            <span className="font-semibold text-white">Creovate</span>
          </div>
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Creovate. Demo purposes only.
          </p>
        </div>
      </div>
    </footer>
  )
}
```

**Step 4: Commit**

```bash
git add components/landing && git commit -m "feat: add landing page components"
```

---

### Task 11: Create Landing Page

**Files:**
- Modify: `app/page.tsx`

**Step 1: Update landing page**

```typescript
// app/page.tsx
import { Hero } from '@/components/landing/hero'
import { Features } from '@/components/landing/features'
import { Footer } from '@/components/landing/footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <Footer />
    </main>
  )
}
```

**Step 2: Commit**

```bash
git add app/page.tsx && git commit -m "feat: create landing page"
```

---

## Phase 4: Onboarding Flow

### Task 12: Create Onboarding Layout

**Files:**
- Create: `app/onboarding/layout.tsx`
- Create: `components/onboarding/progress-bar.tsx`

**Step 1: Create progress bar**

```typescript
// components/onboarding/progress-bar.tsx
'use client'

import { usePathname } from 'next/navigation'
import { Progress } from '@/components/ui/progress'

const steps = [
  { path: '/onboarding/platforms', label: 'Platforms', step: 1 },
  { path: '/onboarding/personas', label: 'Personas', step: 2 },
  { path: '/onboarding/competitors', label: 'Competitors', step: 3 }
]

export function OnboardingProgressBar() {
  const pathname = usePathname()
  const currentStep = steps.find((s) => s.path === pathname)?.step || 1
  const progress = (currentStep / steps.length) * 100

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-zinc-700">
          Step {currentStep} of {steps.length}
        </span>
        <span className="text-sm text-zinc-500">{steps[currentStep - 1]?.label}</span>
      </div>
      <Progress value={progress} className="h-2" />
    </div>
  )
}
```

**Step 2: Create onboarding layout**

```typescript
// app/onboarding/layout.tsx
import Link from 'next/link'
import { OnboardingProgressBar } from '@/components/onboarding/progress-bar'

export default function OnboardingLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b bg-white">
        <div className="mx-auto max-w-3xl px-6 py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-violet-600 to-purple-600" />
            <span className="font-semibold text-lg">Creovate</span>
          </Link>
        </div>
      </header>
      <main className="mx-auto max-w-3xl px-6 py-8">
        <OnboardingProgressBar />
        {children}
      </main>
    </div>
  )
}
```

**Step 3: Commit**

```bash
git add app/onboarding/layout.tsx components/onboarding/progress-bar.tsx && git commit -m "feat: add onboarding layout with progress bar"
```

---

### Task 13: Create Platforms Selection Page

**Files:**
- Create: `components/onboarding/platform-card.tsx`
- Create: `app/onboarding/platforms/page.tsx`

**Step 1: Create platform card**

```typescript
// components/onboarding/platform-card.tsx
'use client'

import { Linkedin, Instagram, Twitter, Music2, Youtube } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Platform } from '@/types'
import { Checkbox } from '@/components/ui/checkbox'

const icons: Record<Platform, React.ElementType> = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
  youtube: Youtube
}

const colors: Record<Platform, string> = {
  linkedin: 'bg-[#0A66C2]',
  instagram: 'bg-gradient-to-br from-[#833AB4] via-[#E4405F] to-[#FCAF45]',
  twitter: 'bg-[#1DA1F2]',
  tiktok: 'bg-black',
  youtube: 'bg-[#FF0000]'
}

interface PlatformCardProps {
  platform: Platform
  name: string
  selected: boolean
  onToggle: () => void
}

export function PlatformCard({ platform, name, selected, onToggle }: PlatformCardProps) {
  const Icon = icons[platform]

  return (
    <button
      onClick={onToggle}
      className={cn(
        'relative flex flex-col items-center gap-3 rounded-xl border-2 p-6 transition-all',
        selected
          ? 'border-violet-600 bg-violet-50 shadow-sm'
          : 'border-zinc-200 bg-white hover:border-zinc-300'
      )}
    >
      <div className="absolute top-3 right-3">
        <Checkbox checked={selected} />
      </div>
      <div className={cn('flex h-14 w-14 items-center justify-center rounded-xl text-white', colors[platform])}>
        <Icon className="h-7 w-7" />
      </div>
      <span className="font-medium text-zinc-900">{name}</span>
    </button>
  )
}
```

**Step 2: Create platforms page**

```typescript
// app/onboarding/platforms/page.tsx
'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { PlatformCard } from '@/components/onboarding/platform-card'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { Platform } from '@/types'
import { platformConfig } from '@/lib/mock-data'

const platforms: { id: Platform; name: string }[] = [
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'twitter', name: 'Twitter / X' },
  { id: 'tiktok', name: 'TikTok' },
  { id: 'youtube', name: 'YouTube' }
]

export default function PlatformsPage() {
  const router = useRouter()
  const { selectedPlatforms, setSelectedPlatforms } = useOnboardingStore()

  const togglePlatform = (platform: Platform) => {
    if (selectedPlatforms.includes(platform)) {
      setSelectedPlatforms(selectedPlatforms.filter((p) => p !== platform))
    } else {
      setSelectedPlatforms([...selectedPlatforms, platform])
    }
  }

  const handleContinue = () => {
    if (selectedPlatforms.length > 0) {
      router.push('/onboarding/personas')
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Which platforms do you use?</h1>
      <p className="mt-2 text-zinc-600">
        Select the platforms where you create content. You can always add more later.
      </p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {platforms.map((platform) => (
          <PlatformCard
            key={platform.id}
            platform={platform.id}
            name={platform.name}
            selected={selectedPlatforms.includes(platform.id)}
            onToggle={() => togglePlatform(platform.id)}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Button
          onClick={handleContinue}
          disabled={selectedPlatforms.length === 0}
          size="lg"
        >
          Continue
        </Button>
      </div>
    </div>
  )
}
```

**Step 3: Commit**

```bash
git add components/onboarding/platform-card.tsx app/onboarding/platforms/page.tsx && git commit -m "feat: add platforms selection page"
```

---

### Task 14: Create Personas Page

**Files:**
- Create: `components/onboarding/persona-form.tsx`
- Create: `app/onboarding/personas/page.tsx`

**Step 1: Create persona form**

```typescript
// components/onboarding/persona-form.tsx
'use client'

import { Linkedin, Instagram, Twitter, Music2, Youtube } from 'lucide-react'
import { Platform, Persona, Tone } from '@/types'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { toneOptions, topicOptions } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const icons: Record<Platform, React.ElementType> = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
  youtube: Youtube
}

interface PersonaFormProps {
  platform: Platform
  platformName: string
  persona: Persona
  onUpdate: (updates: Partial<Persona>) => void
}

export function PersonaForm({ platform, platformName, persona, onUpdate }: PersonaFormProps) {
  const Icon = icons[platform]

  const toggleTopic = (topic: string) => {
    if (persona.topics.includes(topic)) {
      onUpdate({ topics: persona.topics.filter((t) => t !== topic) })
    } else {
      onUpdate({ topics: [...persona.topics, topic] })
    }
  }

  return (
    <div className="rounded-xl border bg-white p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100">
          <Icon className="h-5 w-5 text-zinc-700" />
        </div>
        <h3 className="font-semibold text-lg">{platformName}</h3>
      </div>

      <div className="space-y-4">
        <div>
          <Label htmlFor={`${platform}-name`}>Persona Name</Label>
          <Input
            id={`${platform}-name`}
            value={persona.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
            placeholder="e.g., Professional Sarah, Creative Lifestyle"
            className="mt-1.5"
          />
        </div>

        <div>
          <Label htmlFor={`${platform}-tone`}>Voice / Tone</Label>
          <Select
            value={persona.tone}
            onValueChange={(value: Tone) => onUpdate({ tone: value })}
          >
            <SelectTrigger className="mt-1.5">
              <SelectValue placeholder="Select a tone" />
            </SelectTrigger>
            <SelectContent>
              {toneOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label>Topics / Niches</Label>
          <div className="mt-2 flex flex-wrap gap-2">
            {topicOptions.map((topic) => (
              <Badge
                key={topic}
                variant={persona.topics.includes(topic) ? 'default' : 'outline'}
                className={cn(
                  'cursor-pointer transition-colors',
                  persona.topics.includes(topic)
                    ? 'bg-violet-600 hover:bg-violet-700'
                    : 'hover:bg-zinc-100'
                )}
                onClick={() => toggleTopic(topic)}
              >
                {topic}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <Label htmlFor={`${platform}-goal`}>Primary Goal</Label>
          <Input
            id={`${platform}-goal`}
            value={persona.goal}
            onChange={(e) => onUpdate({ goal: e.target.value })}
            placeholder="e.g., Build authority, Grow following, Drive sales"
            className="mt-1.5"
          />
        </div>
      </div>
    </div>
  )
}
```

**Step 2: Create personas page**

```typescript
// app/onboarding/personas/page.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { PersonaForm } from '@/components/onboarding/persona-form'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { platformConfig } from '@/lib/mock-data'
import { Persona } from '@/types'
import { generateId } from '@/lib/utils'

const defaultPersonas: Record<string, Partial<Persona>> = {
  linkedin: {
    name: 'Sarah Chen - Thought Leader',
    tone: 'professional',
    topics: ['AI & Tech', 'Career Growth', 'SaaS'],
    goal: 'Establish authority & drive newsletter signups'
  },
  instagram: {
    name: 'Creative Lifestyle',
    tone: 'inspirational',
    topics: ['Content Creation', 'Personal Branding'],
    goal: 'Build engaged community'
  },
  twitter: {
    name: 'Tech Insights',
    tone: 'casual',
    topics: ['AI & Tech', 'Productivity'],
    goal: 'Grow following and drive engagement'
  }
}

export default function PersonasPage() {
  const router = useRouter()
  const { selectedPlatforms, personas, addPersona, updatePersona } = useOnboardingStore()

  useEffect(() => {
    // Initialize personas for selected platforms
    selectedPlatforms.forEach((platform) => {
      const exists = personas.find((p) => p.platform === platform)
      if (!exists) {
        const defaults = defaultPersonas[platform] || {}
        addPersona({
          id: generateId(),
          platform,
          name: defaults.name || '',
          tone: defaults.tone || 'professional',
          topics: defaults.topics || [],
          goal: defaults.goal || ''
        })
      }
    })
  }, [selectedPlatforms, personas, addPersona])

  const handleContinue = () => {
    router.push('/onboarding/competitors')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Define your content strategy</h1>
      <p className="mt-2 text-zinc-600">
        Create a persona for each platform to help us tailor content suggestions to your style.
      </p>

      <div className="mt-8 space-y-6">
        {selectedPlatforms.map((platform) => {
          const persona = personas.find((p) => p.platform === platform)
          if (!persona) return null

          return (
            <PersonaForm
              key={platform}
              platform={platform}
              platformName={platformConfig[platform].name}
              persona={persona}
              onUpdate={(updates) => updatePersona(persona.id, updates)}
            />
          )
        })}
      </div>

      <div className="mt-8 flex justify-between">
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
        <Button onClick={handleContinue} size="lg">
          Continue
        </Button>
      </div>
    </div>
  )
}
```

**Step 3: Commit**

```bash
git add components/onboarding/persona-form.tsx app/onboarding/personas/page.tsx && git commit -m "feat: add personas configuration page"
```

---

### Task 15: Create Competitors Page

**Files:**
- Create: `components/onboarding/competitor-input.tsx`
- Create: `app/onboarding/competitors/page.tsx`

**Step 1: Create competitor input**

```typescript
// components/onboarding/competitor-input.tsx
'use client'

import { useState } from 'react'
import { Plus, X, Linkedin, Instagram, Twitter, Music2, Youtube } from 'lucide-react'
import { Platform, Competitor } from '@/types'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { generateId } from '@/lib/utils'

const icons: Record<Platform, React.ElementType> = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
  youtube: Youtube
}

interface CompetitorInputProps {
  platform: Platform
  platformName: string
  competitors: Competitor[]
  onAdd: (competitor: Competitor) => void
  onRemove: (id: string) => void
}

export function CompetitorInput({
  platform,
  platformName,
  competitors,
  onAdd,
  onRemove
}: CompetitorInputProps) {
  const [handle, setHandle] = useState('')
  const Icon = icons[platform]

  const handleAdd = () => {
    if (handle.trim()) {
      const cleanHandle = handle.replace('@', '').trim()
      onAdd({
        id: generateId(),
        platform,
        handle: cleanHandle,
        displayName: cleanHandle,
        avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${cleanHandle}`,
        bio: '',
        followers: 0,
        engagementRate: 0,
        postsPerWeek: 0,
        posts: []
      })
      setHandle('')
    }
  }

  const platformCompetitors = competitors.filter((c) => c.platform === platform)

  return (
    <div className="rounded-xl border bg-white p-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-zinc-100">
          <Icon className="h-5 w-5 text-zinc-700" />
        </div>
        <h3 className="font-semibold text-lg">{platformName}</h3>
      </div>

      <div className="flex gap-2">
        <div className="relative flex-1">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400">@</span>
          <Input
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
            placeholder="username"
            className="pl-7"
          />
        </div>
        <Button onClick={handleAdd} size="icon">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {platformCompetitors.length > 0 && (
        <div className="mt-4 space-y-2">
          {platformCompetitors.map((competitor) => (
            <div
              key={competitor.id}
              className="flex items-center justify-between rounded-lg bg-zinc-50 px-3 py-2"
            >
              <div className="flex items-center gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={competitor.avatar} />
                  <AvatarFallback>{competitor.handle[0].toUpperCase()}</AvatarFallback>
                </Avatar>
                <span className="text-sm font-medium">@{competitor.handle}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                onClick={() => onRemove(competitor.id)}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
```

**Step 2: Create competitors page**

```typescript
// app/onboarding/competitors/page.tsx
'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { CompetitorInput } from '@/components/onboarding/competitor-input'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { useContentStore } from '@/lib/stores/content-store'
import { platformConfig, competitors as mockCompetitors, userPosts, scheduledPosts } from '@/lib/mock-data'
import { Competitor } from '@/types'

export default function CompetitorsPage() {
  const router = useRouter()
  const { selectedPlatforms, competitors, addCompetitor, removeCompetitor, completeOnboarding } = useOnboardingStore()
  const { setUserPosts } = useContentStore()

  useEffect(() => {
    // Pre-populate with sample competitors if empty
    if (competitors.length === 0) {
      mockCompetitors.forEach((c) => {
        if (selectedPlatforms.includes(c.platform)) {
          addCompetitor(c)
        }
      })
    }
  }, [])

  const handleComplete = () => {
    // Initialize user posts
    setUserPosts(userPosts.filter((p) => selectedPlatforms.includes(p.platform)))
    completeOnboarding()
    router.push('/dashboard')
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-zinc-900">Who inspires you in your niche?</h1>
      <p className="mt-2 text-zinc-600">
        We&apos;ll analyze what&apos;s working for them to help you create better content.
      </p>

      <div className="mt-8 space-y-6">
        {selectedPlatforms.map((platform) => (
          <CompetitorInput
            key={platform}
            platform={platform}
            platformName={platformConfig[platform].name}
            competitors={competitors}
            onAdd={addCompetitor}
            onRemove={removeCompetitor}
          />
        ))}
      </div>

      <div className="mt-8 flex justify-between">
        <Button variant="outline" onClick={() => router.back()}>
          Back
        </Button>
        <Button onClick={handleComplete} size="lg">
          Complete Setup
        </Button>
      </div>
    </div>
  )
}
```

**Step 3: Commit**

```bash
git add components/onboarding/competitor-input.tsx app/onboarding/competitors/page.tsx && git commit -m "feat: add competitors selection page"
```

---

## Phase 5: Dashboard

### Task 16: Create Dashboard Components

**Files:**
- Create: `components/dashboard/stat-card.tsx`
- Create: `components/dashboard/platform-card.tsx`
- Create: `components/dashboard/insight-card.tsx`
- Create: `components/dashboard/recent-posts.tsx`

**Step 1: Create stat card**

```typescript
// components/dashboard/stat-card.tsx
import { LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface StatCardProps {
  title: string
  value: string
  change?: string
  trend?: 'up' | 'down' | 'neutral'
  icon: LucideIcon
}

export function StatCard({ title, value, change, trend, icon: Icon }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-violet-100">
            <Icon className="h-5 w-5 text-violet-600" />
          </div>
          {change && (
            <div
              className={cn(
                'flex items-center gap-1 text-sm font-medium',
                trend === 'up' && 'text-emerald-600',
                trend === 'down' && 'text-red-600',
                trend === 'neutral' && 'text-zinc-500'
              )}
            >
              {trend === 'up' && <TrendingUp className="h-4 w-4" />}
              {trend === 'down' && <TrendingDown className="h-4 w-4" />}
              {change}
            </div>
          )}
        </div>
        <div className="mt-4">
          <p className="text-2xl font-bold text-zinc-900">{value}</p>
          <p className="text-sm text-zinc-500">{title}</p>
        </div>
      </CardContent>
    </Card>
  )
}
```

**Step 2: Create platform card**

```typescript
// components/dashboard/platform-card.tsx
'use client'

import Link from 'next/link'
import { Linkedin, Instagram, Twitter, Music2, Youtube, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Platform } from '@/types'
import { formatNumber } from '@/lib/utils'
import {
  LineChart,
  Line,
  ResponsiveContainer
} from 'recharts'

const icons: Record<Platform, React.ElementType> = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
  youtube: Youtube
}

const colors: Record<Platform, string> = {
  linkedin: '#0A66C2',
  instagram: '#E4405F',
  twitter: '#1DA1F2',
  tiktok: '#000000',
  youtube: '#FF0000'
}

interface PlatformCardProps {
  platform: Platform
  name: string
  followers: number
  engagementRate: number
  trend: number[]
}

export function PlatformCard({ platform, name, followers, engagementRate, trend }: PlatformCardProps) {
  const Icon = icons[platform]
  const chartData = trend.map((value, index) => ({ value, index }))

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="flex h-10 w-10 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: colors[platform] }}
            >
              <Icon className="h-5 w-5" />
            </div>
            <span className="font-semibold">{name}</span>
          </div>
          <Link
            href={`/insights/my-content?platform=${platform}`}
            className="text-violet-600 hover:text-violet-700"
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-2xl font-bold">{formatNumber(followers)}</p>
            <p className="text-sm text-zinc-500">Followers</p>
          </div>
          <div>
            <p className="text-2xl font-bold">{engagementRate}%</p>
            <p className="text-sm text-zinc-500">Engagement</p>
          </div>
        </div>

        <div className="mt-4 h-12">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line
                type="monotone"
                dataKey="value"
                stroke={colors[platform]}
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
```

**Step 3: Create insight card**

```typescript
// components/dashboard/insight-card.tsx
import Link from 'next/link'
import { Lightbulb, ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

interface InsightCardProps {
  title: string
  description: string
  metric?: string
  href: string
}

export function InsightCard({ title, description, metric, href }: InsightCardProps) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100">
            <Lightbulb className="h-5 w-5 text-amber-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-zinc-900">{title}</h3>
            <p className="mt-1 text-sm text-zinc-600">{description}</p>
            {metric && (
              <p className="mt-2 text-sm font-medium text-violet-600">{metric}</p>
            )}
          </div>
        </div>
        <div className="mt-4">
          <Button asChild variant="outline" size="sm" className="w-full">
            <Link href={href}>
              Generate Content
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
```

**Step 4: Create recent posts**

```typescript
// components/dashboard/recent-posts.tsx
'use client'

import { Post } from '@/types'
import { formatRelativeDate, formatNumber, getEngagementColor } from '@/lib/utils'
import { platformConfig } from '@/lib/mock-data'
import { Linkedin, Instagram, Twitter, Music2, Youtube, Heart, MessageCircle, Share2 } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'
import { Platform } from '@/types'

const icons: Record<Platform, React.ElementType> = {
  linkedin: Linkedin,
  instagram: Instagram,
  twitter: Twitter,
  tiktok: Music2,
  youtube: Youtube
}

interface RecentPostsProps {
  posts: Post[]
}

export function RecentPosts({ posts }: RecentPostsProps) {
  return (
    <div className="rounded-xl border bg-white">
      <div className="p-6 border-b">
        <h2 className="font-semibold text-lg">Recent Posts</h2>
      </div>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Content</TableHead>
            <TableHead>Platform</TableHead>
            <TableHead>Posted</TableHead>
            <TableHead>Engagement</TableHead>
            <TableHead className="text-right">Performance</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {posts.slice(0, 7).map((post) => {
            const Icon = icons[post.platform]
            return (
              <TableRow key={post.id}>
                <TableCell className="max-w-xs">
                  <p className="truncate text-sm">{post.content}</p>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-zinc-500" />
                    <span className="text-sm">{platformConfig[post.platform].name}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <span className="text-sm text-zinc-500">
                    {formatRelativeDate(post.postedAt)}
                  </span>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-3 text-sm text-zinc-500">
                    <span className="flex items-center gap-1">
                      <Heart className="h-3.5 w-3.5" />
                      {formatNumber(post.metrics.likes)}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle className="h-3.5 w-3.5" />
                      {formatNumber(post.metrics.comments)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Share2 className="h-3.5 w-3.5" />
                      {formatNumber(post.metrics.shares)}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <Badge className={getEngagementColor(post.engagementRate)}>
                    {post.engagementRate}%
                  </Badge>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
```

**Step 5: Commit**

```bash
git add components/dashboard && git commit -m "feat: add dashboard components"
```

---

### Task 17: Create Dashboard Page

**Files:**
- Create: `app/(app)/dashboard/page.tsx`

**Step 1: Create dashboard page**

```typescript
// app/(app)/dashboard/page.tsx
'use client'

import Link from 'next/link'
import { Users, TrendingUp, FileText, Award, BarChart3, Users2, Lightbulb } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { StatCard } from '@/components/dashboard/stat-card'
import { PlatformCard } from '@/components/dashboard/platform-card'
import { InsightCard } from '@/components/dashboard/insight-card'
import { RecentPosts } from '@/components/dashboard/recent-posts'
import { useOnboardingStore } from '@/lib/stores/onboarding-store'
import { useContentStore } from '@/lib/stores/content-store'
import { platformConfig } from '@/lib/mock-data'

export default function DashboardPage() {
  const { selectedPlatforms } = useOnboardingStore()
  const { userPosts } = useContentStore()

  // Calculate aggregate metrics
  const totalFollowers = 45200
  const avgEngagement = 3.8
  const postsThisMonth = userPosts.length
  const bestPlatform = 'linkedin'

  // Mock trend data
  const trends: Record<string, number[]> = {
    linkedin: [100, 120, 115, 140, 160, 155, 180],
    instagram: [80, 85, 90, 88, 95, 100, 105],
    twitter: [50, 55, 52, 60, 58, 65, 70]
  }

  const platformStats: Record<string, { followers: number; engagement: number }> = {
    linkedin: { followers: 23400, engagement: 4.2 },
    instagram: { followers: 15600, engagement: 3.5 },
    twitter: { followers: 6200, engagement: 1.8 }
  }

  const insights = [
    {
      title: 'Carousel posts trending',
      description: 'Carousel posts are getting 3.2x more saves this week',
      metric: '+45% engagement vs last week',
      href: '/content/ideation'
    },
    {
      title: 'AI content performing well',
      description: 'Posts about AI tools have 2.5x higher engagement',
      metric: 'Top topic in your niche',
      href: '/content/ideation'
    },
    {
      title: 'Best time to post',
      description: 'Tuesday mornings show 35% higher reach',
      metric: '9 AM - 11 AM optimal',
      href: '/content/calendar'
    }
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">Dashboard</h1>
          <p className="text-zinc-600">Welcome back! Here&apos;s how your content is performing.</p>
        </div>
        <Button asChild>
          <Link href="/content/create">Create Content</Link>
        </Button>
      </div>

      {/* Hero Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Followers"
          value="45.2K"
          change="+2.3%"
          trend="up"
          icon={Users}
        />
        <StatCard
          title="Avg Engagement"
          value="3.8%"
          change="+0.5%"
          trend="up"
          icon={TrendingUp}
        />
        <StatCard
          title="Posts (30 days)"
          value={postsThisMonth.toString()}
          icon={FileText}
        />
        <StatCard
          title="Best Platform"
          value="LinkedIn"
          change="+12%"
          trend="up"
          icon={Award}
        />
      </div>

      {/* Platform Breakdown */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Your Platforms</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {selectedPlatforms.map((platform) => (
            <PlatformCard
              key={platform}
              platform={platform}
              name={platformConfig[platform].name}
              followers={platformStats[platform]?.followers || 0}
              engagementRate={platformStats[platform]?.engagement || 0}
              trend={trends[platform] || []}
            />
          ))}
        </div>
      </div>

      {/* Insights */}
      <div>
        <h2 className="text-lg font-semibold mb-4">Trending in Your Niche</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {insights.map((insight, index) => (
            <InsightCard key={index} {...insight} />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline">
          <Link href="/insights/competitors">
            <Users2 className="mr-2 h-4 w-4" />
            Analyze Competitors
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/insights/my-content">
            <BarChart3 className="mr-2 h-4 w-4" />
            See What&apos;s Working
          </Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/content/ideation">
            <Lightbulb className="mr-2 h-4 w-4" />
            Generate Ideas
          </Link>
        </Button>
      </div>

      {/* Recent Posts */}
      <RecentPosts posts={userPosts} />
    </div>
  )
}
```

**Step 2: Commit**

```bash
git add app/\(app\)/dashboard/page.tsx && git commit -m "feat: create dashboard page"
```

---

## Phase 6: Insights Pages (Tasks 18-20)

See continuation in next section...

## Phase 7: Content Pages (Tasks 21-24)

See continuation in next section...

## Phase 8: Final Polish (Tasks 25-26)

See continuation in next section...

---

**Note:** This plan continues with Tasks 18-26 covering:
- My Content page with filters and post grid
- Competitors page with analysis and comparison
- Content Ideation page with AI generation UI
- Content Creator page with editor
- Content Calendar page
- Final testing and polish

Each task follows the same structure: exact files, step-by-step instructions, code snippets, and commit commands.
