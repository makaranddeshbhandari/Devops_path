import React from 'react';
import { IconTarget, IconAward, IconCircleCheck, IconFlame } from '@tabler/icons-react';

const XP_LEVELS = [
  { name: 'Apprentice', min: 0 },
  { name: 'Junior DevOps', min: 500 },
  { name: 'DevOps Engineer', min: 1500 },
  { name: 'Senior DevOps', min: 3000 },
  { name: 'SRE', min: 5000 },
  { name: 'DevOps Architect', min: 7500 }
];

const BADGES = [
  { id: 'first_blood', name: 'First Blood', desc: 'Completed Day 1', icon: '🩸' },
  { id: 'on_fire', name: 'On Fire', desc: '3 Day Streak', icon: '🔥' },
  { id: 'week_warrior', name: 'Week Warrior', desc: '7 Day Streak', icon: '⚔️' },
  { id: 'survived_iam', name: 'Survived IAM', desc: 'Completed Phase 2', icon: '🛡️' },
  { id: 'automation', name: 'Automator', desc: 'Completed Phase 3', icon: '🤖' },
  { id: 'container_lord', name: 'Container Lord', desc: 'Completed Phase 4', icon: '🐳' },
  { id: 'observer', name: 'All-Seeing Eye', desc: 'Completed Phase 5', icon: '👁️' },
  { id: 'shipped_it', name: 'Shipped It', desc: 'Deployed end-to-end', icon: '🚀' },
  { id: 'chaos_monkey', name: 'Chaos Monkey', desc: 'Completed Day 28', icon: '🐒' },
  { id: 'documenter', name: 'Documenter', desc: 'Completed Day 30', icon: '📝' },
  { id: 'fixer', name: 'The Fixer', desc: 'Perfect score on 5 quizzes', icon: '🔧' },
  { id: 'architect', name: 'DevOps Architect', desc: 'Complete all 30 days', icon: '🏛️' }
];

