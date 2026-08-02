import React, { useState } from 'react';
import { Cpu, Award, AlertTriangle, ShieldCheck, ChevronDown, ChevronUp, MessageSquare, CheckCircle2 } from 'lucide-react';
import { HackathonProject } from '../../types';

interface JudgeTabProps {
  project: HackathonProject;
}

export const JudgeTab: React.FC<JudgeTabProps> = ({ project }) => {
  const judge = project.judgeData;
  const [expandedQA, setExpandedQA] = useState<number | null>(0);

  if (!judge) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No judge evaluation generated yet. Run the Judge Simulator Agent.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Overall Score & Winning Probability Hero Card */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
        <div className="space-y-2 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
            <Cpu className="w-4 h-4" />
            <span>Judge Simulator Evaluation Engine</span>
          </div>
          <h2 className="text-xl font-bold text-neutral-900 tracking-tight">Hackathon Win Probability Assessment</h2>
          <p className="text-xs text-neutral-600 max-w-xl">
            Simulates a panel of senior VC investors and principal technical judges to evaluate submission rubrics and anticipate Q&A counter-questions.
          </p>
        </div>

        {/* Score Gauges */}
        <div className="flex items-center space-x-6 shrink-0 bg-neutral-50 p-4 rounded-xl border border-neutral-200/80 shadow-2xs">
          <div className="text-center space-y-1">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block font-medium">Overall Score</span>
            <div className="text-3xl font-extrabold text-neutral-900 font-mono">
              {judge.overallScore} <span className="text-sm font-normal text-neutral-400">/10</span>
            </div>
          </div>

          <div className="h-8 w-px bg-neutral-200" />

          <div className="text-center space-y-1">
            <span className="text-[10px] font-mono text-neutral-500 uppercase block font-medium">Win Probability</span>
            <div className="text-3xl font-extrabold text-emerald-600 font-mono flex items-center justify-center gap-1">
              {judge.winningProbabilityPercentage}%
            </div>
          </div>
        </div>
      </div>

      {/* 6-Axis Criteria Breakdown Grid */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <h3 className="text-sm font-semibold text-neutral-900 border-b border-neutral-100 pb-3">6-Axis Rubric Score Matrix</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {judge.scoringBreakdown.map((item, idx) => (
            <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-900">{item.category}</span>
                <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200/80">
                  {item.score} / 10
                </span>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-neutral-200/80 h-1.5 rounded-full overflow-hidden">
                <div
                  className="bg-indigo-600 h-full rounded-full"
                  style={{ width: `${item.score * 10}%` }}
                />
              </div>

              <p className="text-xs text-neutral-600 leading-relaxed">{item.feedback}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Tough Judge Questions & Strategic Defense Answers Simulator */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div className="flex items-center space-x-2">
            <MessageSquare className="w-4 h-4 text-neutral-500" />
            <h3 className="text-sm font-semibold text-neutral-900">Tough Judge Q&A Defense Simulator</h3>
          </div>
          <span className="text-xs font-mono text-neutral-400">{judge.judgeQuestions.length} Questions Prepared</span>
        </div>

        <div className="space-y-3">
          {judge.judgeQuestions.map((qa, idx) => {
            const isExpanded = expandedQA === idx;
            return (
              <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg overflow-hidden transition-all">
                <button
                  onClick={() => setExpandedQA(isExpanded ? null : idx)}
                  className="w-full p-4 text-left flex items-start justify-between hover:bg-neutral-100/60 transition-colors"
                >
                  <div className="space-y-1 pr-4">
                    <span className="text-[10px] font-mono text-indigo-600 uppercase tracking-wider block font-medium">
                      Category: {qa.category}
                    </span>
                    <h4 className="text-xs font-semibold text-neutral-900">{qa.question}</h4>
                  </div>
                  <div className="p-1 text-neutral-400">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="p-4 border-t border-neutral-200/70 bg-white text-xs space-y-2">
                    <span className="font-mono text-[10px] text-emerald-700 uppercase font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Recommended Defense Answer:
                    </span>
                    <p className="text-neutral-700 leading-relaxed font-sans">{qa.recommendedAnswer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Risk Matrix & Critical Feedback Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Risk Mitigation Matrix */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-amber-700 flex items-center gap-1.5 font-medium">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" /> Technical Risk Matrix
          </h4>
          <div className="space-y-2 text-xs">
            {judge.riskMatrix.map((item, idx) => (
              <div key={idx} className="p-3 bg-neutral-50 rounded border border-neutral-200/60 space-y-1">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-neutral-900">{item.risk}</span>
                  <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded border uppercase font-medium ${
                    item.severity === 'High' ? 'bg-rose-50 text-rose-700 border-rose-200' :
                    item.severity === 'Medium' ? 'bg-amber-50 text-amber-700 border-amber-200' :
                    'bg-neutral-100 text-neutral-700 border-neutral-200'
                  }`}>
                    {item.severity} Risk
                  </span>
                </div>
                <p className="text-neutral-600 text-[11px]"><span className="text-neutral-800 font-medium">Mitigation:</span> {item.mitigation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Critical Feedback Points */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-600 flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Critical Judge Feedback
          </h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            {judge.criticalFeedback.map((fb, idx) => (
              <li key={idx} className="flex items-start space-x-2 bg-neutral-50 p-3 rounded border border-neutral-200/60 leading-relaxed">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                <span>{fb}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
