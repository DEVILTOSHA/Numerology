import type { PlaneAnalysis as PlaneAnalysisType } from '../types';

interface Props {
  planeAnalyses: PlaneAnalysisType[];
}

const statusColors: Record<string, { bg: string; text: string; border: string; label: string }> = {
  strong: { bg: 'bg-emerald-500/10', text: 'text-emerald-300', border: 'border-emerald-500/30', label: 'Strong ✓' },
  partial: { bg: 'bg-amber-500/10', text: 'text-amber-300', border: 'border-amber-500/30', label: 'Partial' },
  weak: { bg: 'bg-orange-500/10', text: 'text-orange-300', border: 'border-orange-500/30', label: 'Weak' },
  empty: { bg: 'bg-rose-500/10', text: 'text-rose-300', border: 'border-rose-500/30', label: 'Empty ✗' },
};

export default function PlaneAnalysisView({ planeAnalyses }: Props) {
  return (
    <div className="space-y-4">
      <p className="text-purple-300/70 text-sm mb-4">
        Plane analysis reveals the balance of energies across different dimensions of your life based on the Lo Shu Grid.
      </p>
      <div className="grid gap-3">
        {planeAnalyses.map(plane => {
          const sc = statusColors[plane.status];
          return (
            <div key={plane.name} className={`${sc.bg} border ${sc.border} rounded-xl p-4 transition-all hover:scale-[1.01]`}>
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-white font-semibold text-sm">{plane.name}</span>
                  <span className="text-xs text-purple-300/50">({plane.numbers.join('-')})</span>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${sc.bg} ${sc.text} border ${sc.border}`}>
                  {sc.label} <span className="opacity-60">({plane.presentCount}/3)</span>
                </span>
              </div>
              <p className="text-purple-300/60 text-xs mt-1">{plane.interpretation}</p>
              <div className="flex gap-1.5 mt-2">
                {plane.numbers.map(n => (
                  <span
                    key={n}
                    className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold ${
                      plane.presentCount === 3 ? 'bg-emerald-500/30 text-emerald-200' :
                      plane.presentCount === 2 ? 'bg-amber-500/30 text-amber-200' :
                      plane.presentCount === 1 ? 'bg-orange-500/30 text-orange-200' :
                      'bg-rose-500/20 text-rose-300/40'
                    }`}
                  >
                    {n}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
