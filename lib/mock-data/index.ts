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