export default function Progress({ state }) {
  const currentLevel = XP_LEVELS.slice().reverse().find(lvl => state.XP >= lvl.min) || XP_LEVELS[0];
  const nextLevel = XP_LEVELS[XP_LEVELS.indexOf(currentLevel) + 1];
  
  const progressToNext = nextLevel 
    ? ((state.XP - currentLevel.min) / (nextLevel.min - currentLevel.min)) * 100 
    : 100;

  // Phase completion logic
  const phases = [
    { num: 1, name: 'Foundations', range: [1, 5] },
    { num: 2, name: 'One Cloud', range: [6, 10] },
    { num: 3, name: 'Automation', range: [11, 16] },
    { num: 4, name: 'Containers', range: [17, 21] },
    { num: 5, name: 'Observability', range: [22, 26] },
    { num: 6, name: 'Real Projects', range: [27, 30] },
  ];

  const getPhaseCompletion = (phase) => {
    let completedInPhase = 0;
    const totalInPhase = phase.range[1] - phase.range[0] + 1;
    for (let i = phase.range[0]; i <= phase.range[1]; i++) {
      if (state.completedDays.includes(i)) completedInPhase++;
    }
    return { completed: completedInPhase, total: totalInPhase, percent: (completedInPhase / totalInPhase) * 100 };
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto pb-20 animate-[fadeIn_0.5s_ease-out]">
      <div className="card text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[var(--accent)] opacity-5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-[var(--primary)] opacity-5 rounded-full blur-3xl"></div>
        
        <h2 className="text-xl font-bold mb-1 text-[var(--text-muted)]">Current Rank</h2>
        <div className="text-4xl font-black mb-4 font-mono text-transparent bg-clip-text bg-gradient-to-r from-[var(--primary)] to-[var(--accent)]">
          {currentLevel.name}
        </div>
        
        <div className="max-w-md mx-auto">
          <div className="flex justify-between text-sm font-bold mb-2">
            <span>{state.XP} XP</span>
            <span className="text-[var(--text-muted)]">{nextLevel ? `${nextLevel.min} XP` : 'MAX LEVEL'}</span>
          </div>
          <div className="h-3 w-full bg-[var(--border-color)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--accent)] transition-all duration-1000" 
              style={{ width: `${progressToNext}%` }}
            ></div>
          </div>
          {nextLevel && (
            <p className="text-sm text-[var(--text-muted)] mt-2 font-medium">
              {nextLevel.min - state.XP} XP to {nextLevel.name}
            </p>
          )}
        </div>
      </div>

      {/* Phase Completion */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
          <IconTarget className="text-[var(--primary)]" />
          Curriculum Phases
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {phases.map(phase => {
            const comp = getPhaseCompletion(phase);
            const isDone = comp.percent === 100;
            return (
              <div key={phase.num} className="flex flex-col items-center">
                <div className="relative w-24 h-24 mb-3 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" fill="transparent" stroke="var(--border-color)" strokeWidth="8" />
                    <circle 
                      cx="50" cy="50" r="45" fill="transparent" 
                      stroke={isDone ? "var(--primary)" : "var(--accent)"} 
                      strokeWidth="8" 
                      strokeDasharray="283" 
                      strokeDashoffset={283 - (283 * comp.percent) / 100}
                      className="transition-all duration-1000 ease-out"
                    />
                  </svg>
                  <div className="absolute text-center">
                    {isDone ? (
                      <IconCircleCheck size={32} className="text-[var(--primary)] mx-auto" />
                    ) : (
                      <span className="font-bold font-mono text-lg">{Math.round(comp.percent)}%</span>
                    )}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-xs font-bold text-[var(--text-muted)] uppercase">Phase {phase.num}</div>
                  <div className="font-bold text-sm leading-tight">{phase.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Badges Grid */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
          <IconAward className="text-[#fbbf24]" />
          Badges & Achievements
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {BADGES.map(badge => {
            // Very simple auto-unlock logic for display purposes based on data
            // In a real app this would be triggered during completeDay
            let unlocked = false;
            if (badge.id === 'first_blood' && state.completedDays.includes(1)) unlocked = true;
            if (badge.id === 'on_fire' && state.streak >= 3) unlocked = true;
            if (badge.id === 'week_warrior' && state.streak >= 7) unlocked = true;
            if (badge.id === 'survived_iam' && getPhaseCompletion(phases[1]).percent === 100) unlocked = true;
            if (badge.id === 'automation' && getPhaseCompletion(phases[2]).percent === 100) unlocked = true;
            if (badge.id === 'container_lord' && getPhaseCompletion(phases[3]).percent === 100) unlocked = true;
            if (badge.id === 'observer' && getPhaseCompletion(phases[4]).percent === 100) unlocked = true;
            if (badge.id === 'chaos_monkey' && state.completedDays.includes(28)) unlocked = true;
            if (badge.id === 'documenter' && state.completedDays.includes(30)) unlocked = true;
            if (badge.id === 'architect' && state.completedDays.length === 30) unlocked = true;
            
            // Also check state.badgesEarned
            if (state.badgesEarned.includes(badge.id)) unlocked = true;

            return (
              <div 
                key={badge.id} 
                className={`flex flex-col items-center text-center p-3 rounded-lg border transition-all ${
                  unlocked 
                    ? 'border-[var(--primary)] bg-[var(--primary)] bg-opacity-5 badge-unlock' 
                    : 'border-[var(--border-color)] bg-[var(--bg-dark)] grayscale opacity-50'
                }`}
              >
                <div className="text-4xl mb-2">{badge.icon}</div>
                <h3 className="font-bold text-sm mb-1">{badge.name}</h3>
                <p className="text-[10px] text-[var(--text-muted)] leading-tight">{badge.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Quiz Heatmap */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-6">
          <IconFlame className="text-[var(--danger)]" />
          Quiz Mastery Heatmap
        </h2>
        <div className="flex flex-wrap gap-2">
          {Array.from({length: 30}, (_, i) => i + 1).map(day => {
            const score = state.quizScores[day];
            let bgClass = "bg-[var(--bg-dark)] border border-[var(--border-color)]";
            if (score === 3) bgClass = "bg-[#1D9E75] border-[#1D9E75] text-[#000]";
            else if (score === 2) bgClass = "bg-[#157959] border-[#157959] text-white";
            else if (score === 1) bgClass = "bg-[#0f543e] border-[#0f543e] text-[var(--text-muted)]";
            else if (score === 0) bgClass = "bg-[var(--danger)] border-[var(--danger)] opacity-50";

            return (
              <div 
                key={day} 
                className={`w-8 h-8 rounded flex items-center justify-center text-xs font-mono font-bold ${bgClass}`}
                title={`Day ${day}: ${score !== undefined ? score + '/3' : 'No attempt'}`}
              >
                {day}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
