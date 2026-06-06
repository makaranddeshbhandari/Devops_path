import React from 'react';
import { curriculum } from '../data/curriculum';
import { IconNotebook, IconLock } from '@tabler/icons-react';

export default function Journal({ state }) {
  // Sort completed days in descending order
  const journalEntries = [...state.completedDays]
    .sort((a, b) => b - a)
    .map(day => {
      const lesson = curriculum.find(c => c.day === day) || curriculum[0];
      const note = state.notes[day] || { learned: 'No notes added.', blockers: 'None' };
      return { day, lesson, note };
    });

  return (
    <div className="space-y-8 max-w-3xl mx-auto pb-20 animate-[fadeIn_0.5s_ease-out]">
      <div className="flex items-center gap-3 mb-8 border-b border-[var(--border-color)] pb-4">
        <IconNotebook size={32} className="text-[var(--accent)]" />
        <h1 className="text-3xl font-bold">Engineering Journal</h1>
      </div>

      {journalEntries.length === 0 ? (
        <div className="card text-center py-16 flex flex-col items-center opacity-50">
          <IconLock size={48} className="mb-4 text-[var(--text-muted)]" />
          <h2 className="text-xl font-bold mb-2">Your journal is empty</h2>
          <p className="text-[var(--text-muted)] max-w-xs mx-auto">
            Complete your first day's lesson to unlock the engineering journal and track your daily learnings.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {journalEntries.map((entry) => (
            <div key={entry.day} className="card relative pl-12">
              {/* Timeline marker */}
              <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col items-center">
                <div className="w-1 h-full bg-[var(--border-color)]"></div>
                <div className="absolute top-6 w-4 h-4 rounded-full bg-[var(--primary)] border-4 border-[var(--card-bg)]"></div>
              </div>

              <div className="mb-1 text-sm font-bold text-[var(--primary)] font-mono uppercase tracking-wider">
                Phase {entry.lesson.phase} • Day {entry.day}
              </div>
              <h2 className="text-2xl font-bold mb-4">{entry.lesson.title}</h2>
              
              <div className="space-y-4">
                <div className="p-4 rounded-lg bg-[var(--bg-dark)] border border-[var(--border-color)]">
                  <h3 className="text-xs font-bold text-[var(--text-muted)] uppercase mb-2">Learned</h3>
                  <p className="text-sm">{entry.note.learned || 'No notes provided.'}</p>
                </div>
                
                {entry.note.blockers && entry.note.blockers !== 'None' && (
                  <div className="p-4 rounded-lg bg-[var(--danger)] bg-opacity-10 border border-[var(--danger)] border-opacity-30">
                    <h3 className="text-xs font-bold text-[var(--danger)] uppercase mb-2">Blockers</h3>
                    <p className="text-sm text-[var(--danger)]">{entry.note.blockers}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
