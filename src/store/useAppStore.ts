import { create } from 'zustand';

interface AppState {
  // Modal states
  isTrailerModalOpen: boolean;
  isCardModalOpen: boolean;
  currentCardId: string | null;
  
  // Video states
  currentVideoRef: HTMLVideoElement | null;
  isVideoPlaying: boolean;
  
  // UI states
  showStickyBottom: boolean;
  
  // Actions
  openTrailerModal: () => void;
  closeTrailerModal: () => void;
  openCardModal: (cardId: string) => void;
  closeCardModal: () => void;
  setCurrentVideoRef: (ref: HTMLVideoElement | null) => void;
  setVideoPlaying: (playing: boolean) => void;
  setStickyBottomVisible: (visible: boolean) => void;
  closeAllModals: () => void;
}

export const useAppStore = create<AppState>((set) => ({
  // Initial states
  isTrailerModalOpen: false,
  isCardModalOpen: false,
  currentCardId: null,
  currentVideoRef: null,
  isVideoPlaying: false,
  showStickyBottom: false,
  
  // Actions
  openTrailerModal: () => set({ isTrailerModalOpen: true }),
  closeTrailerModal: () => set({ isTrailerModalOpen: false }),
  
  openCardModal: (cardId: string) => set({ 
    isCardModalOpen: true, 
    currentCardId: cardId 
  }),
  closeCardModal: () => set({ 
    isCardModalOpen: false, 
    currentCardId: null 
  }),
  
  setCurrentVideoRef: (ref: HTMLVideoElement | null) => set({ 
    currentVideoRef: ref 
  }),
  setVideoPlaying: (playing: boolean) => set({ 
    isVideoPlaying: playing 
  }),
  
  setStickyBottomVisible: (visible: boolean) => set({ 
    showStickyBottom: visible 
  }),
  
  closeAllModals: () => set({
    isTrailerModalOpen: false,
    isCardModalOpen: false,
    currentCardId: null,
    currentVideoRef: null,
  }),
}));