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
  setScheduledPosts: (posts: ScheduledPost[]) => void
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
      setScheduledPosts: (posts) => set({ scheduledPosts: posts }),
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
