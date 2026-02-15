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
