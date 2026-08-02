import React, { useState, useEffect } from 'react';
import { 
  Search, 
  Target, 
  Layers, 
  FileCode2, 
  Cpu, 
  Tv, 
  Download, 
  Plus, 
  Sparkles,
  X,
  Lightbulb
} from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: string) => void;
  onOpenNewProjectModal: () => void;
  onRunPipeline: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  setActiveTab,
  onOpenNewProjectModal,
  onRunPipeline
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const commands = [
    {
      id: 'cmd-run-pipeline',
      title: 'Run 7-Agent Autonomous Pipeline',
      category: 'Agent Execution',
      icon: Sparkles,
      action: () => {
        onRunPipeline();
        onClose();
      }
    },
    {
      id: 'cmd-new-project',
      title: 'Upload / New Hackathon Problem',
      category: 'Workspace',
      icon: Plus,
      action: () => {
        onOpenNewProjectModal();
        onClose();
      }
    },
    {
      id: 'cmd-tab-overview',
      title: 'Go to Problem Overview',
      category: 'Navigation',
      icon: Target,
      action: () => {
        setActiveTab('overview');
        onClose();
      }
    },
    {
      id: 'cmd-tab-research',
      title: 'Go to Research & Competitors',
      category: 'Navigation',
      icon: Search,
      action: () => {
        setActiveTab('research');
        onClose();
      }
    },
    {
      id: 'cmd-tab-innovation',
      title: 'Go to Innovation Strategy',
      category: 'Navigation',
      icon: Lightbulb,
      action: () => {
        setActiveTab('innovation');
        onClose();
      }
    },
    {
      id: 'cmd-tab-arch',
      title: 'Go to System Architecture Graph',
      category: 'Navigation',
      icon: Layers,
      action: () => {
        setActiveTab('architecture');
        onClose();
      }
    },
    {
      id: 'cmd-tab-readme',
      title: 'Go to README & Developer Setup',
      category: 'Navigation',
      icon: FileCode2,
      action: () => {
        setActiveTab('developer');
        onClose();
      }
    },
    {
      id: 'cmd-tab-judge',
      title: 'Go to Judge Mode & Q&A Simulator',
      category: 'Navigation',
      icon: Cpu,
      action: () => {
        setActiveTab('judge');
        onClose();
      }
    },
    {
      id: 'cmd-tab-pitch',
      title: 'Go to Pitch Deck & Presentation',
      category: 'Navigation',
      icon: Tv,
      action: () => {
        setActiveTab('presentation');
        onClose();
      }
    },
    {
      id: 'cmd-tab-export',
      title: 'Go to 1-Click Exports',
      category: 'Navigation',
      icon: Download,
      action: () => {
        setActiveTab('exports');
        onClose();
      }
    }
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
      <div className="bg-white border border-neutral-200/90 w-full max-w-xl rounded-xl shadow-2xl overflow-hidden text-neutral-900 animate-in fade-in zoom-in-95 duration-100">
        {/* Search Input Bar */}
        <div className="p-3 border-b border-neutral-100 flex items-center space-x-3 bg-neutral-50/80">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search workspace..."
            className="w-full bg-transparent text-xs text-neutral-900 placeholder-neutral-400 outline-none font-mono"
          />
          <button onClick={onClose} className="text-neutral-400 hover:text-neutral-800">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Command List */}
        <div className="max-h-80 overflow-y-auto p-2 divide-y divide-neutral-100">
          {filteredCommands.length > 0 ? (
            filteredCommands.map((cmd) => {
              const Icon = cmd.icon;
              return (
                <button
                  key={cmd.id}
                  onClick={cmd.action}
                  className="w-full text-left p-2.5 rounded-lg hover:bg-neutral-50 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-1.5 bg-neutral-100 group-hover:bg-indigo-50 text-neutral-600 group-hover:text-indigo-600 rounded transition-colors border border-neutral-200/60">
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className="text-xs text-neutral-800 group-hover:text-neutral-900 font-medium">
                      {cmd.title}
                    </span>
                  </div>
                  <span className="text-[10px] font-mono text-neutral-400 bg-neutral-100 px-2 py-0.5 rounded border border-neutral-200">
                    {cmd.category}
                  </span>
                </button>
              );
            })
          ) : (
            <div className="p-6 text-center text-xs text-neutral-400 font-mono">
              No matching commands found.
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-2 border-t border-neutral-100 bg-neutral-50/50 text-[10px] font-mono text-neutral-400 flex justify-between px-3">
          <span>Use ↑ ↓ to navigate</span>
          <span>Esc to exit</span>
        </div>
      </div>
    </div>
  );
};
