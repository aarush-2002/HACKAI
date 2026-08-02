import React from 'react';
import { 
  X, 
  Sparkles, 
  Play, 
  RotateCw, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ChevronDown, 
  ChevronUp, 
  Terminal,
  Layers,
  Cpu,
  Target,
  Search,
  Lightbulb,
  FileCode2,
  Tv
} from 'lucide-react';
import { HackathonProject, AgentType, AgentStep } from '../types';
import { AGENT_ROSTER } from '../services/agentPipelineService';

interface PipelineDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentProject: HackathonProject | null;
  onRunPipeline: () => void;
  onRunSingleAgent: (agentType: AgentType) => void;
  isProcessing: boolean;
}

export const PipelineDrawer: React.FC<PipelineDrawerProps> = ({
  isOpen,
  onClose,
  currentProject,
  onRunPipeline,
  onRunSingleAgent,
  isProcessing
}) => {
  const [expandedAgent, setExpandedAgent] = React.useState<AgentType | null>(null);

  if (!isOpen) return null;

  const agentIconMap: Record<AgentType, any> = {
    planner: Target,
    research: Search,
    innovation: Lightbulb,
    architecture: Layers,
    developer: FileCode2,
    judge: Cpu,
    pitch: Tv
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg bg-white border-l border-neutral-200/90 shadow-2xl flex flex-col text-neutral-900 animate-in slide-in-from-right duration-200">
      {/* Header */}
      <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/80">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 bg-indigo-50 text-indigo-600 rounded border border-indigo-200/80">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-neutral-900">Autonomous Agent Pipeline</h2>
            <p className="text-xs text-neutral-500">7-Stage Directed Acyclic Graph (DAG)</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="text-neutral-400 hover:text-neutral-800 p-1 rounded hover:bg-neutral-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress & Controls */}
      <div className="p-4 bg-neutral-50/40 border-b border-neutral-100 space-y-3">
        <div className="flex items-center justify-between text-xs font-mono">
          <span className="text-neutral-500">Pipeline Status</span>
          <span className={isProcessing ? 'text-indigo-600 font-semibold animate-pulse' : 'text-emerald-600 font-semibold'}>
            {isProcessing ? 'Processing Multi-Agent DAG...' : 'Pipeline Ready'}
          </span>
        </div>

        {/* Overall Progress Bar */}
        <div className="space-y-1">
          <div className="w-full bg-neutral-100 h-2 rounded-full overflow-hidden border border-neutral-200/60">
            <div
              className="bg-indigo-600 h-full transition-all duration-300"
              style={{ width: `${currentProject?.pipelineStatus.overallProgress || 0}%` }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
            <span>Progress: {currentProject?.pipelineStatus.overallProgress || 0}%</span>
            <span>Target SLA: &lt; 30 sec</span>
          </div>
        </div>

        {/* Run Full Pipeline Action */}
        <button
          onClick={onRunPipeline}
          disabled={isProcessing || !currentProject}
          className="w-full py-2 bg-neutral-900 hover:bg-black text-white font-medium text-xs rounded-md shadow-2xs border border-neutral-800 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
        >
          {isProcessing ? (
            <>
              <RotateCw className="w-3.5 h-3.5 animate-spin text-white" />
              <span>Executing Autonomous Pipeline...</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 text-white fill-white" />
              <span>Run Full Autonomous 7-Agent Pipeline</span>
            </>
          )}
        </button>
      </div>

      {/* Agent Roster List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {AGENT_ROSTER.map((agent) => {
          const Icon = agentIconMap[agent.id];
          const stepData: AgentStep | undefined = currentProject?.agentSteps?.[agent.id];
          const status = stepData?.status || 'idle';
          const isExpanded = expandedAgent === agent.id;

          return (
            <div
              key={agent.id}
              className={`bg-white border rounded-lg transition-all overflow-hidden ${
                status === 'running'
                  ? 'border-indigo-400 bg-indigo-50/20 shadow-2xs'
                  : status === 'completed'
                  ? 'border-neutral-200 hover:border-neutral-300'
                  : 'border-neutral-200/60 opacity-80'
              }`}
            >
              {/* Agent Card Header */}
              <div className="p-3.5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded ${
                    status === 'completed' ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' :
                    status === 'running' ? 'bg-indigo-50 text-indigo-600 border border-indigo-200 animate-pulse' :
                    'bg-neutral-100 text-neutral-500'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="text-xs font-semibold text-neutral-900">{agent.name}</h4>
                      <span className="text-[10px] font-mono text-neutral-400">
                        {stepData?.executionTimeMs ? `${(stepData.executionTimeMs / 1000).toFixed(1)}s` : ''}
                      </span>
                    </div>
                    <p className="text-[11px] text-neutral-500">{agent.role}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  {/* Status Badge */}
                  {status === 'completed' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 mr-1" /> Done
                    </span>
                  )}
                  {status === 'running' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 animate-pulse">
                      <Clock className="w-3 h-3 mr-1 animate-spin" /> Running
                    </span>
                  )}
                  {status === 'idle' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono bg-neutral-100 text-neutral-500 border border-neutral-200">
                      Idle
                    </span>
                  )}

                  {/* Single rerun button */}
                  <button
                    onClick={() => onRunSingleAgent(agent.id)}
                    disabled={isProcessing}
                    title="Rerun agent step"
                    className="p-1 text-neutral-400 hover:text-neutral-800 bg-neutral-50 hover:bg-neutral-100 rounded border border-neutral-200 transition-colors disabled:opacity-40"
                  >
                    <RotateCw className="w-3 h-3" />
                  </button>

                  {/* Expand logs toggle */}
                  <button
                    onClick={() => setExpandedAgent(isExpanded ? null : agent.id)}
                    className="p-1 text-neutral-400 hover:text-neutral-800"
                  >
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Expandable Logs & Summary */}
              {isExpanded && (
                <div className="p-3 border-t border-neutral-100 bg-neutral-50/60 text-xs space-y-2">
                  {stepData?.outputSummary && (
                    <div className="p-2 bg-white rounded border border-neutral-200 text-neutral-700">
                      <span className="font-mono text-[10px] text-neutral-400 block uppercase">Agent Output Summary:</span>
                      {stepData.outputSummary}
                    </div>
                  )}

                  <div className="space-y-1 font-mono text-[11px]">
                    <span className="text-neutral-500 text-[10px] flex items-center gap-1 font-medium">
                      <Terminal className="w-3 h-3" /> Execution Logs:
                    </span>
                    <div className="bg-neutral-900 rounded p-2 text-neutral-200 max-h-36 overflow-y-auto space-y-1 text-[10px]">
                      {stepData?.logs && stepData.logs.length > 0 ? (
                        stepData.logs.map((log, idx) => (
                          <div key={idx} className="flex items-start space-x-1.5">
                            <span className="text-neutral-500 shrink-0">&gt;</span>
                            <span>{log}</span>
                          </div>
                        ))
                      ) : (
                        <div className="text-neutral-500 italic">No execution logs captured yet.</div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
