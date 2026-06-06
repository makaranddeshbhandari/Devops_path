import React, { useState } from 'react';
import { curriculum } from '../data/curriculum';
import { IconCheck, IconTarget, IconTerminal2, IconBrain, IconTrophy, IconArrowRight } from '@tabler/icons-react';

export default function Lesson({ state, currentDay, completeDay, saveQuizScore, saveNotes, setCurrentView }) {
  const lesson = curriculum.find(c => c.day === currentDay) || curriculum[curriculum.length - 1];
  const isCompleted = state.completedDays.includes(currentDay);
  
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  
  const [notes, setNotes] = useState({ learned: '', blockers: '' });
  const [challengeDone, setChallengeDone] = useState(isCompleted);

  const handleQuizSubmit = () => {
    let correct = 0;
    lesson.quiz.forEach((q, i) => {
      if (quizAnswers[i] === q.answer) correct++;
    });
    
    setQuizScore(correct);
    setQuizSubmitted(true);
    
    // XP mapping: 100 for 3, 60 for 2, 30 for 1, 10 for 0
    let xp = 10;
    if (correct === 3) xp = 100;
    if (correct === 2) xp = 60;
    if (correct === 1) xp = 30;
    
    saveQuizScore(currentDay, correct);
  };

  const handleComplete = () => {
    if (!quizSubmitted) {
      alert("Please complete the quiz first!");
      return;
    }
    
    saveNotes(currentDay, notes);
    
    // Base XP is 50 for completing challenge, plus whatever they got on quiz
    let xpBase = 50;
    let quizXp = 10;
    if (quizScore === 3) quizXp = 100;
    if (quizScore === 2) quizXp = 60;
    if (quizScore === 1) quizXp = 30;
    
    completeDay(currentDay, xpBase + quizXp);
    setChallengeDone(true);
    
    // Move to Journal
    setTimeout(() => setCurrentView('journal'), 1500);
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto pb-20 animate-[fadeIn_0.5s_ease-out]">
      {/* Header */}
      <div>
        <div className="text-[var(--primary)] font-bold uppercase tracking-wider text-sm mb-2 font-mono">
          Phase {lesson.phase} • Day {currentDay}
        </div>
        <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
        <p className="text-xl text-[var(--text-muted)]">{lesson.description}</p>
      </div>

      {/* SECTION A: What you'll learn */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <IconTarget className="text-[var(--primary)]" />
          What You'll Learn Today
        </h2>
        <ul className="space-y-3">
          {lesson.learningGoals.map((goal, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <IconCheck size={20} className="text-[var(--primary)] mt-1 flex-shrink-0" />
              <span>{goal}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* SECTION B: Key Concepts & Code */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <IconBrain className="text-[var(--accent)]" />
          Key Concepts
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {lesson.concepts.map((concept, idx) => (
            <div key={idx} className="p-4 rounded-lg bg-[var(--bg-dark)] border border-[var(--border-color)]">
              <h3 className="font-bold mb-1">{concept.title}</h3>
              <p className="text-sm text-[var(--text-muted)]">{concept.description}</p>
            </div>
          ))}
        </div>

        <h3 className="font-bold flex items-center gap-2 mb-3 text-[var(--primary)]">
          <IconTerminal2 size={20} />
          Terminal / Code
        </h3>
        <div className="terminal-block">
          <pre><code>{lesson.codeSnippet}</code></pre>
        </div>
      </div>

      {/* SECTION C: Practice Quiz */}
      <div className="card">
        <h2 className="text-xl font-bold flex items-center gap-2 mb-4">
          <IconTrophy className="text-[#fbbf24]" />
          Practice Quiz
        </h2>
        
        <div className="space-y-6">
          {lesson.quiz.map((q, qIdx) => (
            <div key={qIdx} className="space-y-3">
              <p className="font-medium">{qIdx + 1}. {q.q}</p>
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  let btnClass = "w-full text-left p-3 rounded-lg border transition-all ";
                  
                  if (quizSubmitted) {
                    if (optIdx === q.answer) {
                      btnClass += "bg-[var(--primary)] bg-opacity-20 border-[var(--primary)] text-[var(--primary)]";
                    } else if (quizAnswers[qIdx] === optIdx) {
                      btnClass += "bg-[var(--danger)] bg-opacity-20 border-[var(--danger)] text-[var(--danger)]";
                    } else {
                      btnClass += "border-[var(--border-color)] opacity-50";
                    }
                  } else {
                    if (quizAnswers[qIdx] === optIdx) {
                      btnClass += "bg-[var(--border-color)] border-[var(--primary)]";
                    } else {
                      btnClass += "border-[var(--border-color)] hover:border-[var(--text-muted)]";
                    }
                  }

                  return (
                    <button 
                      key={optIdx}
                      disabled={quizSubmitted}
                      onClick={() => setQuizAnswers(prev => ({...prev, [qIdx]: optIdx}))}
                      className={btnClass}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {!quizSubmitted ? (
          <button 
            onClick={handleQuizSubmit}
            disabled={Object.keys(quizAnswers).length < 3}
            className="btn btn-primary w-full mt-6 disabled:opacity-50"
          >
            Submit Answers
          </button>
        ) : (
          <div className="mt-6 p-4 rounded-lg bg-[var(--bg-dark)] border border-[var(--primary)] text-center">
            <p className="font-bold text-[var(--primary)] mb-1">
              Score: {quizScore} / 3
            </p>
            <p className="text-sm text-[var(--text-muted)]">
              {quizScore === 3 ? "Solid work." : quizScore === 2 ? "That's how you learn." : "Keep studying, you'll get it!"}
            </p>
          </div>
        )}
      </div>

      {/* SECTION D: Challenge */}
      <div className={`card transition-all ${quizSubmitted ? 'border-[var(--primary)] opacity-100' : 'opacity-50 pointer-events-none'}`}>
        <h2 className="text-xl font-bold mb-4 text-[var(--primary)]">Today's Challenge</h2>
        <p className="mb-4">Review the concepts and run the commands/code provided above. Once you're comfortable, mark the day complete.</p>
        
        <div className="space-y-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-1 text-[var(--text-muted)]">What did you learn today?</label>
            <textarea 
              value={notes.learned}
              onChange={(e) => setNotes({...notes, learned: e.target.value})}
              className="w-full bg-[var(--bg-dark)] border border-[var(--border-color)] rounded-lg p-3 text-sm focus:outline-none focus:border-[var(--primary)]"
              rows={3}
              placeholder="e.g. How to use chmod..."
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1 text-[var(--text-muted)]">Any blockers?</label>
            <input 
              type="text"
              value={notes.blockers}
              onChange={(e) => setNotes({...notes, blockers: e.target.value})}
              className="w-full bg-[var(--bg-dark)] border border-[var(--border-color)] rounded-lg p-3 text-sm focus:outline-none focus:border-[var(--primary)]"
              placeholder="None"
            />
          </div>
        </div>

        {isCompleted || challengeDone ? (
          <div className="flex items-center justify-center gap-2 text-[var(--primary)] font-bold p-4 bg-[var(--primary)] bg-opacity-10 rounded-lg">
            <IconCheck size={24} />
            Day Completed
          </div>
        ) : (
          <button 
            onClick={handleComplete}
            className="btn btn-primary w-full flex justify-center items-center gap-2 pulsing"
          >
            Mark Day Complete
            <IconArrowRight size={20} />
          </button>
        )}
      </div>
    </div>
  );
}
