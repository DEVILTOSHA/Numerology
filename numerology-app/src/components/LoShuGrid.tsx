import { getNumberMeaning } from '../numerologyEngine';

interface Props {
  loShuGrid: Record<number, { count: number; present: boolean }>;
  presentNumbers: number[];
  missingNumbers: number[];
  driverNumber: number;
  conductorNumber: number;
}

export default function LoShuGrid({ loShuGrid, presentNumbers, missingNumbers, driverNumber, conductorNumber }: Props) {
  const cells = [4, 9, 2, 3, 5, 7, 8, 1, 6];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-4 justify-center mb-2">
        <div className="px-4 py-2 bg-purple-500/20 rounded-lg border border-purple-500/30">
          <span className="text-purple-300 text-xs">Driver</span>
          <div className="text-2xl font-bold text-white">{driverNumber}</div>
        </div>
        <div className="px-4 py-2 bg-indigo-500/20 rounded-lg border border-indigo-500/30">
          <span className="text-indigo-300 text-xs">Conductor</span>
          <div className="text-2xl font-bold text-white">{conductorNumber}</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto">
        {cells.map(num => {
          const data = loShuGrid[num];
          const meaning = getNumberMeaning(num);
          return (
            <div
              key={num}
              className={`aspect-square rounded-xl flex flex-col items-center justify-center border-2 transition-all ${
                data.present
                  ? 'bg-gradient-to-br from-purple-600/40 to-indigo-600/40 border-purple-400/60 shadow-lg shadow-purple-900/30'
                  : 'bg-white/5 border-purple-500/10 opacity-40'
              }`}
              title={`${num} - ${meaning.title}${data.present ? ` (x${data.count})` : ' (missing)'}`}
            >
              <span className={`text-3xl font-bold ${data.present ? 'text-white' : 'text-purple-300/30'}`}>
                {num}
              </span>
              {data.present && (
                <span className="text-xs text-purple-300 mt-0.5">
                  {data.count > 1 ? `×${data.count}` : ''}
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4">
          <h4 className="text-emerald-300 font-semibold mb-2">Present Numbers</h4>
          <div className="flex flex-wrap gap-2">
            {presentNumbers.length > 0 ? presentNumbers.sort().map(n => (
              <span key={n} className="px-3 py-1 bg-emerald-500/20 rounded-full text-emerald-200 text-xs font-medium">{n}</span>
            )) : <span className="text-gray-500 text-xs">None</span>}
          </div>
        </div>
        <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4">
          <h4 className="text-rose-300 font-semibold mb-2">Missing Numbers</h4>
          <div className="flex flex-wrap gap-2">
            {missingNumbers.length > 0 ? missingNumbers.sort().map(n => (
              <span key={n} className="px-3 py-1 bg-rose-500/20 rounded-full text-rose-200 text-xs font-medium">{n}</span>
            )) : <span className="text-emerald-400 text-xs">None — all numbers present!</span>}
          </div>
        </div>
      </div>

      {missingNumbers.length > 0 && (
        <div className="space-y-3">
          <h4 className="text-purple-200 font-semibold text-sm">Missing Number Meanings</h4>
          {missingNumbers.sort().map(n => {
            const meaning = getNumberMeaning(n);
            return (
              <div key={n} className="bg-white/5 rounded-xl p-4 border border-purple-500/10">
                <div className="flex items-center gap-3 mb-1">
                  <span className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-300 font-bold text-sm">{n}</span>
                  <div>
                    <div className="text-white font-medium text-sm">{meaning.title}</div>
                    <div className="text-rose-300/70 text-xs">Missing</div>
                  </div>
                </div>
                <div className="text-purple-300/70 text-xs mt-2">
                  <span className="text-emerald-300">Needed: </span>{meaning.positive}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
