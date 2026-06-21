import { useState } from 'react';
import { User, Venus, Mars, ArrowRight } from 'lucide-react';
import type { BirthData } from '../types';

interface Props {
  onCalculate: (data: BirthData) => void;
  loading: boolean;
}

export default function InputForm({ onCalculate, loading }: Props) {
  const [day, setDay] = useState('');
  const [month, setMonth] = useState('');
  const [year, setYear] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const d = parseInt(day);
    const m = parseInt(month);
    const y = parseInt(year);
    if (!name.trim()) { setError('Please enter your name'); return; }
    if (isNaN(d) || d < 1 || d > 31) { setError('Enter a valid day (1-31)'); return; }
    if (isNaN(m) || m < 1 || m > 12) { setError('Enter a valid month (1-12)'); return; }
    if (isNaN(y) || y < 1900 || y > 2100) { setError('Enter a valid year (1900-2100)'); return; }
    onCalculate({ day: d, month: m, year: y, name: name.trim(), gender });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto space-y-5">
      {error && (
        <div className="bg-red-500/20 border border-red-500/40 rounded-xl px-4 py-3 text-red-200 text-sm text-center">
          {error}
        </div>
      )}
      <div className="relative">
        <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-purple-400" />
        <input
          type="text"
          placeholder="Your Full Name"
          value={name}
          onChange={e => setName(e.target.value)}
          className="w-full bg-white/5 border border-purple-500/30 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-purple-300/40 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all"
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        <div className="relative">
          <input
            type="number"
            placeholder="DD"
            min={1}
            max={31}
            value={day}
            onChange={e => setDay(e.target.value)}
            className="w-full bg-white/5 border border-purple-500/30 rounded-xl px-4 py-3.5 text-white placeholder-purple-300/40 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all text-center"
          />
        </div>
        <div className="relative">
          <input
            type="number"
            placeholder="MM"
            min={1}
            max={12}
            value={month}
            onChange={e => setMonth(e.target.value)}
            className="w-full bg-white/5 border border-purple-500/30 rounded-xl px-4 py-3.5 text-white placeholder-purple-300/40 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all text-center"
          />
        </div>
        <div className="relative">
          <input
            type="number"
            placeholder="YYYY"
            min={1900}
            max={2100}
            value={year}
            onChange={e => setYear(e.target.value)}
            className="w-full bg-white/5 border border-purple-500/30 rounded-xl px-4 py-3.5 text-white placeholder-purple-300/40 focus:outline-none focus:border-purple-400 focus:ring-2 focus:ring-purple-500/30 transition-all text-center"
          />
        </div>
      </div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setGender('male')}
          className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3.5 border transition-all ${
            gender === 'male'
              ? 'bg-blue-500/20 border-blue-400 text-blue-200'
              : 'bg-white/5 border-purple-500/30 text-purple-300/60 hover:border-purple-400/50'
          }`}
        >
          <Mars className="w-5 h-5" /> Male
        </button>
        <button
          type="button"
          onClick={() => setGender('female')}
          className={`flex-1 flex items-center justify-center gap-2 rounded-xl py-3.5 border transition-all ${
            gender === 'female'
              ? 'bg-pink-500/20 border-pink-400 text-pink-200'
              : 'bg-white/5 border-purple-500/30 text-purple-300/60 hover:border-purple-400/50'
          }`}
        >
          <Venus className="w-5 h-5" /> Female
        </button>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 disabled:opacity-50 text-white rounded-xl py-3.5 font-semibold transition-all shadow-lg shadow-purple-900/30"
      >
        {loading ? 'Calculating...' : 'Reveal Your Numerology'} <ArrowRight className="w-5 h-5" />
      </button>
    </form>
  );
}
