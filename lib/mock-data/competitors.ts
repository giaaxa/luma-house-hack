// lib/mock-data/competitors.ts
import { Competitor } from '@/types'

export const competitors: Competitor[] = [
  {
    id: 'c1',
    platform: 'linkedin',
    handle: 'lennysan',
    displayName: 'Lenny Rachitsky',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=lenny',
    bio: "Writing Lenny's Newsletter. Ex-Airbnb. Helping PMs grow.",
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
