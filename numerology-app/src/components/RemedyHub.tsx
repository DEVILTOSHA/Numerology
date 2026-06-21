import type { Diagnosis } from '../types';
import { Gem, Palette, Music, Heart, Gift, Apple, Activity } from 'lucide-react';

interface Props {
  diagnoses: Diagnosis[];
}

const typeIcons: Record<string, typeof Gem> = {
  crystal: Gem, color: Palette, mantra: Music, habit: Heart,
  donation: Gift, diet: Apple, activity: Activity,
};

const typeColors: Record<string, string> = {
  crystal: 'bg-violet-500/20 text-violet-300 border-violet-500/30',
  color: 'bg-pink-500/20 text-pink-300 border-pink-500/30',
  mantra: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30',
  habit: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30',
  donation: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
  diet: 'bg-green-500/20 text-green-300 border-green-500/30',
  activity: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
};

export default function RemedyHub({ diagnoses }: Props) {
  const allRemedies = diagnoses.flatMap(d => d.remedies);
  const grouped: Record<string, typeof allRemedies> = {};
  for (const r of allRemedies) {
    if (!grouped[r.type]) grouped[r.type] = [];
    grouped[r.type].push(r);
  }

  const typeLabels: Record<string, string> = {
    crystal: 'Crystals & Gems', color: 'Colors to Wear', mantra: 'Mantras & Chants',
    habit: 'Daily Habits', donation: 'Donations & Charity', diet: 'Diet & Nutrition',
    activity: 'Activities & Practices',
  };

  const order = ['crystal', 'color', 'mantra', 'habit', 'activity', 'donation', 'diet'];

  if (allRemedies.length === 0) {
    return (
      <div className="bg-white/5 border border-purple-500/20 rounded-xl p-8 text-center">
        <div className="text-4xl mb-2">🧘</div>
        <h3 className="text-purple-200 font-semibold">No Remedies Needed</h3>
        <p className="text-purple-300/50 text-sm mt-1">Your chart shows harmony — maintain your practices.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <p className="text-purple-300/70 text-sm">
        These remedies are prescribed based on your missing numbers and plane weaknesses to restore balance and harmony in your life.
      </p>
      {order.filter(t => grouped[t]).map(type => {
        const Icon = typeIcons[type];
        const remedies = grouped[type];
        return (
          <div key={type}>
            <div className="flex items-center gap-2 mb-3">
              {Icon && <Icon className="w-4 h-4 text-purple-400" />}
              <h3 className="text-white text-sm font-semibold">{typeLabels[type]}</h3>
              <span className="text-xs text-purple-400/50">({remedies.length})</span>
            </div>
            <div className="grid gap-2">
              {remedies.map((r, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-3 rounded-xl p-3.5 border ${typeColors[r.type] || 'bg-white/5 border-purple-500/10'}`}
                >
                  <input
                    type="checkbox"
                    className="mt-0.5 rounded border-purple-400/50 bg-transparent accent-purple-500"
                  />
                  <div>
                    <div className="text-sm font-medium">{r.title}</div>
                    <div className="text-xs opacity-70 mt-0.5">{r.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
