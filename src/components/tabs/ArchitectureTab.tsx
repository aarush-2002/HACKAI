import React, { useState } from 'react';
import { Layers, Server, Cpu, Database, Network, ArrowRight, Folder, File, Code, Terminal } from 'lucide-react';
import { HackathonProject, ArchitectureNode } from '../../types';

interface ArchitectureTabProps {
  project: HackathonProject;
}

export const ArchitectureTab: React.FC<ArchitectureTabProps> = ({ project }) => {
  const arch = project.architectureData;
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode | null>(null);

  if (!arch) {
    return (
      <div className="p-8 text-center bg-white border border-neutral-200 rounded-xl text-neutral-500 font-mono text-xs">
        No architecture data generated yet. Run the Architecture Agent.
      </div>
    );
  }

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'client': return Code;
      case 'api': return Server;
      case 'agent': return Cpu;
      case 'database': return Database;
      default: return Network;
    }
  };

  const getNodeBadgeColor = (type: string) => {
    switch (type) {
      case 'client': return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'api': return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'agent': return 'bg-indigo-50 text-indigo-700 border-indigo-200';
      case 'database': return 'bg-amber-50 text-amber-700 border-amber-200';
      default: return 'bg-neutral-100 text-neutral-700 border-neutral-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* System Overview */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-3 shadow-2xs">
        <div className="flex items-center space-x-2 text-xs font-mono text-indigo-600 uppercase tracking-wider font-medium">
          <Layers className="w-3.5 h-3.5" />
          <span>System Architecture & Boundary Specifications</span>
        </div>
        <p className="text-xs text-neutral-700 leading-relaxed font-sans">{arch.overview}</p>
      </div>

      {/* Interactive Node Graph Canvas Visualizer */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-neutral-900">Interactive DAG Node Graph</h3>
            <p className="text-xs text-neutral-500">Click any node to inspect data contracts & tech bounds.</p>
          </div>
          <span className="text-xs font-mono text-neutral-400">{arch.nodes.length} Nodes Configured</span>
        </div>

        {/* Node Canvas Grid */}
        <div className="bg-neutral-50/70 border border-neutral-200/80 rounded-xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-4">
            {arch.nodes.map((node, i) => {
              const Icon = getNodeIcon(node.type);
              const badgeClass = getNodeBadgeColor(node.type);
              const isSelected = selectedNode?.id === node.id;

              return (
                <React.Fragment key={node.id}>
                  <div
                    onClick={() => setSelectedNode(node)}
                    className={`cursor-pointer bg-white hover:bg-neutral-50 border rounded-xl p-4 min-w-[180px] max-w-[220px] transition-all transform hover:-translate-y-0.5 space-y-2.5 shadow-2xs ${
                      isSelected ? 'border-indigo-600 ring-2 ring-indigo-500/10 bg-white' : 'border-neutral-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="p-2 bg-neutral-100 rounded text-neutral-700 border border-neutral-200/60">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded border uppercase font-medium ${badgeClass}`}>
                        {node.type}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-neutral-900">{node.label}</h4>
                      <p className="text-[11px] text-neutral-500 line-clamp-2 mt-0.5">{node.description}</p>
                    </div>

                    <div className="flex flex-wrap gap-1 pt-1">
                      {node.technologies.slice(0, 2).map((t, idx) => (
                        <span key={idx} className="text-[9px] font-mono bg-neutral-100 text-neutral-600 px-1.5 py-0.5 rounded border border-neutral-200">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {i < arch.nodes.length - 1 && (
                    <div className="hidden lg:flex items-center text-neutral-300">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Selected Node Inspector Detail Box */}
          {selectedNode && (
            <div className="p-4 bg-white rounded-lg border border-indigo-200 space-y-2 text-xs shadow-2xs animate-in fade-in duration-150">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-indigo-600 uppercase font-bold">Node Detail Inspector:</span>
                <span className="text-[10px] font-mono text-neutral-400">ID: {selectedNode.id}</span>
              </div>
              <h4 className="text-sm font-bold text-neutral-900">{selectedNode.label}</h4>
              <p className="text-neutral-700">{selectedNode.description}</p>
              <div className="flex items-center space-x-2 pt-1 font-mono text-[11px] text-neutral-500">
                <span>Technologies:</span>
                {selectedNode.technologies.map((tech, idx) => (
                  <span key={idx} className="bg-neutral-100 text-neutral-800 px-2 py-0.5 rounded border border-neutral-200 font-medium">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tech Stack Selection Rationale */}
      <div className="bg-white border border-neutral-200/90 rounded-xl p-6 space-y-4 shadow-2xs">
        <h3 className="text-sm font-semibold text-neutral-900 border-b border-neutral-100 pb-3">Tech Stack Selection & Rationale</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-neutral-200 font-mono text-neutral-500 text-[11px] uppercase">
                <th className="pb-2.5 font-normal">Layer</th>
                <th className="pb-2.5 font-normal">Technology</th>
                <th className="pb-2.5 font-normal">Selection Rationale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-neutral-700">
              {arch.techStack.map((item, idx) => (
                <tr key={idx} className="hover:bg-neutral-50/60">
                  <td className="py-3 font-mono text-indigo-700 font-medium">{item.layer}</td>
                  <td className="py-3 font-bold text-neutral-900 font-mono">{item.technology}</td>
                  <td className="py-3 text-neutral-600 leading-relaxed">{item.reason}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Data Flow & Folder Structure Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Data Flow Execution Steps */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 font-medium">
            <Terminal className="w-3.5 h-3.5 text-neutral-500" /> Data Flow Sequence
          </h4>
          <ol className="space-y-2 text-xs text-neutral-700">
            {arch.dataFlow.map((flow, i) => (
              <li key={i} className="flex items-start space-x-2.5 bg-neutral-50 p-2.5 rounded border border-neutral-200/60">
                <span className="font-mono text-[10px] text-neutral-500 bg-white px-1.5 py-0.5 rounded border border-neutral-200 shrink-0 font-medium">
                  0{i + 1}
                </span>
                <span className="leading-relaxed">{flow}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Directory Structure Breakdown */}
        <div className="bg-white border border-neutral-200/90 rounded-xl p-5 space-y-3 shadow-2xs">
          <h4 className="text-xs font-mono uppercase tracking-wider text-neutral-700 flex items-center gap-1.5 font-medium">
            <Folder className="w-3.5 h-3.5 text-neutral-500" /> Folder Directory Schema
          </h4>
          <div className="space-y-2 text-xs font-mono">
            {arch.folderStructure.map((item, i) => (
              <div key={i} className="flex items-center justify-between p-2 bg-neutral-50 rounded border border-neutral-200/60">
                <div className="flex items-center space-x-2 truncate pr-2">
                  {item.type === 'folder' ? (
                    <Folder className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  ) : (
                    <File className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                  )}
                  <span className="text-neutral-800 truncate font-medium">{item.path}</span>
                </div>
                <span className="text-[10px] text-neutral-500 truncate max-w-[150px]">
                  {item.description}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
