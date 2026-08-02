import React from 'react';
import { Target, Clock, ShieldCheck, CheckCircle2, Users, AlertTriangle } from 'lucide-react';
import { HackathonProject } from '../../types';

interface OverviewTabProps {
  project: HackathonProject;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({ project }) => {
  const summary = project.problemSummary;

  if (!summary) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No problem summary generated yet. Run the Planner Agent to generate deconstruction brief.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Title & Core Problem Card */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
          <Target className="w-3.5 h-3.5" />
          <span>Challenge Deconstruction Brief</span>
        </div>

        <h2 className="text-xl font-bold text-neutral-900 tracking-tight">{summary.title}</h2>

        <div className="p-4 bg-neutral-50/80 border border-neutral-200/80 rounded-lg space-y-1.5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-500 font-medium">
            Core Problem Statement:
          </span>
          <p className="text-xs text-neutral-800 leading-relaxed font-sans">{summary.coreProblem}</p>
        </div>

        {/* Target Audience & Key Constraints */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="space-y-2">
            <span className="text-xs font-mono text-neutral-700 uppercase tracking-wider flex items-center gap-1.5 font-medium">
              <Users className="w-3.5 h-3.5 text-neutral-500" /> Target Audience
            </span>
            <ul className="space-y-1.5 text-xs text-neutral-700">
              {summary.targetAudience.map((aud, i) => (
                <li key={i} className="flex items-center space-x-2 bg-neutral-50 p-2 rounded border border-neutral-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 shrink-0" />
                  <span>{aud}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono text-neutral-700 uppercase tracking-wider flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-neutral-500" /> Key Constraints
            </span>
            <ul className="space-y-1.5 text-xs text-neutral-700">
              {summary.keyConstraints.map((c, i) => (
                <li key={i} className="flex items-center space-x-2 bg-neutral-50 p-2 rounded border border-neutral-200/60">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Evaluation Criteria Breakdown Grid */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="text-sm font-semibold text-neutral-900">Evaluation Rubric & Weightings</h3>
          <span className="text-xs font-mono text-neutral-400">Total Criteria Weight: 100%</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {summary.evaluationCriteria.map((item, idx) => (
            <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-neutral-900">{item.criterion}</span>
                <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/80">
                  {item.weight}%
                </span>
              </div>
              <p className="text-xs text-neutral-600">{item.description}</p>

              {/* Progress Weight Bar */}
              <div className="w-full bg-neutral-200/70 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${item.weight}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Execution Milestones Timeline */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-neutral-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Milestone Execution Roadmap</h3>
        </div>

        <div className="space-y-3">
          {summary.milestones.map((m, idx) => (
            <div key={idx} className="flex items-start space-x-3 p-3 bg-neutral-50/60 rounded-lg border border-neutral-200/70">
              <div className="w-6 h-6 rounded-full bg-neutral-900 text-white flex items-center justify-center text-xs font-mono font-bold shrink-0 mt-0.5 shadow-2xs">
                {idx + 1}
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-900">{m.phase}</span>
                  <span className="text-[10px] font-mono text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                    {m.timeframe}
                  </span>
                </div>
                <p className="text-xs text-neutral-600">
                  <span className="text-neutral-800 font-medium">Deliverable:</span> {m.deliverable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
