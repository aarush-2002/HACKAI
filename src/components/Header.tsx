import React from 'react';
import { 
  Plus, 
  Search, 
  Sparkles, 
  SlidersHorizontal,
  ChevronDown,
  Layers,
  FileCode2,
  FileText,
  Target,
  Cpu,
  Tv,
  Download,
  Lightbulb
} from 'lucide-react';
import { HackathonProject } from '../types';

interface HeaderProps {
  currentProject: HackathonProject | null;
  projects: HackathonProject[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenNewProjectModal: () => void;
  onSelectProject: (p: HackathonProject) => void;
  onOpenCmdK: () => void;
  onTogglePipelineDrawer: () => void;
  isPipelineRunning: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentProject,
  projects,
  activeTab,
  setActiveTab,
  onOpenNewProjectModal,
  onSelectProject,
  onOpenCmdK,
  onTogglePipelineDrawer,
  isPipelineRunning
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = React.useState(false);

  const navigationTabs = [
    { id: 'overview', label: 'Overview', icon: Target },
    { id: 'research', label: 'Research & Competitors', icon: Search },
    { id: 'innovation', label: 'Innovation', icon: Lightbulb },
    { id: 'architecture', label: 'Architecture', icon: Layers },
    { id: 'developer', label: 'README & Developer', icon: FileCode2 },
    { id: 'judge', label: 'Judge Mode', icon: Cpu },
    { id: 'presentation', label: 'Pitch Deck', icon: Tv },
    { id: 'exports', label: 'Exports', icon: Download },
  ];

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-neutral-200/80 text-neutral-900 transition-all">
      {/* Top utility row */}
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-13 flex items-center justify-between">
        {/* Brand & Workspace Dropdown */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2.5">
            {/* Handcrafted minimal geometric mark */}
            <div className="w-6 h-6 bg-neutral-900 text-white rounded-[5px] flex items-center justify-center font-bold text-[11px] tracking-tight shadow-sm">
              H
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold text-sm tracking-tight text-neutral-900">
                HACKAI
              </span>
              <span className="text-[10px] font-mono tracking-wider text-neutral-500 bg-neutral-100 px-1.5 py-0.5 rounded border border-neutral-200">
                v1.0
              </span>
            </div>
          </div>

          <div className="h-4 w-px bg-neutral-200 hidden sm:block" />

          {/* Project Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 text-xs font-medium text-neutral-700 hover:text-neutral-900 bg-neutral-50 hover:bg-neutral-100/80 px-2.5 py-1.5 rounded-md border border-neutral-200/90 transition-colors shadow-2xs"
            >
              <span className="truncate max-w-[180px] sm:max-w-[240px]">
                {currentProject ? currentProject.name : 'Select Project'}
              </span>
              <ChevronDown className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-1.5 w-72 bg-white border border-neutral-200/90 rounded-lg shadow-lg py-1 z-50 text-xs">
                <div className="px-3 py-1.5 text-[10px] font-mono text-neutral-400 uppercase tracking-wider border-b border-neutral-100">
                  Active Projects ({projects.length})
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-neutral-100">
                  {projects.map((p) => (
                    <button
                      key={p.id}
                      onClick={() => {
                        onSelectProject(p);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 hover:bg-neutral-50 flex items-center justify-between transition-colors ${
                        currentProject?.id === p.id ? 'bg-neutral-50/80 text-neutral-900 font-semibold' : 'text-neutral-600'
                      }`}
                    >
                      <span className="truncate pr-2">{p.name}</span>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        {p.pipelineStatus.overallProgress}%
                      </span>
                    </button>
                  ))}
                </div>
                <div className="p-1 border-t border-neutral-100 bg-neutral-50/50">
                  <button
                    onClick={() => {
                      setIsDropdownOpen(false);
                      onOpenNewProjectModal();
                    }}
                    className="w-full text-left px-2.5 py-1.5 bg-white hover:bg-neutral-100 text-neutral-900 border border-neutral-200 rounded flex items-center space-x-1.5 text-xs font-medium transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5 text-neutral-500" />
                    <span>New Hackathon Problem</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right CTA tools */}
        <div className="flex items-center space-x-2">
          {/* Search Bar */}
          <button
            onClick={onOpenCmdK}
            className="hidden md:flex items-center space-x-2 text-xs text-neutral-500 hover:text-neutral-800 bg-neutral-50/80 hover:bg-neutral-100/80 px-2.5 py-1.5 rounded-md border border-neutral-200/80 transition-colors shadow-2xs"
          >
            <Search className="w-3.5 h-3.5 text-neutral-400" />
            <span>Search & Commands</span>
            <kbd className="font-mono text-[10px] bg-white px-1.5 py-0.5 rounded border border-neutral-200 text-neutral-500 shadow-2xs">
              ⌘K
            </kbd>
          </button>

          {/* Pipeline Drawer Toggle Button */}
          <button
            onClick={onTogglePipelineDrawer}
            className={`flex items-center space-x-1.5 text-xs font-medium px-3 py-1.5 rounded-md border transition-all shadow-2xs ${
              isPipelineRunning
                ? 'bg-indigo-50 text-indigo-700 border-indigo-200 font-semibold'
                : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50 hover:text-neutral-900'
            }`}
          >
            <Sparkles className={`w-3.5 h-3.5 ${isPipelineRunning ? 'text-indigo-600 animate-pulse' : 'text-indigo-500'}`} />
            <span>Agent Pipeline</span>
            {currentProject && (
              <span className="font-mono text-[10px] bg-neutral-100 px-1.5 py-0.2 rounded text-neutral-600 ml-0.5 border border-neutral-200/60">
                {currentProject.pipelineStatus.overallProgress}%
              </span>
            )}
          </button>

          {/* New Project CTA */}
          <button
            onClick={onOpenNewProjectModal}
            className="flex items-center space-x-1.5 text-xs font-medium text-white bg-neutral-900 hover:bg-black px-3 py-1.5 rounded-md border border-neutral-800 shadow-xs transition-colors"
          >
            <Plus className="w-3.5 h-3.5 text-white" />
            <span className="hidden sm:inline">New Project</span>
          </button>
        </div>
      </div>

      {/* Bottom navigation tab row */}
      {currentProject && (
        <div className="border-t border-neutral-100 bg-neutral-50/60 overflow-x-auto scrollbar-none">
          <div className="max-w-[1600px] mx-auto px-4 sm:px-6 flex items-center space-x-0.5">
            {navigationTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-3 py-2 text-xs font-medium border-b-2 whitespace-nowrap transition-colors ${
                    isActive
                      ? 'border-indigo-600 text-neutral-900 bg-white font-semibold'
                      : 'border-transparent text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100/50'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-indigo-600' : 'text-neutral-400'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
