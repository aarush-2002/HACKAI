import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  Upload, 
  Play, 
  CheckCircle2, 
  Layers, 
  FileCode2, 
  Cpu, 
  Search, 
  Lightbulb, 
  Target, 
  Tv, 
  Download,
  ShieldCheck,
  Zap,
  Terminal
} from 'lucide-react';
import { HackathonProject } from '../types';

interface LandingHeroProps {
  onOpenNewProjectModal: () => void;
  onSelectSample: (sampleId: string) => void;
  samples: HackathonProject[];
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onOpenNewProjectModal,
  onSelectSample,
  samples
}) => {
  return (
    <div className="min-h-[calc(100vh-3.25rem)] bg-[#FAFAFA] text-neutral-900 flex flex-col justify-between p-6 md:p-12">
      {/* Hero Body Container */}
      <div className="max-w-5xl mx-auto w-full pt-6 pb-12 space-y-10">
        {/* Top Tagline Pill */}
        <div className="flex items-center space-x-2 w-fit bg-white border border-neutral-200/90 text-neutral-700 text-xs px-3 py-1.5 rounded-full shadow-2xs font-mono">
          <span className="w-2 h-2 rounded-full bg-indigo-600 inline-block animate-pulse" />
          <span>HACKAI v1.0 — Autonomous Multi-Agent Operating System</span>
        </div>

        {/* Hero Headings */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-neutral-900 font-sans max-w-3xl leading-[1.12]">
            From Problem Statement to Winning Hackathon Submission
          </h1>
          <p className="text-base sm:text-lg text-neutral-600 font-normal max-w-2xl leading-relaxed">
            Upload your problem statement or rulebook. Our 7-agent DAG executes market research, system architecture, README blueprints, judge mode simulation, and pitch deck creation in seconds.
          </p>
        </div>

        {/* Primary CTAs */}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={onOpenNewProjectModal}
            className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-white bg-neutral-900 hover:bg-black px-5 py-2.5 rounded-md shadow-2xs border border-neutral-800 transition-all transform hover:-translate-y-0.5"
          >
            <Upload className="w-4 h-4 text-white" />
            <span>Upload Problem Statement</span>
            <ArrowRight className="w-4 h-4 text-white ml-1" />
          </button>

          <button
            onClick={() => onSelectSample('sample-google-ai-2026')}
            className="flex items-center space-x-2 text-xs sm:text-sm font-medium text-neutral-700 hover:text-neutral-900 bg-white hover:bg-neutral-50 px-5 py-2.5 rounded-md border border-neutral-200 shadow-2xs transition-all"
          >
            <Play className="w-4 h-4 text-neutral-500" />
            <span>View Demo (Google AI Hackathon 2026)</span>
          </button>
        </div>

        {/* 7-Agent Autonomous Pipeline Card Grid */}
        <div className="pt-6 space-y-4">
          <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-neutral-400 border-b border-neutral-200/80 pb-2">
            <span>7-Agent Execution DAG</span>
            <span>Sub-Minute SLA</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              {
                step: '01',
                title: 'Planner Agent',
                icon: Target,
                desc: 'Deconstructs challenge briefs, extracts hard constraints, and maps milestone deliverables.'
              },
              {
                step: '02',
                title: 'Research Agent',
                icon: Search,
                desc: 'Scours competitor landscapes, finds market gaps, and cites foundational research papers.'
              },
              {
                step: '03',
                title: 'Innovation Agent',
                icon: Lightbulb,
                desc: 'Brainstorms blue-ocean feature sets, value propositions, and defensible tech differentiators.'
              },
              {
                step: '04',
                title: 'Architecture Agent',
                icon: Layers,
                desc: 'Generates interactive node data flow graphs, tech stack rationales, and directory schemas.'
              },
              {
                step: '05',
                title: 'Developer Agent',
                icon: FileCode2,
                desc: 'Constructs production-ready README documentation, CLI setup commands, and roadmaps.'
              },
              {
                step: '06',
                title: 'Judge Simulator',
                icon: Cpu,
                desc: 'Evaluates project across 6 criteria, computes win probability %, and prepares Q&A defense.'
              },
              {
                step: '07',
                title: 'Pitch & Presentation',
                icon: Tv,
                desc: 'Generates 10-slide presentation deck, speaker notes, and timed video demo scripts.'
              },
              {
                step: '08',
                title: '1-Click Exports',
                icon: Download,
                desc: 'Export README.md, PDF briefs, Pitch presentation JSONs, and complete project archives.'
              },
            ].map((agent) => {
              const Icon = agent.icon;
              return (
                <div
                  key={agent.step}
                  className="bg-white hover:bg-neutral-50/80 border border-neutral-200/90 rounded-lg p-4 space-y-2.5 transition-all shadow-2xs hover:shadow-xs"
                >
                  <div className="flex items-center justify-between">
                    <div className="p-1.5 bg-neutral-100 rounded text-neutral-700">
                      <Icon className="w-4 h-4 text-neutral-800" />
                    </div>
                    <span className="font-mono text-[10px] text-neutral-400 font-medium">
                      STAGE {agent.step}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold text-neutral-900">{agent.title}</h3>
                    <p className="text-xs text-neutral-500 mt-1 leading-relaxed">{agent.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Preset Sample Projects Section */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3.5 shadow-2xs">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5">
            <div>
              <h3 className="text-xs font-semibold text-neutral-900">Pre-loaded Sample Hackathons</h3>
              <p className="text-xs text-neutral-500 mt-0.5">Instant live workspace with pre-executed agent outputs.</p>
            </div>
            <span className="text-[10px] font-mono bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200 text-neutral-600">
              Ready
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {samples.map((sample) => (
              <div
                key={sample.id}
                onClick={() => onSelectSample(sample.id)}
                className="group cursor-pointer bg-neutral-50/60 hover:bg-white border border-neutral-200/80 hover:border-indigo-200 rounded-lg p-3.5 transition-all flex items-start justify-between shadow-2xs"
              >
                <div className="space-y-1 pr-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-semibold text-neutral-900 group-hover:text-indigo-600 transition-colors">
                      {sample.name}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-500 line-clamp-2">
                    {sample.problemSummary?.coreProblem || sample.rawInput.slice(0, 100)}
                  </p>
                  <div className="flex items-center space-x-2 pt-1 text-[10px] font-mono text-neutral-400">
                    <span>{sample.organizerName || 'Hackathon Brief'}</span>
                    <span>•</span>
                    <span className="text-emerald-600 font-medium">100% Processed</span>
                  </div>
                </div>

                <div className="p-1.5 bg-white border border-neutral-200 rounded group-hover:border-indigo-300 group-hover:bg-indigo-50 text-neutral-400 group-hover:text-indigo-600 shrink-0 transition-colors shadow-2xs">
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer minimal info */}
      <div className="max-w-5xl mx-auto w-full pt-6 border-t border-neutral-200 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-neutral-400 gap-2">
        <div className="flex items-center space-x-4">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-neutral-400" />
            Handcrafted UI System
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-neutral-400" />
            Gemini 2.5 Flash Engine
          </span>
        </div>
        <div>
          <span>HACKAI © 2026. Built for Hackathons.</span>
        </div>
      </div>
    </div>
  );
};
