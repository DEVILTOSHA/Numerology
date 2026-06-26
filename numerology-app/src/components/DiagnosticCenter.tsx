import type { Diagnosis } from '../types';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

interface Props {
  diagnoses: Diagnosis[];
}

const severityConfig = {
  high: { icon: AlertTriangle, color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/30' },
  medium: { icon: AlertCircle, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  low: { icon: Info, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
};

export default function DiagnosticCenter({ diagnoses }: Props) {
  if (diagnoses.length === 0) {
    return (
      <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-8 text-center">
        <div className="text-4xl mb-2">✨</div>
        <h3 className="text-emerald-300 font-semibold">Excellent Balance!</h3>
        <p className="text-purple-300/60 text-sm mt-1">No significant issues detected in your numerology chart.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-purple-300/70 text-sm mb-4">
        Based on your chart analysis, here are the areas that need attention and healing.
      </p>
      {diagnoses.map((d, i) => {
        const sev = severityConfig[d.severity];
        const SevIcon = sev.icon;
        return (
          <div key={i} className={`${sev.bg} border ${sev.border} rounded-xl p-5 transition-all`}>
            <div className="flex items-start gap-3">
              <SevIcon className={`w-5 h-5 ${sev.color} mt-0.5 shrink-0`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className="text-white font-semibold text-sm">{d.area}</h4>
                  <span className={`text-[10px] uppercase tracking-wider ${sev.color} font-medium`}>{d.severity}</span>
                </div>
                <p className="text-purple-200 font-medium text-sm mt-1">{d.issue}</p>
                <p className="text-purple-300/50 text-xs mt-1">{d.cause}</p>
                {d.remedies.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-white/5">
                    <p className="text-xs text-purple-300/60 font-medium mb-2">Suggested Remedies:</p>
                    <div className="space-y-1.5">
                      {d.remedies.map((r, ri) => (
                        <div key={ri} className="flex items-start gap-2 text-xs text-purple-300/70">
                          <span className="text-purple-400 mt-0.5">•</span>
                          <div>
                            <span className="text-purple-200 font-medium">{r.title}:</span>{' '}
                            <span>{r.description}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
