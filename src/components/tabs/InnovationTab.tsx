import React from 'react';
import { Lightbulb, Zap, ShieldAlert, Sparkles, Layers } from 'lucide-react';
import { HackathonProject } from '../../types';

interface InnovationTabProps {
  project: HackathonProject;
}

export const InnovationTab: React.FC<InnovationTabProps> = ({ project }) => {
  const innovation = project.innovationData;

  if (!innovation) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No innovation data generated yet. Run the Innovation Agent.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Tagline & Core Positioning Card */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 text-xs font-mono text-amber-600 uppercase tracking-wider font-medium">
          <Lightbulb className="w-3.5 h-3.5" />
          <span>Product Innovation & Value Proposition</span>
        </div>

        <h2 className="text-2xl font-bold text-neutral-900 tracking-tight">{innovation.tagline}</h2>

        <div className="p-4 bg-neutral-50/80 border border-neutral-200/80 rounded-lg space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-medium">
            Core Value Proposition:
          </span>
          <p className="text-xs text-neutral-800 leading-relaxed font-sans">{innovation.valueProposition}</p>
        </div>
      </div>

      {/* Unfair Advantage & Secret Sauce */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-3 shadow-2xs">
          <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
            <Zap className="w-4 h-4" />
            <span>Unfair Defensible Advantage</span>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed bg-neutral-50/80 p-3.5 rounded-lg border border-neutral-200/60">
            {innovation.unfairAdvantage}
          </p>
        </div>

        <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-3 shadow-2xs">
          <div className="flex items-center space-x-2 text-xs font-mono text-amber-600 uppercase tracking-wider font-medium">
            <Sparkles className="w-4 h-4" />
            <span>Secret Sauce & Moat</span>
          </div>
          <p className="text-xs text-neutral-700 leading-relaxed bg-neutral-50/80 p-3.5 rounded-lg border border-neutral-200/60">
            {innovation.secretSauce}
          </p>
        </div>
      </div>

      {/* Key Features Breakdown Table/Grid */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="text-sm font-semibold text-neutral-900">Feature Matrix & Strategic Classification</h3>
          <span className="text-xs font-mono text-neutral-400">{innovation.keyFeatures.length} Key Features</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {innovation.keyFeatures.map((feat) => (
            <div key={feat.id} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-neutral-900">{feat.title}</h4>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase font-medium ${
                  feat.type === 'blue-ocean'
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    : feat.type === 'unfair-advantage'
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-neutral-100 text-neutral-700 border-neutral-200'
                }`}>
                  {feat.type}
                </span>
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed">{feat.description}</p>

              <div className="flex items-center space-x-4 pt-1 text-[10px] font-mono text-neutral-500 border-t border-neutral-200/60">
                <span>Impact: <strong className="text-neutral-800 capitalize font-medium">{feat.impact}</strong></span>
                <span>Feasibility: <strong className="text-neutral-800 capitalize font-medium">{feat.feasibility}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
