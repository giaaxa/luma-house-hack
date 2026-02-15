# Creovate Frontend MVP - Design Document

## Overview

Creovate is a social media content management platform demo that helps creators analyze their performance, learn from competitors, and generate content ideas. This is a frontend-only MVP with mock data.

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **UI Components:** shadcn/ui
- **Charts:** Recharts
- **Icons:** Lucide React
- **Animations:** Framer Motion (page transitions, hover states)
- **State Management:** Zustand with localStorage persistence

## Architecture

**Approach:** Zustand + Modular Pages

- Zustand for state management with built-in `persist` middleware for localStorage
- Each page as a self-contained module with co-located components
- Shared UI components in `/components/ui` (shadcn)
- Mock data in `/lib/mock-data/` organized by feature

## Project Structure

```
creovate/
├── app/
│   ├── layout.tsx              # Root layout with providers
│   ├── page.tsx                # Landing page
│   ├── onboarding/
│   │   ├── layout.tsx          # Onboarding layout with progress bar
│   │   ├── platforms/page.tsx
│   │   ├── personas/page.tsx
│   │   └── competitors/page.tsx
│   ├── dashboard/page.tsx
│   ├── insights/
│   │   ├── my-content/page.tsx
│   │   └── competitors/page.tsx
│   └── content/
│       ├── ideation/page.tsx
│       ├── create/page.tsx
│       └── calendar/page.tsx
├── components/
│   ├── ui/                     # shadcn components
│   ├── layout/                 # Navbar, Sidebar, Footer
│   ├── landing/                # Hero, Features, etc.
│   ├── onboarding/             # Platform cards, persona forms
│   ├── dashboard/              # Stat cards, charts
│   ├── insights/               # Post cards, competitor cards
│   └── content/                # Editor, calendar, ideation
├── lib/
│   ├── mock-data/              # All mock data files
│   ├── stores/                 # Zustand stores
│   └── utils.ts                # Helpers
└── types/                      # TypeScript interfaces
```

## Zustand Stores

- `useOnboardingStore` - platforms, personas, competitors, completion status
- `useContentStore` - user posts, drafts, scheduled content
- `useUIStore` - sidebar state, modals, filters

## Branding & Design System

### Color Palette

| Token | Hex | Usage |
|-------|-----|-------|
| Primary | #7C3AED (Violet 600) | CTAs, active states |
| Primary Dark | #6D28D9 (Violet 700) | Hover states |
| Secondary | #06B6D4 (Cyan 500) | Accents, highlights |
| Background | #FAFAFA (Gray 50) | Main background |
| Surface | #FFFFFF | Cards, modals |
| Text | #18181B (Zinc 900) | Primary text |
| Text Muted | #71717A (Zinc 500) | Secondary text |
| Success | #10B981 (Emerald 500) | Positive metrics |
| Warning | #F59E0B (Amber 500) | Neutral metrics |
| Danger | #EF4444 (Red 500) | Negative metrics |

### Typography

- Font: Inter (via next/font)
- Headings: Semi-bold, tight tracking
- Body: Regular weight

### Component Styling

- Cards: White background, subtle shadow, rounded-xl (12px)
- Buttons: Rounded-lg, primary uses gradient (violet → purple)
- Inputs: Rounded-lg, gray border, focus ring in primary color
- Charts: Violet/cyan color scheme, clean minimal style

## Data Models

```typescript
// Platform & Personas
type Platform = 'linkedin' | 'instagram' | 'twitter' | 'tiktok' | 'youtube'
type Tone = 'professional' | 'casual' | 'inspirational' | 'educational' | 'humorous'

interface Persona {
  id: string
  platform: Platform
  name: string
  tone: Tone
  topics: string[]
  goal: string
}

// Competitors
interface Competitor {
  id: string
  platform: Platform
  handle: string
  displayName: string
  avatar: string
  followers: number
  engagementRate: number
  posts: CompetitorPost[]
}

// Posts (both user and competitor)
interface Post {
  id: string
  platform: Platform
  type: 'text' | 'image' | 'carousel' | 'video'
  content: string
  thumbnail?: string
  postedAt: Date
  metrics: {
    likes: number
    comments: number
    shares: number
    saves?: number
    impressions?: number
  }
  engagementRate: number
}

// Content Calendar
interface ScheduledPost {
  id: string
  platform: Platform
  content: string
  type: Post['type']
  scheduledFor: Date
  status: 'draft' | 'scheduled' | 'published'
}
```

