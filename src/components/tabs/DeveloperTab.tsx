import React, { useState } from 'react';
import { FileCode2, Copy, Check, Terminal, Clock, Code2, Download } from 'lucide-react';
import Markdown from 'react-markdown';
import { HackathonProject } from '../../types';

interface DeveloperTabProps {
  project: HackathonProject;
}

export const DeveloperTab: React.FC<DeveloperTabProps> = ({ project }) => {
  const dev = project.developerData;
  const [copied, setCopied] = useState(false);
  const [activeView, setActiveView] = useState<'preview' | 'raw'>('preview');
  const [readmeText, setReadmeText] = useState(dev?.readmeMarkdown || '');

  if (!dev) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No developer output generated yet. Run the Developer Agent.
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(readmeText || dev.readmeMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([readmeText || dev.readmeMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* README Header & Actions Bar */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-100 pb-4">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
              <FileCode2 className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-neutral-900">Production README.md Generator</h3>
              <p className="text-xs text-neutral-500">Handcrafted, production-ready GitHub documentation brief.</p>
            </div>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto">
            {/* View Switcher */}
            <div className="flex items-center bg-neutral-100 p-1 rounded-md border border-neutral-200 text-xs font-mono">
              <button
                onClick={() => setActiveView('preview')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeView === 'preview' ? 'bg-white text-neutral-900 font-semibold shadow-2xs' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                Rendered
              </button>
              <button
                onClick={() => setActiveView('raw')}
                className={`px-2.5 py-1 rounded transition-colors ${
                  activeView === 'raw' ? 'bg-white text-neutral-900 font-semibold shadow-2xs' : 'text-neutral-500 hover:text-neutral-800'
                }`}
              >
                Raw Editor
              </button>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopy}
              className="flex items-center space-x-1.5 text-xs font-medium bg-neutral-100 hover:bg-neutral-200 text-neutral-800 px-3 py-1.5 rounded-md border border-neutral-300/80 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy README'}</span>
            </button>

            {/* Download README button */}
            <button
              onClick={handleDownloadReadme}
              className="flex items-center space-x-1.5 text-xs font-medium bg-neutral-900 hover:bg-black text-white px-3 py-1.5 rounded-md border border-neutral-800 shadow-2xs transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* README Display Content */}
        <div className="bg-neutral-50/70 border border-neutral-200/80 rounded-xl p-6 overflow-x-auto min-h-[300px]">
          {activeView === 'preview' ? (
            <div className="prose max-w-none text-xs leading-relaxed text-neutral-800 font-sans space-y-4">
              <Markdown>{readmeText || dev.readmeMarkdown}</Markdown>
            </div>
          ) : (
            <textarea
              rows={20}
              value={readmeText}
              onChange={(e) => setReadmeText(e.target.value)}
              className="w-full bg-white font-mono text-xs text-neutral-800 p-4 border border-neutral-200 rounded-lg outline-none leading-relaxed resize-y"
            />
          )}
        </div>
      </div>

      {/* Setup Commands & Environment Declarations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* CLI Commands */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 font-medium">
            <Terminal className="w-3.5 h-3.5 text-neutral-500" /> Installation Commands
          </h4>
          <div className="bg-neutral-900 p-3.5 rounded-lg border border-neutral-800 font-mono text-xs space-y-1.5 text-neutral-100 shadow-2xs">
            {dev.installationCommands.map((cmd, i) => (
              <div key={i} className="flex items-center space-x-2">
                <span className="text-neutral-500">$</span>
                <span className="text-neutral-100">{cmd}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Environment Variables */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 font-medium">
            <Code2 className="w-3.5 h-3.5 text-neutral-500" /> Environment Declarations (.env)
          </h4>
          <ul className="space-y-2 text-xs font-mono text-neutral-800">
            {dev.envVariables.map((env, i) => (
              <li key={i} className="bg-neutral-50 p-2.5 rounded border border-neutral-200/80 font-medium">
                {env}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Step-by-Step Implementation Roadmap */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center space-x-2 border-b border-neutral-100 pb-3">
          <Clock className="w-4 h-4 text-neutral-500" />
          <h3 className="text-sm font-semibold text-neutral-900">Execution Timeline Roadmap</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dev.roadmap.map((step) => (
            <div key={step.stepNumber} className="bg-neutral-50/60 border border-neutral-200/80 rounded-lg p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-neutral-900">Step {step.stepNumber}: {step.title}</span>
                <span className="text-[10px] font-mono text-neutral-500 bg-white px-2 py-0.5 rounded border border-neutral-200">
                  {step.durationMinutes}m
                </span>
              </div>
              <span className="text-[10px] font-mono text-indigo-600 uppercase block font-medium">{step.category}</span>
              <ul className="space-y-1 text-xs text-neutral-600">
                {step.tasks.map((task, idx) => (
                  <li key={idx} className="flex items-center space-x-1.5">
                    <span className="w-1 h-1 rounded-full bg-neutral-400" />
                    <span>{task}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
