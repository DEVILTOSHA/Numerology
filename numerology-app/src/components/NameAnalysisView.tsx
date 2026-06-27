import { Heart, HeartOff, Minus } from 'lucide-react';
import NameOptimizer from './NameOptimizer';
import type { NameAnalysis as NameAnalysisType } from '../types';

interface Props {
  nameAnalysis: NameAnalysisType;
  initialName: string;
  driverNumber: number;
  conductorNumber: number;
}

function getCompIcon(status: string) {
  if (status === 'friendly') return Heart;
  if (status === 'challenging') return HeartOff;
  return Minus;
}

function getCompColor(status: string) {
  if (status === 'friendly') return 'text-emerald-400';
  if (status === 'challenging') return 'text-rose-400';
  return 'text-amber-400';
}

export default function NameAnalysisView({ nameAnalysis, initialName, driverNumber, conductorNumber }: Props) {
  const { nameNumber, letterValues, chaldeanSum, compatibility, suggestedNumbers } = nameAnalysis;

  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <div className="text-center">
          <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
            {nameNumber}
          </div>
          <div className="text-purple-300/60 text-sm mt-1">Your Name Number (Chaldean)</div>
        </div>

        <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4">
          <h4 className="text-white text-sm font-semibold mb-3">Letter-by-Letter Breakdown</h4>
          <div className="flex flex-wrap gap-2">
            {letterValues.map((lv, i) => (
              <div key={i} className="w-10 h-12 rounded-lg bg-purple-500/10 border border-purple-500/20 flex flex-col items-center justify-center">
                <span className="text-white text-sm font-bold">{lv.letter}</span>
                <span className="text-purple-400 text-[10px]">{lv.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 text-xs text-purple-300/50">
            Total Chaldean Value: <span className="text-white font-medium">{chaldeanSum}</span>
            {chaldeanSum !== nameNumber && (
              <span> → Reduced to: <span className="text-purple-300 font-medium">{nameNumber}</span></span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { label: 'with Driver Number', comp: compatibility.withDriver },
            { label: 'with Conductor Number', comp: compatibility.withConductor },
          ].map((item, i) => {
            const CompIcon = getCompIcon(item.comp.status);
            return (
              <div key={i} className={`bg-white/5 border rounded-xl p-4 ${
                item.comp.status === 'friendly' ? 'border-emerald-500/30' :
                item.comp.status === 'challenging' ? 'border-rose-500/30' :
                'border-amber-500/30'
              }`}>
                <div className="flex items-center gap-2 mb-1">
                  <CompIcon className={`w-4 h-4 ${getCompColor(item.comp.status)}`} />
                  <span className="text-white text-sm font-medium capitalize">{item.comp.status}</span>
                </div>
                <p className="text-purple-300/50 text-xs">{item.label}</p>
                <p className="text-purple-300/70 text-[11px] mt-1">{item.comp.description}</p>
              </div>
            );
          })}
        </div>

        {suggestedNumbers && (
          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4">
            <h4 className="text-indigo-300 text-sm font-semibold mb-1">Name Alignment Tips</h4>
            <p className="text-purple-300/60 text-xs">{suggestedNumbers}</p>
          </div>
        )}
      </div>

      <div className="pt-6 border-t border-purple-500/20">
        <NameOptimizer 
          initialName={initialName} 
          driverNumber={driverNumber} 
          conductorNumber={conductorNumber} 
        />
      </div>
    </div>
  );
}
