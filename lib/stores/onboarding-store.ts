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
