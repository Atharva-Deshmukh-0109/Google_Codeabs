import { create } from 'zustand';
import DataService from '../services/DataService';

/**
 * Zustand Store for Election State Management
 * Handles real-time data flow and triggers UI states for animations.
 */

const useElectionStore = create((set, get) => ({
  candidates: [],
  timeline: [],
  stats: null,
  isLoading: false,
  error: null,
  
  // App-level state for "User Journey" animations
  // States: 'IDLE' | 'LOADING' | 'COUNTING_START' | 'RESULTS_REVEAL'
  animationState: 'IDLE',

  /**
   * Action: Initialize the application data
   */
  initElectionData: async () => {
    set({ isLoading: true, animationState: 'LOADING' });
    try {
      const timeline = await DataService.getTimeline();
      set({ timeline, isLoading: false, animationState: 'IDLE' });
    } catch (err) {
      set({ error: err.message, isLoading: false, animationState: 'IDLE' });
    }
  },

  /**
   * Action: Fetch all candidates and resolve their images
   */
  fetchCandidates: async (seedCandidates) => {
    set({ isLoading: true });
    try {
      const resolved = await Promise.all(
        seedCandidates.map(async (c) => {
          const profile = await DataService.getCandidateProfile(c.name, c.mpId);
          return { ...c, image: profile.image || c.image };
        })
      );
      set({ candidates: resolved, isLoading: false });
    } catch (err) {
      set({ error: 'Failed to resolve candidate images', isLoading: false });
    }
  },

  /**
   * Action: Fetch Live Stats and trigger corresponding animations
   */
  fetchLiveResults: async (state, year) => {
    set({ animationState: 'COUNTING_START' });
    
    try {
      const stats = await DataService.getElectionStats(state, year);
      
      // Artificial delay or logic to separate "Counting" from "Reveal" animations
      setTimeout(() => {
        set({ 
          stats, 
          animationState: 'RESULTS_REVEAL' 
        });
      }, 1500);

    } catch (err) {
      set({ error: 'Failed to fetch live data', animationState: 'IDLE' });
    }
  },

  resetAnimation: () => set({ animationState: 'IDLE' })
}));

export default useElectionStore;
