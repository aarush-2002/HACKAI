import React, { useState } from 'react';
import { Tv, ChevronLeft, ChevronRight, Play, Volume2, MessageSquare, DollarSign, Target } from 'lucide-react';
import { HackathonProject } from '../../types';

interface PresentationTabProps {
  project: HackathonProject;
}

export const PresentationTab: React.FC<PresentationTabProps> = ({ project }) => {
  const pitch = project.pitchData;
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [showSpeakerNotes, setShowSpeakerNotes] = useState(true);

  if (!pitch) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No pitch presentation generated yet. Run the Pitch & Presentation Agent.
      </div>
    );
  }

  const slides = pitch.slides || [];
  const activeSlide = slides[currentSlideIndex] || slides[0];

  return (
    <div className="space-y-6">
      {/* Pitch Deck Interactive Viewer */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
              <Tv className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Interactive Pitch Deck Presentation</h3>
              <p className="text-xs text-neutral-500">{pitch.title} — {pitch.tagline}</p>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowSpeakerNotes(!showSpeakerNotes)}
              className={`text-xs px-3 py-1.5 rounded-md border font-medium transition-colors ${
                showSpeakerNotes ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-neutral-100 text-neutral-600 border-neutral-200'
              }`}
            >
              Speaker Notes: {showSpeakerNotes ? 'ON' : 'OFF'}
            </button>

            {/* Slide Navigation Controls */}
            <div className="flex items-center space-x-1.5 bg-neutral-100 p-1 rounded-md border border-neutral-200 font-mono text-xs">
              <button
                disabled={currentSlideIndex === 0}
                onClick={() => setCurrentSlideIndex(Math.max(0, currentSlideIndex - 1))}
                className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 text-neutral-700 font-medium">
                {currentSlideIndex + 1} / {slides.length}
              </span>
              <button
                disabled={currentSlideIndex === slides.length - 1}
                onClick={() => setCurrentSlideIndex(Math.min(slides.length - 1, currentSlideIndex + 1))}
                className="p-1 text-neutral-500 hover:text-neutral-900 disabled:opacity-30"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Slide Display Canvas */}
        {activeSlide && (
          <div className="space-y-4">
            <div className="bg-neutral-900 text-white border border-neutral-800 rounded-xl p-8 min-h-[360px] flex flex-col justify-between space-y-6 shadow-xl relative overflow-hidden">
              <div className="flex items-center justify-between text-xs font-mono text-neutral-400">
                <span className="uppercase tracking-widest text-indigo-400 font-medium">{pitch.title}</span>
                <span>SLIDE {activeSlide.slideNumber} OF {slides.length}</span>
              </div>

              {/* Main Slide Title & Subtitle */}
              <div className="space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">{activeSlide.title}</h2>
                <p className="text-sm text-neutral-300 font-medium">{activeSlide.subtitle}</p>
              </div>

              {/* Bullet points & Visual Content Layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">Key Highlights:</span>
                  <ul className="space-y-2 text-xs text-neutral-200">
                    {activeSlide.bulletPoints.map((point, i) => (
                      <li key={i} className="flex items-start space-x-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-neutral-800/80 border border-neutral-700/80 rounded-lg p-4 flex flex-col justify-center text-center space-y-2 text-xs text-neutral-300">
                  <span className="font-mono text-[10px] text-neutral-400 uppercase">Visual Layout Note:</span>
                  <p className="text-neutral-200 italic">"{activeSlide.visualContent}"</p>
                </div>
              </div>
            </div>

            {/* Speaker Notes Drawer */}
            {showSpeakerNotes && (
              <div className="bg-neutral-50 border border-neutral-200/80 rounded-lg p-4 text-xs space-y-1.5">
                <span className="font-mono text-[10px] text-indigo-600 uppercase font-bold flex items-center gap-1.5">
                  <Volume2 className="w-3.5 h-3.5 text-indigo-600" /> Presenter Speaker Script:
                </span>
                <p className="text-neutral-700 leading-relaxed italic">"{activeSlide.speakerNotes}"</p>
              </div>
            )}
          </div>
        )}

        {/* Slide Thumbnail Strip */}
        <div className="flex space-x-2 overflow-x-auto pt-2 pb-1 scrollbar-none">
          {slides.map((s, idx) => (
            <button
              key={s.slideNumber}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`flex-shrink-0 w-28 p-2 rounded-lg border text-left text-[10px] space-y-1 transition-all ${
                currentSlideIndex === idx
                  ? 'border-indigo-600 bg-neutral-900 text-white font-medium shadow-2xs'
                  : 'border-neutral-200/80 bg-neutral-50 text-neutral-600 hover:border-neutral-300'
              }`}
            >
              <span className={`font-mono block ${currentSlideIndex === idx ? 'text-indigo-400' : 'text-indigo-600'}`}>#{s.slideNumber}</span>
              <span className={`truncate block font-bold ${currentSlideIndex === idx ? 'text-white' : 'text-neutral-800'}`}>{s.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Timed Video Demo Script */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
          <Play className="w-4 h-4 text-neutral-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Timed 180-Second Video Demo Script</h3>
        </div>

        <div className="space-y-3">
          {pitch.demoScript.map((step, idx) => (
            <div key={idx} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 text-xs">
              <div className="flex items-center space-x-3 shrink-0">
                <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded border border-indigo-200 text-[11px]">
                  {step.timestamp}
                </span>
                <span className="font-semibold text-neutral-900">{step.action}</span>
              </div>
              <p className="text-neutral-600 italic text-right font-sans">"{step.spokenText}"</p>
            </div>
          ))}
        </div>
      </div>

      {/* Business Model & Go-To-Market */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
          <DollarSign className="w-4 h-4 text-neutral-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Business Model & Commercial Go-To-Market</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="bg-neutral-50/60 p-4 rounded-lg border border-neutral-200/80 space-y-1.5">
            <span className="font-mono text-[10px] text-neutral-500 uppercase font-medium">Target Market:</span>
            <p className="text-neutral-900 font-semibold">{pitch.businessModel.targetMarket}</p>
          </div>

          <div className="bg-neutral-50/60 p-4 rounded-lg border border-neutral-200/80 space-y-1.5">
            <span className="font-mono text-[10px] text-indigo-600 uppercase font-medium">Monetization Strategy:</span>
            <p className="text-neutral-900 font-semibold">{pitch.businessModel.monetization}</p>
          </div>

          <div className="bg-neutral-50/60 p-4 rounded-lg border border-neutral-200/80 space-y-1.5">
            <span className="font-mono text-[10px] text-amber-600 uppercase font-medium">Go-To-Market Channel:</span>
            <p className="text-neutral-900 font-semibold">{pitch.businessModel.goToMarket}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
