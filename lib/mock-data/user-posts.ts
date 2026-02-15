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
