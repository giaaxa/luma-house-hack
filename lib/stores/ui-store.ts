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
