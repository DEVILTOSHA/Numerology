import { useState } from 'react';
import { LayoutDashboard, Grid3X3, Layers, Stethoscope, Sparkles, Type } from 'lucide-react';
import type { NumerologyResult, TabId } from '../types';
import LoShuGrid from './LoShuGrid';
import PlaneAnalysisView from './PlaneAnalysisView';
import DiagnosticCenter from './DiagnosticCenter';
import RemedyHub from './RemedyHub';
import NameAnalysisView from './NameAnalysisView';

interface Props {
  result: NumerologyResult;
  name: string;
  onReset: () => void;
}

const tabs: { id: TabId; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'dashboard', label: 'Numbers', icon: LayoutDashboard },
  { id: 'grid', label: 'Lo Shu Grid', icon: Grid3X3 },
  { id: 'planes', label: 'Planes', icon: Layers },
  { id: 'diagnosis', label: 'Diagnosis', icon: Stethoscope },
  { id: 'remedies', label: 'Remedies', icon: Sparkles },
  { id: 'name', label: 'Name', icon: Type },
];

export default function Dashboard({ result, name, onReset }: Props) {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');

  const renderTab = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
            <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 border border-purple-500/30 rounded-xl p-5 text-center">
              <div className="text-purple-300 text-xs uppercase tracking-wider mb-1">Driver Number</div>
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-indigo-300">
                {result.driverNumber}
              </div>
              <div className="text-purple-300/50 text-xs mt-1">Inner Self / Mulank</div>
            </div>
            <div className="bg-gradient-to-br from-indigo-600/20 to-violet-600/20 border border-indigo-500/30 rounded-xl p-5 text-center">
              <div className="text-indigo-300 text-xs uppercase tracking-wider mb-1">Conductor Number</div>
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-violet-300">
                {result.conductorNumber}
              </div>
              <div className="text-indigo-300/50 text-xs mt-1">Life Path / Bhagyank</div>
            </div>
            <div className="bg-gradient-to-br from-violet-600/20 to-pink-600/20 border border-violet-500/30 rounded-xl p-5 text-center">
              <div className="text-violet-300 text-xs uppercase tracking-wider mb-1">Kua Number</div>
              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-violet-300 to-pink-300">
                {result.kuaNumber}
              </div>
              <div className="text-violet-300/50 text-xs mt-1">Feng Shui Energy</div>
            </div>
          </div>
        );
      case 'grid':
        return (
          <LoShuGrid
            loShuGrid={result.loShuGrid}
            presentNumbers={result.presentNumbers}
            missingNumbers={result.missingNumbers}
            driverNumber={result.driverNumber}
            conductorNumber={result.conductorNumber}
          />
        );
      case 'planes':
        return <PlaneAnalysisView planeAnalyses={result.planeAnalyses} />;
      case 'diagnosis':
        return <DiagnosticCenter diagnoses={result.diagnoses} />;
      case 'remedies':
        return <RemedyHub diagnoses={result.diagnoses} />;
        case 'name':
          return (
            <NameAnalysisView 
              nameAnalysis={result.nameAnalysis} 
              initialName={name} 
              driverNumber={result.driverNumber} 
              conductorNumber={result.conductorNumber} 
            />
          );
    }
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 animate-fadeIn">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-pink-300">
          {name}'s Cosmic Blueprint
        </h2>
        <button
          onClick={onReset}
          className="text-xs text-purple-400/60 hover:text-purple-300 transition-colors"
        >
          New Reading
        </button>
      </div>

      <div className="flex gap-1 overflow-x-auto pb-2">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-purple-600/30 text-purple-200 border border-purple-500/40'
                  : 'text-purple-300/50 hover:text-purple-300/80 hover:bg-white/5 border border-transparent'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {tab.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-[300px]">
        {renderTab()}
      </div>
    </div>
  );
}
