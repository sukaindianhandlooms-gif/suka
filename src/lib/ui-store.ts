import { create } from "zustand"

interface UiState {
  isHeroScrolled: boolean
  setHeroScrolled: (val: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  isHeroScrolled: false,
  setHeroScrolled: (val) => set({ isHeroScrolled: val }),
}))
