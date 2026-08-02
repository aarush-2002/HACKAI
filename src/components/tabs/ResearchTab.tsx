import React from 'react';
import { Search, BookOpen, AlertCircle, ExternalLink, Check, X } from 'lucide-react';
import { HackathonProject } from '../../types';

interface ResearchTabProps {
  project: HackathonProject;
}

export const ResearchTab: React.FC<ResearchTabProps> = ({ project }) => {
  const research = project.researchData;

  if (!research) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No research data generated yet. Run the Research & Competitor Agent.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Market Context Banner */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-3 shadow-2xs">
        <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
          <Search className="w-3.5 h-3.5" />
          <span>Market Intelligence & Ecosystem Analysis</span>
        </div>
        <p className="text-xs text-neutral-700 leading-relaxed font-sans">{research.marketContext}</p>
      </div>

      {/* Competitor Matrix Grid */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <h3 className="text-sm font-semibold text-neutral-900">Competitor Landscape & Market Gap Matrix</h3>
          <span className="text-xs font-mono text-neutral-400">{research.competitors.length} Competitors Analyzed</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {research.competitors.map((comp, idx) => (
            <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-neutral-200/60 pb-2">
                <h4 className="text-xs font-bold text-neutral-900">{comp.name}</h4>
                <span className="text-[10px] font-mono text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                  Gap Identified
                </span>
              </div>
              <p className="text-xs text-neutral-600">{comp.description}</p>

              <div className="space-y-2 pt-1 text-xs">
                <div>
                  <span className="text-[10px] font-mono text-emerald-700 uppercase block font-medium">Strengths:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {comp.strengths.map((s, i) => (
                      <span key={i} className="text-[11px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-600" /> {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-mono text-rose-700 uppercase block font-medium">Weaknesses & Flaws:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {comp.weaknesses.map((w, i) => (
                      <span key={i} className="text-[11px] bg-rose-50 text-rose-700 border border-rose-200 px-2 py-0.5 rounded flex items-center gap-1">
                        <X className="w-3 h-3 text-rose-600" /> {w}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-2 bg-white rounded border border-neutral-200/80 text-[11px] text-neutral-800 mt-2 shadow-2xs">
                  <span className="font-mono text-[10px] text-indigo-600 block uppercase font-medium">Unserved Market Gap:</span>
                  {comp.marketGap}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academic Papers & Research Literature */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
          <BookOpen className="w-4 h-4 text-neutral-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Academic Literature & Paper Citations</h3>
        </div>

        <div className="space-y-3">
          {research.academicPapers.map((paper, idx) => (
            <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-2">
              <div className="flex items-start justify-between">
                <div>
                  <h4 className="text-xs font-bold text-neutral-900">{paper.title}</h4>
                  <p className="text-[11px] font-mono text-neutral-500 mt-0.5">
                    {paper.authors} ({paper.year})
                  </p>
                </div>
                {paper.url && (
                  <a
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 text-neutral-500 hover:text-neutral-900 bg-white hover:bg-neutral-100 rounded border border-neutral-200 transition-colors shadow-2xs"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
              <p className="text-xs text-neutral-700"><span className="text-neutral-500 font-medium">Relevance:</span> {paper.relevance}</p>
              <div className="p-2 bg-indigo-50/50 rounded text-xs text-indigo-900 border border-indigo-200/60">
                <span className="font-mono text-[10px] text-indigo-600 uppercase block font-medium">Key Scientific Insight:</span>
                "{paper.keyInsight}"
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User Pain Points & Unaddressed Market Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-rose-600 font-medium">User Pain Points</h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            {research.userPainPoints.map((pt, i) => (
              <li key={i} className="flex items-start space-x-2 bg-neutral-50 p-2.5 rounded border border-neutral-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-indigo-600 font-medium">Market Opportunities</h4>
          <ul className="space-y-2 text-xs text-neutral-700">
            {research.marketGaps.map((gap, i) => (
              <li key={i} className="flex items-start space-x-2 bg-neutral-50 p-2.5 rounded border border-neutral-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                <span>{gap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
