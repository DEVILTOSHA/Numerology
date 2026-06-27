import { useState, useMemo } from 'react';
import { Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { calcChaldeanName } from '../numerologyEngine';

interface Props {
  initialName: string;
  driverNumber: number;
  conductorNumber: number;
}

export default function NameOptimizer({ initialName, driverNumber, conductorNumber }: Props) {
  const [name, setName] = useState(initialName);

  const analysis = useMemo(() => {
    return calcChaldeanName(name);
  }, [name]);

  const isAligned = analysis.number === driverNumber || analysis.number === conductorNumber;

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-indigo-400" />
          <h4 className="text-indigo-300 text-sm font-semibold">Name Correction Optimizer</h4>
        </div>
        <p className="text-purple-300/60 text-xs">
          Try tweaking your name spelling (e.g., adding a letter) to align your Name Number with your Driver ({driverNumber}) or Conductor ({conductorNumber}) numbers.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-purple-300/50 text-[10px] uppercase tracking-wider mb-1.5 block ml-1">
            Experiment with Spelling
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full bg-white/5 border border-purple-500/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            placeholder="Enter name variation..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4 text-center">
            <div className="text-purple-300/50 text-[10px] uppercase mb-1">Current Total</div>
            <div className="text-2xl font-bold text-white">{analysis.total}</div>
          </div>
          <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4 text-center">
            <div className="text-purple-300/50 text-[10px] uppercase mb-1">Reduced Number</div>
            <div className={`text-2xl font-bold ${isAligned ? 'text-emerald-400' : 'text-white'}`}>
              {analysis.number}
            </div>
          </div>
          <div className={`border rounded-xl p-4 flex flex-col items-center justify-center transition-colors ${
            isAligned ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-white/5 border-purple-500/20'
          }`}>
            {isAligned ? (
              <>
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mb-1" />
                <span className="text-emerald-400 text-xs font-medium">Perfectly Aligned!</span>
              </>
            ) : (
              <>
                <AlertCircle className="w-5 h-5 text-amber-400 mb-1" />
                <span className="text-amber-400 text-xs font-medium">Not Aligned</span>
              </>
            )}
          </div>
        </div>

        <div className="bg-white/5 border border-purple-500/20 rounded-xl p-4">
          <h4 className="text-white text-sm font-semibold mb-3">Real-time Breakdown</h4>
          <div className="flex flex-wrap gap-2">
            {analysis.letters.map((lv, i) => (
              <div key={i} className="w-8 h-10 rounded-lg bg-purple-500/10 border border-purple-500/20 flex flex-col items-center justify-center">
                <span className="text-white text-xs font-bold">{lv.letter}</span>
                <span className="text-purple-400 text-[9px]">{lv.value}</span>
              </div>
            ))}
            {analysis.letters.length === 0 && (
              <div className="text-purple-300/30 text-xs italic">Enter a name to see breakdown...</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
