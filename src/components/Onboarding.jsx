import React, { useState } from 'react';

export default function Onboarding({ setOnboarding }) {
  const [name, setName] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      setOnboarding(name.trim());
    }
  };

  return (
    <div className="min-h-screen bg-[#0f1117] text-[#e2e8f0] flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-[#1a1d27] border border-[#2d3748] rounded-xl p-8 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-xl bg-[#1D9E75] text-black flex items-center justify-center text-2xl font-bold font-mono shadow-[0_0_20px_rgba(29,158,117,0.4)]">
            &gt;_
          </div>
        </div>
        
        <h1 className="text-3xl font-bold text-center mb-2 font-mono">DevPath</h1>
        <p className="text-center text-[#94a3b8] mb-8">30 days. 6 phases. Ship it.</p>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-medium mb-2 text-[#94a3b8]">Engineer Name</label>
            <input 
              type="text" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#0f1117] border border-[#2d3748] rounded-lg px-4 py-3 focus:outline-none focus:border-[#1D9E75] transition-colors text-[#e2e8f0]"
              placeholder="e.g. Alex"
              autoFocus
              required
            />
          </div>
          <button 
            type="submit"
            className="w-full bg-[#1D9E75] hover:bg-[#157959] text-white font-bold py-3 rounded-lg transition-colors mt-2"
          >
            Start Your Journey
          </button>
        </form>
      </div>
    </div>
  );
}
