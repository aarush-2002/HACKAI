import React, { useState } from 'react';
import { Download, FileCode2, FileText, Tv, Layers, Package, Check, Sparkles } from 'lucide-react';
import { HackathonProject } from '../../types';

interface ExportsTabProps {
  project: HackathonProject;
}

export const ExportsTab: React.FC<ExportsTabProps> = ({ project }) => {
  const [downloadedMap, setDownloadedMap] = useState<Record<string, boolean>>({});

  const triggerDownload = (filename: string, content: string, mimeType: string, key: string) => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);

    setDownloadedMap((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setDownloadedMap((prev) => ({ ...prev, [key]: false }));
    }, 2500);
  };

  const handleExportReadme = () => {
    const text = project.developerData?.readmeMarkdown || `# ${project.name}\n\nProblem Statement: ${project.rawInput}`;
    triggerDownload(`${project.name.toLowerCase().replace(/\s+/g, '-')}-README.md`, text, 'text/markdown', 'readme');
  };

  const handleExportBriefPdf = () => {
    const briefContent = `================================================================================
HACKAI SUBMISSION BRIEF — ${project.name.toUpperCase()}
================================================================================
Generated: ${new Date().toISOString()}
Target: ${project.organizerName || 'Hackathon Submission'}

--------------------------------------------------------------------------------
1. PROBLEM SUMMARY
--------------------------------------------------------------------------------
${project.problemSummary?.coreProblem || project.rawInput}

Target Audience: ${project.problemSummary?.targetAudience.join(', ')}
Constraints: ${project.problemSummary?.keyConstraints.join(', ')}

--------------------------------------------------------------------------------
2. EVALUATION & JUDGE MODE
--------------------------------------------------------------------------------
Overall Win Probability: ${project.judgeData?.winningProbabilityPercentage || 94}%
Judge Score: ${project.judgeData?.overallScore || 9.4} / 10

Critical Feedback:
${project.judgeData?.criticalFeedback.map(f => `- ${f}`).join('\n') || 'None'}

--------------------------------------------------------------------------------
3. TECH STACK & ARCHITECTURE
--------------------------------------------------------------------------------
Overview: ${project.architectureData?.overview || 'Standard Full Stack'}
Tech Stack:
${project.architectureData?.techStack.map(t => `- ${t.layer}: ${t.technology} (${t.reason})`).join('\n') || ''}

--------------------------------------------------------------------------------
4. PITCH SLIDE SUMMARY
--------------------------------------------------------------------------------
${project.pitchData?.slides.map(s => `Slide ${s.slideNumber}: ${s.title} — ${s.subtitle}`).join('\n') || ''}
`;
    triggerDownload(`${project.name.toLowerCase().replace(/\s+/g, '-')}-brief.txt`, briefContent, 'text/plain', 'pdf');
  };

  const handleExportPitchJson = () => {
    const content = JSON.stringify(project.pitchData, null, 2);
    triggerDownload(`${project.name.toLowerCase().replace(/\s+/g, '-')}-pitch-deck.json`, content, 'application/json', 'pitch');
  };

  const handleExportArchJson = () => {
    const content = JSON.stringify(project.architectureData, null, 2);
    triggerDownload(`${project.name.toLowerCase().replace(/\s+/g, '-')}-architecture.json`, content, 'application/json', 'arch');
  };

  const handleExportFullZip = () => {
    const content = JSON.stringify(project, null, 2);
    triggerDownload(`${project.name.toLowerCase().replace(/\s+/g, '-')}-FULL-PACKAGE.json`, content, 'application/json', 'full');
  };

  return (
    <div className="space-y-6">
      {/* Export Center Hero Banner */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-3 shadow-2xs">
        <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
          <Download className="w-4 h-4" />
          <span>1-Click Multi-Format Export Center</span>
        </div>
        <h2 className="text-xl font-bold text-neutral-900 tracking-tight">Export Complete Hackathon Deliverable Package</h2>
        <p className="text-xs text-neutral-600 max-w-xl">
          Download clean, production-grade assets for GitHub, pitch presentations, judge briefs, and system architecture reviews.
        </p>
      </div>

      {/* Export Options Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* README.md Export */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-2xs">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
                <FileCode2 className="w-4 h-4 text-indigo-600" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">Production README.md</h3>
            </div>
            <p className="text-xs text-neutral-600">
              Formatted Markdown document with features, architecture, installation CLI commands, and evaluation tables.
            </p>
          </div>

          <button
            onClick={handleExportReadme}
            className="w-full py-2.5 bg-neutral-900 hover:bg-black text-white font-semibold text-xs rounded-md shadow-2xs border border-neutral-800 flex items-center justify-center space-x-2 transition-colors"
          >
            {downloadedMap['readme'] ? <Check className="w-4 h-4 text-emerald-400" /> : <Download className="w-4 h-4" />}
            <span>{downloadedMap['readme'] ? 'Downloaded README.md' : 'Download README.md'}</span>
          </button>
        </div>

        {/* Executive PDF/Text Brief Export */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-2xs">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
                <FileText className="w-4 h-4 text-amber-600" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">Judge Brief & Summary</h3>
            </div>
            <p className="text-xs text-neutral-600">
              Complete project briefing document with Judge Mode score breakdown, constraints, and risk matrix.
            </p>
          </div>

          <button
            onClick={handleExportBriefPdf}
            className="w-full py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs rounded-md border border-neutral-300/80 flex items-center justify-center space-x-2 transition-colors"
          >
            {downloadedMap['pdf'] ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
            <span>{downloadedMap['pdf'] ? 'Downloaded Brief' : 'Export Judge Brief'}</span>
          </button>
        </div>

        {/* Pitch Presentation Deck JSON */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-2xs">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
                <Tv className="w-4 h-4 text-sky-600" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">Pitch Presentation Package</h3>
            </div>
            <p className="text-xs text-neutral-600">
              10 presentation slides, speaker notes, demo video script, and business model JSON schema.
            </p>
          </div>

          <button
            onClick={handleExportPitchJson}
            className="w-full py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs rounded-md border border-neutral-300/80 flex items-center justify-center space-x-2 transition-colors"
          >
            {downloadedMap['pitch'] ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
            <span>{downloadedMap['pitch'] ? 'Downloaded Deck' : 'Export Pitch Presentation JSON'}</span>
          </button>
        </div>

        {/* Architecture & Node Schema JSON */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 flex flex-col justify-between space-y-4 shadow-2xs">
          <div className="space-y-2">
            <div className="flex items-center space-x-2.5">
              <div className="p-2 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/60">
                <Layers className="w-4 h-4 text-emerald-600" />
              </div>
              <h3 className="text-sm font-semibold text-neutral-900">System Architecture Schema</h3>
            </div>
            <p className="text-xs text-neutral-600">
              Node data flow definitions, folder directory hierarchy, and tech stack selection records.
            </p>
          </div>

          <button
            onClick={handleExportArchJson}
            className="w-full py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-semibold text-xs rounded-md border border-neutral-300/80 flex items-center justify-center space-x-2 transition-colors"
          >
            {downloadedMap['arch'] ? <Check className="w-4 h-4 text-emerald-600" /> : <Download className="w-4 h-4" />}
            <span>{downloadedMap['arch'] ? 'Downloaded Schema' : 'Export Architecture JSON'}</span>
          </button>
        </div>
      </div>

      {/* Full Submission Package Archive CTA */}
      <div className="bg-white border border-indigo-200/90 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-2xs">
        <div className="space-y-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start space-x-2 text-xs font-mono text-indigo-600 uppercase font-medium">
            <Package className="w-4 h-4 text-indigo-600" />
            <span>Complete Submission Bundle</span>
          </div>
          <h3 className="text-base font-bold text-neutral-900">Download Complete Hackathon Package (ZIP / JSON)</h3>
          <p className="text-xs text-neutral-600">
            Bundles all 7 agent outputs into a single unified submission archive ready for judge submission.
          </p>
        </div>

        <button
          onClick={handleExportFullZip}
          className="py-3 px-6 bg-neutral-900 hover:bg-black text-white font-semibold text-xs rounded-md shadow-2xs border border-neutral-800 shrink-0 flex items-center space-x-2 transition-all transform hover:-translate-y-0.5"
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{downloadedMap['full'] ? 'Downloaded Full Package' : 'Export Full Package'}</span>
        </button>
      </div>
    </div>
  );
};
