import React from 'react';
import { 
  FolderPlus, 
  Sparkles, 
  ChevronLeft, 
  ChevronRight, 
  FileText
} from 'lucide-react';
import { HackathonProject } from '../types';

interface SidebarProps {
  projects: HackathonProject[];
  currentProject: HackathonProject | null;
  onSelectProject: (p: HackathonProject) => void;
  onOpenNewProjectModal: () => void;
  onTogglePipelineDrawer: () => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  projects,
  currentProject,
  onSelectProject,
  onOpenNewProjectModal,
  onTogglePipelineDrawer,
  isCollapsed,
  onToggleCollapse
}) => {
  return (
    <aside
      className={`bg-white border-r border-neutral-200 text-neutral-900 flex flex-col justify-between transition-all duration-200 z-20 ${
        isCollapsed ? 'w-14' : 'w-60'
      }`}
    >
      {/* Top Section */}
      <div className="p-3 space-y-3">
        {/* Toggle Collapse Header */}
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 font-medium">
              Projects ({projects.length})
            </span>
          )}
          <button
            onClick={onToggleCollapse}
            className="p-1 text-neutral-400 hover:text-neutral-800 bg-neutral-50 hover:bg-neutral-100 rounded border border-neutral-200 transition-colors"
          >
            {isCollapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* New Project CTA */}
        <button
          onClick={onOpenNewProjectModal}
          className={`w-full py-1.5 bg-neutral-900 hover:bg-black text-white font-medium text-xs rounded-md shadow-2xs border border-neutral-800 flex items-center transition-colors ${
            isCollapsed ? 'justify-center px-0' : 'justify-start px-2.5 space-x-2'
          }`}
        >
          <FolderPlus className="w-3.5 h-3.5 text-white shrink-0" />
          {!isCollapsed && <span>New Problem</span>}
        </button>

        {/* Project List */}
        {!isCollapsed && (
          <div className="space-y-1 pt-1">
            <div className="space-y-0.5 max-h-72 overflow-y-auto divide-y divide-neutral-100">
              {projects.map((p) => {
                const isActive = currentProject?.id === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => onSelectProject(p)}
                    className={`w-full text-left p-2 rounded-md flex items-center justify-between text-xs transition-colors ${
                      isActive
                        ? 'bg-neutral-100/90 text-neutral-900 font-medium border border-neutral-200'
                        : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-50'
                    }`}
                  >
                    <div className="flex items-center space-x-2 truncate pr-2">
                      <FileText className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-indigo-600' : 'text-neutral-400'}`} />
                      <span className="truncate">{p.name}</span>
                    </div>

                    <span className="text-[10px] font-mono text-neutral-400 shrink-0">
                      {p.pipelineStatus.overallProgress}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Bottom Status & Info */}
      <div className="p-3 border-t border-neutral-200 space-y-2 bg-neutral-50/50">
        {/* Pipeline Runner CTA */}
        <button
          onClick={onTogglePipelineDrawer}
          className={`w-full py-1.5 bg-white hover:bg-neutral-100 text-neutral-800 text-xs font-medium rounded-md border border-neutral-200 flex items-center transition-colors shadow-2xs ${
            isCollapsed ? 'justify-center px-0' : 'justify-start px-2.5 space-x-2'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
          {!isCollapsed && <span>Agent Runner</span>}
        </button>

        {!isCollapsed && (
          <div className="space-y-1 text-[10px] font-mono text-neutral-500 border-t border-neutral-200/60 pt-2">
            <div className="flex items-center justify-between">
              <span>Engine:</span>
              <span className="text-neutral-700 font-medium">Gemini 2.5 Flash</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <span className="text-emerald-600 font-medium">Ready</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
