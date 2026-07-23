import { create } from 'zustand';

// ─── GLOBAL STATE ──────────────────────────────────────────────────────────────
// This is the "brain" of the portfolio.
// Every component reads from here — the bike position, current section, UI state.

export const useStore = create((set, get) => ({
  // ── Journey ──
  progress: 0,           // actual smooth progress (0 → 1)
  velocity: 0,           // current movement velocity
  isMoving: false,       // is the bike currently moving?
  journeyStarted: false, // has the user clicked "Start Journey"?

  // ── Loading ──
  isLoading: true,
  loadProgress: 0,       // 0 → 1 for loader animation

  // ── Section ──
  currentSection: 'home',

  // ── UI ──
  activeProject: null,   // open project modal
  isMuted: true,         // audio mute toggle
  navOpen: false,

  // ── Actions ──
  setProgress: (progress) => set({ progress }),
  setVelocity: (velocity) => set({ velocity }),
  setIsMoving: (isMoving) => set({ isMoving }),

  startJourney: () => set({ journeyStarted: true }),
  finishLoading: () => set({ isLoading: false }),
  setLoadProgress: (p) => set({ loadProgress: p }),

  setCurrentSection: (currentSection) => set({ currentSection }),
  setActiveProject: (activeProject) => set({ activeProject }),
  toggleMute: () => set(s => ({ isMuted: !s.isMuted })),
  setNavOpen: (navOpen) => set({ navOpen }),
}));
