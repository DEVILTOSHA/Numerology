import { useState, useCallback } from 'react';
import { Stars, Sparkles } from 'lucide-react';
import type { BirthData, NumerologyResult } from './types';
import { calculateNumerology } from './numerologyEngine';
import InputForm from './components/InputForm';
import Dashboard from './components/Dashboard';

export default function App() {
  const [result, setResult] = useState<NumerologyResult | null>(null);
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCalculate = useCallback((data: BirthData) => {
    setLoading(true);
    setTimeout(() => {
      const res = calculateNumerology(data);
      setResult(res);
      setName(data.name);
      setLoading(false);
    }, 800);
  }, []);

  const handleReset = useCallback(() => {
    setResult(null);
    setName('');
  }, []);

  const [particles] = useState(() => Array.from({ length: 30 }).map((_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: `${Math.random() * 5}s`,
    duration: `${3 + Math.random() * 4}s`,
    opacity: 0.2 + Math.random() * 0.5,
  })));

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated particle background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-indigo-950" />
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute w-1 h-1 bg-white rounded-full animate-twinkle"
            style={{
              left: p.left,
              top: p.top,
              animationDelay: p.delay,
              animationDuration: p.duration,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 py-8 md:py-16 min-h-screen">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Stars className="w-6 h-6 text-purple-400" />
            <h1 className="text-3xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 via-pink-300 to-indigo-300">
              Numerology Insights
            </h1>
            <Sparkles className="w-6 h-6 text-pink-400" />
          </div>
          <p className="text-purple-300/50 text-sm md:text-base max-w-md mx-auto">
            Discover your cosmic blueprint — powered by ancient Vedic numerology and the Lo Shu Grid
          </p>
        </div>

        {/* Main card */}
        <div className="w-full max-w-3xl">
          <div className="backdrop-blur-xl bg-white/[0.03] border border-purple-500/20 rounded-2xl shadow-2xl shadow-purple-900/20 p-6 md:p-8">
            {!result ? (
              <div className="space-y-6">
                <div className="text-center">
                  <h2 className="text-xl text-purple-200 font-semibold">Enter Your Details</h2>
                  <p className="text-purple-300/40 text-sm mt-1">Based on the teachings of Arviend Sud</p>
                </div>
                <InputForm onCalculate={handleCalculate} loading={loading} />
              </div>
            ) : (
              <Dashboard result={result} name={name} onReset={handleReset} />
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-purple-300/30 text-xs">
          Based on Vedic Numerology &amp; Lo Shu Grid · Arviend Sud methodology
        </div>
      </div>
    </div>
  );
}