## Mock Data Volume

- 3 platforms pre-selected: LinkedIn, Instagram, Twitter
- 8-10 user posts per platform (~25 total)
- 3-4 competitors per platform with 5-6 posts each
- 2 weeks of calendar data (mix of drafts, scheduled, published)

### Sample Competitors

- LinkedIn: @lennysan, @blaborel, @elenaverna
- Instagram: @garyvee, @chrisDo, @jasonfalls
- Twitter: @aaborel, @dickiebush, @sahaborel

## Pages & Components

### Landing Page (`/`)

- `<Hero>` - Headline, subheading, "Try Demo" button, floating product mockup
- `<Features>` - 4-card grid with icons and descriptions
- `<Footer>` - Simple links, copyright

### Onboarding Flow

- `<OnboardingLayout>` - Progress bar (Step X of 3), consistent header
- `<PlatformCard>` - Clickable card with checkbox, platform icon
- `<PersonaForm>` - Accordion per platform, form fields inside
- `<CompetitorInput>` - Handle input with add/remove list

### Dashboard (`/dashboard`)

- `<StatCard>` - Metric, trend indicator, small sparkline
- `<PlatformCard>` - Platform stats with mini chart, link to details
- `<InsightCard>` - Trending insight with CTA
- `<RecentPostsTable>` - Sortable table of recent posts

### My Content (`/insights/my-content`)

- `<FilterBar>` - Platform, date range, content type, sort dropdowns
- `<PerformanceMetrics>` - 4 stat cards row
- `<InsightsList>` - What's working insights
- `<PostGrid>` - Grid of post cards with metrics
- `<PostDetailModal>` - Full post view with analysis

### Competitors (`/insights/competitors`)

- `<CompetitorSelector>` - Dropdown/tabs to switch competitors
- `<CompetitorProfile>` - Avatar, bio, stats
- `<ComparisonTable>` - Side-by-side metrics (you vs them)
- `<TopPostsGrid>` - Their best performing content
- `<PostAnalysisModal>` - Deep dive with "Generate Similar" CTA
- `<TrendsSection>` - Niche trend cards

### Content Ideation (`/content/ideation`)

- `<SourceSelector>` - Tabs for inspiration source
- `<CompetitorPostPicker>` - Grid to select inspiration post
- `<GenerationOptions>` - Platform, persona, type, tone controls
- `<GeneratedIdeas>` - 3 idea cards with outlines and predictions
- Loading state with animated text transitions

### Content Creator (`/content/create`)

- `<InspirationSidebar>` - Collapsible, shows source post
- `<PlatformTabs>` - Switch platforms, shows limits
- `<ContentEditor>` - Rich text area with AI toolbar
- `<CarouselBuilder>` - Slide management for carousels
- `<PredictionPanel>` - Right sidebar with engagement prediction
- `<ActionBar>` - Save draft, schedule, copy, export

### Content Calendar (`/content/calendar`)

- `<ViewToggle>` - Calendar/List/Board toggle
- `<CalendarGrid>` - Monthly view with post cards
- `<UpcomingList>` - Sidebar list of next posts
- `<QuickAddModal>` - Simplified post creation

## Navigation & State Flow

### Navigation Structure

```
Landing (/) → Onboarding → Dashboard
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
   My Content           Competitors            Ideation
        │                     │                     │
        └─────────────────────┴──────────┬──────────┘
                                         │
                                   Content Creator
                                         │
                                      Calendar
```

### Sidebar Navigation (after onboarding)

- Dashboard (home icon)
- Insights (collapsible)
  - My Content
  - Competitors
- Content (collapsible)
  - Create New
  - Ideation
  - Calendar

### Key State Flows

1. **Onboarding completion** → stores in Zustand + localStorage → redirects to dashboard
2. **"Generate Similar"** from competitor post → passes post ID to `/content/ideation` via query param
3. **"Edit & Create"** from ideation → passes idea to `/content/create` via store
4. **"Add to Calendar"** from creator → opens modal, saves to calendar store

### Route Protection

- If onboarding not complete, redirect `/dashboard/*` routes to `/onboarding/platforms`
- Landing page always accessible
- "Reset Demo" button in settings to clear localStorage and restart

## Design Decisions

- **No dark mode** - Keeps scope focused for MVP
- **Moderately polished** - Basic page transitions and hover states, skip complex animations
- **localStorage persistence** - User selections remembered across sessions
- **No backend** - All data is mock, no API calls
