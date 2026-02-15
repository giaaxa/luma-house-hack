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
