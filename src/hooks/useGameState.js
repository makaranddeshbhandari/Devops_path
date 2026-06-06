import { useState, useEffect } from 'react';

const DEFAULT_STATE = {
  userName: '',
  startDate: null,
  XP: 0,
  streak: 0,
  freezeTokens: 1,
  completedDays: [], // Array of day numbers completed
  quizScores: {}, // { day: score }
  notes: {}, // { day: { learned: '', practice: '', blockers: '' } }
  badgesEarned: [],
  theme: 'dark',
  lastCompletedDate: null
};

export function useGameState() {
  const [state, setState] = useState(() => {
    const saved = localStorage.getItem('devpath_state');
    if (saved) {
      return { ...DEFAULT_STATE, ...JSON.parse(saved) };
    }
    return DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem('devpath_state', JSON.stringify(state));
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state]);

  const updateState = (updates) => {
    setState((prev) => ({ ...prev, ...updates }));
  };

  const calculateCurrentDay = () => {
    if (!state.startDate) return 1;
    const start = new Date(state.startDate).setHours(0, 0, 0, 0);
    const today = new Date().setHours(0, 0, 0, 0);
    const diff = today - start;
    const day = Math.floor(diff / (1000 * 60 * 60 * 24)) + 1;
    return Math.min(Math.max(day, 1), 30);
  };

  const completeDay = (day, xpEarned) => {
    if (state.completedDays.includes(day)) return;

    const todayStr = new Date().toISOString().split('T')[0];
    
    let newStreak = state.streak;
    let newFreezeTokens = state.freezeTokens;
    
    if (state.lastCompletedDate) {
      const last = new Date(state.lastCompletedDate);
      const today = new Date();
      const diffDays = Math.floor((today - last) / (1000 * 60 * 60 * 24));
      
      if (diffDays === 1) {
        newStreak += 1;
      } else if (diffDays > 1) {
        if (newFreezeTokens >= diffDays - 1) {
          newFreezeTokens -= (diffDays - 1);
          newStreak += 1;
        } else {
          newStreak = 1;
        }
      }
    } else {
      newStreak = 1; // First day completed
    }

    // Check for weekly freeze token recharge
    // Simplified: Give 1 token if completing day 7, 14, 21, 28
    if (day % 7 === 0) {
      newFreezeTokens += 1;
    }

    const newCompletedDays = [...state.completedDays, day];
    const newXP = state.XP + xpEarned;

    updateState({
      completedDays: newCompletedDays,
      XP: newXP,
      streak: newStreak,
      freezeTokens: newFreezeTokens,
      lastCompletedDate: todayStr
    });
    
    return { newXP, newStreak };
  };

  const setOnboarding = (name) => {
    updateState({
      userName: name,
      startDate: new Date().toISOString()
    });
  };

  const saveQuizScore = (day, score) => {
    updateState({
      quizScores: { ...state.quizScores, [day]: score }
    });
  };

  const saveNotes = (day, dayNotes) => {
    updateState({
      notes: { ...state.notes, [day]: dayNotes }
    });
  };

  const awardBadge = (badgeId) => {
    if (!state.badgesEarned.includes(badgeId)) {
      updateState({
        badgesEarned: [...state.badgesEarned, badgeId]
      });
    }
  };

  const currentDay = calculateCurrentDay();

  return {
    state,
    updateState,
    currentDay,
    completeDay,
    setOnboarding,
    saveQuizScore,
    saveNotes,
    awardBadge
  };
}
