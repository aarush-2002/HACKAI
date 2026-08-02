import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  FileText, 
  Sparkles, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  ShieldAlert
} from 'lucide-react';
import { HackathonProject } from '../types';

interface NewProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateProject: (name: string, rawInput: string, rulesInput?: string, criteriaInput?: string) => void;
  onSelectSample: (sampleId: string) => void;
  samples: HackathonProject[];
}

export const NewProjectModal: React.FC<NewProjectModalProps> = ({
  isOpen,
  onClose,
  onCreateProject,
  onSelectSample,
  samples
}) => {
  const [name, setName] = useState('');
  const [rawInput, setRawInput] = useState('');
  const [rulesInput, setRulesInput] = useState('');
  const [criteriaInput, setCriteriaInput] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rawInput.trim()) return;
    const finalName = name.trim() || rawInput.trim().split('\n')[0].slice(0, 45) || 'New Hackathon Project';
    onCreateProject(finalName, rawInput, rulesInput, criteriaInput);
    onClose();
  };

  const handleFileUpload = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const content = e.target?.result as string;
      if (content) {
        setRawInput(content);
        if (!name) {
          setName(file.name.replace(/\.[^/.]+$/, ''));
        }
      }
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-neutral-200/90 w-full max-w-2xl rounded-xl shadow-xl overflow-hidden my-8 text-neutral-900 animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/80">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-neutral-100 rounded text-neutral-800 border border-neutral-200/80">
              <Sparkles className="w-4 h-4 text-indigo-600" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-neutral-900">Create New Hackathon Project</h2>
              <p className="text-xs text-neutral-500">Upload or paste problem statement brief & rulebook</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-neutral-400 hover:text-neutral-800 p-1 rounded hover:bg-neutral-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 text-xs">
          {/* Project Name */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium">
              Hackathon / Project Title
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Google AI Studio Challenge 2026"
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-indigo-600 focus:bg-white rounded-md px-3.5 py-2 text-xs text-neutral-900 placeholder-neutral-400 outline-none transition-colors"
            />
          </div>

          {/* Drag & Drop File upload or text paste */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium">
                Problem Statement Brief <span className="text-rose-500">*</span>
              </label>
              {fileName && (
                <span className="text-[11px] font-mono text-emerald-600 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3 h-3" /> Uploaded: {fileName}
                </span>
              )}
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragActive(true);
              }}
              onDragLeave={() => setDragActive(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-lg p-3.5 text-center transition-all ${
                dragActive
                  ? 'border-indigo-600 bg-indigo-50/50'
                  : 'border-neutral-200 bg-neutral-50/50 hover:border-neutral-300'
              }`}
            >
              <div className="flex flex-col items-center justify-center space-y-1.5">
                <Upload className="w-4 h-4 text-neutral-400" />
                <div className="text-xs text-neutral-600">
                  <span className="font-medium text-neutral-800">Drag & drop brief file</span> or{' '}
                  <label className="text-indigo-600 hover:underline cursor-pointer font-medium">
                    browse
                    <input
                      type="file"
                      accept=".txt,.md,.json,.pdf"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFileUpload(e.target.files[0]);
                        }
                      }}
                    />
                  </label>
                </div>
                <p className="text-[10px] text-neutral-400">Supports TXT, MD, JSON, PDF documents</p>
              </div>
            </div>

            <textarea
              required
              rows={4}
              value={rawInput}
              onChange={(e) => setRawInput(e.target.value)}
              placeholder="Paste raw problem statement, challenge requirements, or user prompt here..."
              className="w-full bg-neutral-50 border border-neutral-200 focus:border-indigo-600 focus:bg-white rounded-md p-3 text-xs text-neutral-900 placeholder-neutral-400 outline-none transition-colors font-mono leading-relaxed"
            />
          </div>

          {/* Rules & Criteria Input */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium">
                Rulebook & Constraints (Optional)
              </label>
              <textarea
                rows={2}
                value={rulesInput}
                onChange={(e) => setRulesInput(e.target.value)}
                placeholder="e.g. Must use Gemini 2.5 SDK. Must include server proxy..."
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-indigo-600 focus:bg-white rounded-md p-2.5 text-xs text-neutral-900 placeholder-neutral-400 outline-none transition-colors font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[11px] font-mono uppercase tracking-wider text-neutral-600 font-medium">
                Evaluation Criteria (Optional)
              </label>
              <textarea
                rows={2}
                value={criteriaInput}
                onChange={(e) => setCriteriaInput(e.target.value)}
                placeholder="e.g. Technical Depth 30%, UX Polish 25%, Utility 20%, Pitch 25%"
                className="w-full bg-neutral-50 border border-neutral-200 focus:border-indigo-600 focus:bg-white rounded-md p-2.5 text-xs text-neutral-900 placeholder-neutral-400 outline-none transition-colors font-mono"
              />
            </div>
          </div>

          {/* Quick Preset Selector */}
          <div className="border-t border-neutral-100 pt-3 space-y-2">
            <div className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
              Or Choose Pre-Loaded Sample Brief
            </div>
            <div className="flex flex-wrap gap-2">
              {samples.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    onSelectSample(s.id);
                    onClose();
                  }}
                  className="text-xs font-medium text-neutral-700 bg-neutral-50 hover:bg-neutral-100 border border-neutral-200 px-2.5 py-1 rounded flex items-center space-x-1.5 transition-colors shadow-2xs"
                >
                  <FileText className="w-3 h-3 text-neutral-400" />
                  <span>{s.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Action Button */}
          <div className="pt-2 flex items-center justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="text-xs text-neutral-500 hover:text-neutral-900 px-3 py-2 rounded transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!rawInput.trim()}
              className="flex items-center space-x-2 text-xs font-medium text-white bg-neutral-900 hover:bg-black disabled:opacity-50 px-4 py-2 rounded-md shadow-2xs transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Run Autonomous Pipeline</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
