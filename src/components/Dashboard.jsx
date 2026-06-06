import React from 'react';
import { curriculum } from '../data/curriculum';
import { IconFlame, IconAward, IconChevronRight, IconPlayerPlayFilled } from '@tabler/icons-react';

export default function Dashboard({ state, currentDay, setCurrentView }) {
  const todaysLesson = curriculum.find(c => c.day === currentDay) || curriculum[curriculum.length - 1];
  const isCompleted = state.completedDays.includes(currentDay);

  // Generate 30 days array
  const calendarDays = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="space-y-6 max-w-4xl mx-auto pb-16 md:pb-0 animate-[fadeIn_0.5s_ease-out]">
      {/* Top Bar Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="card flex flex-col items-center justify-center p-4">
          <div className="flex items-center gap-2 text-[var(--danger)] mb-1">
            <IconFlame size={24} className={state.streak > 0 && !isCompleted ? 'pulsing rounded-full' : ''} />
            <span className="text-2xl font-bold font-mono">{state.streak}</span>
          </div>
          <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Day Streak</span>
        </div>
        
        <div className="card flex flex-col items-center justify-center p-4">
          <div className="flex items-center gap-2 text-[var(--accent)] mb-1">
            <IconAward size={24} />
            <span className="text-2xl font-bold font-mono">{state.XP}</span>
          </div>
          <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold">Total XP</span>
        </div>

        <div className="card flex flex-col items-center justify-center p-4">
          <div className="text-lg font-bold text-[var(--primary)] mb-1">Phase {todaysLesson.phase}</div>
          <span className="text-xs text-[var(--text-muted)] uppercase tracking-wider font-semibold text-center leading-tight">
            {todaysLesson.phaseName}
          </span>
        </div>
      </div>

      {/* Hero Card */}
      <div className="card relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-[var(--primary)] opacity-5 rounded-bl-[100px] transition-transform group-hover:scale-110"></div>
        <div className="mb-2">
          <span className="inline-block px-3 py-1 rounded-full bg-[var(--primary)] bg-opacity-20 text-[var(--primary)] text-xs font-bold uppercase tracking-wider mb-3">
            Day {currentDay} of 30
          </span>
          <h2 className="text-3xl font-bold mb-2">{todaysLesson.title}</h2>
          <p className="text-[var(--text-muted)] text-lg">{todaysLesson.description}</p>
        </div>
        
        <div className="mt-8">
          <button 
            onClick={() => setCurrentView('lesson')}
            className={`btn w-full md:w-auto flex items-center justify-center gap-2 ${
              isCompleted 
                ? 'bg-[var(--card-bg)] border border-[var(--primary)] text-[var(--primary)]' 
                : 'btn-primary pulsing'
            }`}
          >
            {isCompleted ? 'Review Lesson' : 'Start Today\'s Lesson'}
            <IconChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* Streak Calendar */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <IconFlame size={20} className="text-[var(--danger)]" />
            Consistency Tracker
          </h3>
          <span className="text-sm font-medium text-[var(--text-muted)]">
            {state.completedDays.length} / 30 Days
          </span>
        </div>
        
        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {calendarDays.map(day => {
            const completed = state.completedDays.includes(day);
            const isToday = day === currentDay;
            const isFuture = day > currentDay;
            
            let cellClass = "aspect-square rounded-md flex items-center justify-center text-xs font-medium font-mono transition-all ";
            
            if (completed) {
              cellClass += "bg-[var(--primary)] text-white shadow-[0_0_10px_rgba(29,158,117,0.3)]";
            } else if (isToday) {
              cellClass += "border-2 border-[var(--primary)] text-[var(--primary)] pulsing";
            } else if (isFuture) {
              cellClass += "bg-[var(--border-color)] text-[var(--text-muted)] opacity-50";
            } else {
              // Missed
              cellClass += "border border-[var(--danger)] text-[var(--danger)] relative before:content-[''] before:absolute before:w-1.5 before:h-1.5 before:bg-[var(--danger)] before:rounded-full before:top-1 before:right-1";
            }

            return (
              <div key={day} className={cellClass} title={`Day ${day}`}>
                {day}
              </div>
            );
          })}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-6">
          <div className="h-2 w-full bg-[var(--border-color)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[var(--primary)] transition-all duration-1000 ease-out" 
              style={{ width: `${(state.completedDays.length / 30) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quote */}
      <div className="p-6 rounded-xl bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-dark)] border border-[var(--border-color)] italic text-[var(--text-muted)] text-center">
        {todaysLesson.quote}
      </div>
    </div>
  );
}
