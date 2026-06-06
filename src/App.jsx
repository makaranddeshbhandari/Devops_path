import React, { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import Navigation from './components/Navigation';
import Dashboard from './components/Dashboard';
import Lesson from './components/Lesson';
import Progress from './components/Progress';
import Journal from './components/Journal';
import Onboarding from './components/Onboarding';

function App() {
  const { state, updateState, currentDay, completeDay, setOnboarding, saveQuizScore, saveNotes, awardBadge } = useGameState();
  const [currentView, setCurrentView] = useState('home');

  if (!state.userName) {
    return <Onboarding setOnboarding={setOnboarding} />;
  }

  const renderView = () => {
    switch (currentView) {
      case 'home':
        return <Dashboard state={state} currentDay={currentDay} setCurrentView={setCurrentView} />;
      case 'lesson':
        return <Lesson state={state} currentDay={currentDay} completeDay={completeDay} saveQuizScore={saveQuizScore} saveNotes={saveNotes} setCurrentView={setCurrentView} />;
      case 'progress':
        return <Progress state={state} />;
      case 'journal':
        return <Journal state={state} />;
      default:
        return <Dashboard state={state} currentDay={currentDay} setCurrentView={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-dark)] text-[var(--text-main)] pb-20 md:pb-0 md:pl-64 flex flex-col transition-colors duration-300">
      <Navigation currentView={currentView} setCurrentView={setCurrentView} theme={state.theme} updateState={updateState} />
      <main className="flex-1 p-4 md:p-8 max-w-5xl mx-auto w-full">
        {renderView()}
      </main>
    </div>
  );
}

export default App;
