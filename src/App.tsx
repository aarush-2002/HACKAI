/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { LandingHero } from './components/LandingHero';
import { NewProjectModal } from './components/NewProjectModal';
import { PipelineDrawer } from './components/PipelineDrawer';
import { CommandPalette } from './components/CommandPalette';

// Tab views
import { OverviewTab } from './components/tabs/OverviewTab';
import { ResearchTab } from './components/tabs/ResearchTab';
import { InnovationTab } from './components/tabs/InnovationTab';
import { ArchitectureTab } from './components/tabs/ArchitectureTab';
import { DeveloperTab } from './components/tabs/DeveloperTab';
import { JudgeTab } from './components/tabs/JudgeTab';
import { PresentationTab } from './components/tabs/PresentationTab';
import { ExportsTab } from './components/tabs/ExportsTab';

// Data & Services
import { HackathonProject, AgentType, AgentStep } from './types';
import { SAMPLE_HACKATHONS } from './data/sampleHackathons';
import { runAgentStepApi, createInitialAgentSteps, AGENT_ROSTER } from './services/agentPipelineService';

export default function App() {
  const [projects, setProjects] = useState<HackathonProject[]>(() => {
    const saved = localStorage.getItem('hackai_projects_v1');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { /* ignore */ }
    }
    return SAMPLE_HACKATHONS;
  });

  const [currentProjectId, setCurrentProjectId] = useState<string | null>(() => {
    return projects[0]?.id || null;
  });

  const [activeTab, setActiveTab] = useState<string>('overview');
  const [isNewProjectModalOpen, setIsNewProjectModalOpen] = useState<boolean>(false);
  const [isPipelineDrawerOpen, setIsPipelineDrawerOpen] = useState<boolean>(false);
  const [isCmdKOpen, setIsCmdKOpen] = useState<boolean>(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isProcessingPipeline, setIsProcessingPipeline] = useState<boolean>(false);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('hackai_projects_v1', JSON.stringify(projects));
  }, [projects]);

  const currentProject = projects.find((p) => p.id === currentProjectId) || null;

  // Select Sample Project
  const handleSelectSample = (sampleId: string) => {
    const found = projects.find((p) => p.id === sampleId);
    if (found) {
      setCurrentProjectId(found.id);
      setActiveTab('overview');
    } else {
      const sample = SAMPLE_HACKATHONS.find((s) => s.id === sampleId);
      if (sample) {
        setProjects((prev) => [sample, ...prev]);
        setCurrentProjectId(sample.id);
        setActiveTab('overview');
      }
    }
  };

  // Create new project and start 7-agent pipeline
  const handleCreateProject = (name: string, rawInput: string, rulesInput?: string, criteriaInput?: string) => {
    const newId = `project-${Date.now()}`;
    const newProject: HackathonProject = {
      id: newId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      name,
      rawInput,
      rulesInput,
      criteriaInput,
      pipelineStatus: {
        currentStep: 'planner',
        overallProgress: 0,
        isProcessing: true,
      },
      agentSteps: createInitialAgentSteps()
    };

    setProjects((prev) => [newProject, ...prev]);
    setCurrentProjectId(newId);
    setActiveTab('overview');
    setIsPipelineDrawerOpen(true);

    // Launch full multi-agent pipeline
    runFullPipeline(newProject);
  };

  // Run full 7-agent pipeline sequentially
  const runFullPipeline = async (targetProject: HackathonProject) => {
    if (isProcessingPipeline) return;
    setIsProcessingPipeline(true);

    let updatedProject = { ...targetProject };
    const agentTypes: AgentType[] = ['planner', 'research', 'innovation', 'architecture', 'developer', 'judge', 'pitch'];

    for (let i = 0; i < agentTypes.length; i++) {
      const agentType = agentTypes[i];
      const progressPercent = Math.round(((i + 1) / agentTypes.length) * 100);

      // Update state: Set step to running
      updatedProject = {
        ...updatedProject,
        pipelineStatus: {
          currentStep: agentType,
          overallProgress: Math.round((i / agentTypes.length) * 100),
          isProcessing: true
        },
        agentSteps: {
          ...updatedProject.agentSteps,
          [agentType]: {
            ...updatedProject.agentSteps[agentType],
            status: 'running',
            logs: [`Executing ${agentType} agent with Gemini 3 server-side model...`]
          }
        }
      };
      updateProjectInState(updatedProject);

      const startTime = Date.now();

      // Call API or fallback
      const apiResult = await runAgentStepApi(
        agentType,
        updatedProject.rawInput,
        updatedProject.rulesInput,
        updatedProject.criteriaInput,
        updatedProject
      );

      const executionTimeMs = Date.now() - startTime;
      const stepData = apiResult?.data || {};

      // Map generated outputs onto project properties
      if (agentType === 'planner') updatedProject.problemSummary = stepData;
      else if (agentType === 'research') updatedProject.researchData = stepData;
      else if (agentType === 'innovation') updatedProject.innovationData = stepData;
      else if (agentType === 'architecture') updatedProject.architectureData = stepData;
      else if (agentType === 'developer') updatedProject.developerData = stepData;
      else if (agentType === 'judge') updatedProject.judgeData = stepData;
      else if (agentType === 'pitch') updatedProject.pitchData = stepData;

      // Update state: Set step to completed
      updatedProject = {
        ...updatedProject,
        pipelineStatus: {
          currentStep: agentType,
          overallProgress: progressPercent,
          isProcessing: i < agentTypes.length - 1
        },
        agentSteps: {
          ...updatedProject.agentSteps,
          [agentType]: {
            ...updatedProject.agentSteps[agentType],
            status: 'completed',
            executionTimeMs,
            logs: [
              `Initiated ${agentType} context compilation...`,
              `Processed prompt schemas via server-side Gemini endpoint...`,
              `Agent ${agentType} step completed successfully in ${(executionTimeMs / 1000).toFixed(1)}s.`
            ],
            outputSummary: `Generated output for ${agentType}.`
          }
        }
      };
      updateProjectInState(updatedProject);
    }

    setIsProcessingPipeline(false);
  };

  // Run single agent step rerun
  const handleRunSingleAgent = async (agentType: AgentType) => {
    if (!currentProject || isProcessingPipeline) return;
    setIsProcessingPipeline(true);

    let updatedProject = {
      ...currentProject,
      agentSteps: {
        ...currentProject.agentSteps,
        [agentType]: {
          ...currentProject.agentSteps[agentType],
          status: 'running',
          logs: [`Rerunning ${agentType} agent...`]
        }
      }
    };
    updateProjectInState(updatedProject);

    const startTime = Date.now();
    const apiResult = await runAgentStepApi(
      agentType,
      updatedProject.rawInput,
      updatedProject.rulesInput,
      updatedProject.criteriaInput,
      updatedProject
    );

    const executionTimeMs = Date.now() - startTime;
    const stepData = apiResult?.data || {};

    if (agentType === 'planner') updatedProject.problemSummary = stepData;
    else if (agentType === 'research') updatedProject.researchData = stepData;
    else if (agentType === 'innovation') updatedProject.innovationData = stepData;
    else if (agentType === 'architecture') updatedProject.architectureData = stepData;
    else if (agentType === 'developer') updatedProject.developerData = stepData;
    else if (agentType === 'judge') updatedProject.judgeData = stepData;
    else if (agentType === 'pitch') updatedProject.pitchData = stepData;

    updatedProject = {
      ...updatedProject,
      agentSteps: {
        ...updatedProject.agentSteps,
        [agentType]: {
          ...updatedProject.agentSteps[agentType],
          status: 'completed',
          executionTimeMs,
          logs: [`Rerun completed in ${(executionTimeMs / 1000).toFixed(1)}s.`],
          outputSummary: `Rerun updated output for ${agentType}.`
        }
      }
    };

    updateProjectInState(updatedProject);
    setIsProcessingPipeline(false);
  };

  const updateProjectInState = (proj: HackathonProject) => {
    setProjects((prev) => prev.map((p) => (p.id === proj.id ? proj : p)));
  };

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
      {/* Header Bar */}
      <Header
        currentProject={currentProject}
        projects={projects}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
        onSelectProject={(p) => setCurrentProjectId(p.id)}
        onOpenCmdK={() => setIsCmdKOpen(true)}
        onTogglePipelineDrawer={() => setIsPipelineDrawerOpen(!isPipelineDrawerOpen)}
        isPipelineRunning={isProcessingPipeline}
      />

      {/* Main Container */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          projects={projects}
          currentProject={currentProject}
          onSelectProject={(p) => setCurrentProjectId(p.id)}
          onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
          onTogglePipelineDrawer={() => setIsPipelineDrawerOpen(!isPipelineDrawerOpen)}
          isCollapsed={isSidebarCollapsed}
          onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        />

        {/* Active Workspace View */}
        <main className="flex-1 overflow-y-auto bg-stone-950 p-4 sm:p-6 md:p-8">
          {currentProject ? (
            <div className="max-w-[1500px] mx-auto">
              {activeTab === 'overview' && <OverviewTab project={currentProject} />}
              {activeTab === 'research' && <ResearchTab project={currentProject} />}
              {activeTab === 'innovation' && <InnovationTab project={currentProject} />}
              {activeTab === 'architecture' && <ArchitectureTab project={currentProject} />}
              {activeTab === 'developer' && <DeveloperTab project={currentProject} />}
              {activeTab === 'judge' && <JudgeTab project={currentProject} />}
              {activeTab === 'presentation' && <PresentationTab project={currentProject} />}
              {activeTab === 'exports' && <ExportsTab project={currentProject} />}
            </div>
          ) : (
            <LandingHero
              onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
              onSelectSample={handleSelectSample}
              samples={projects}
            />
          )}
        </main>
      </div>

      {/* Pipeline Status Drawer */}
      <PipelineDrawer
        isOpen={isPipelineDrawerOpen}
        onClose={() => setIsPipelineDrawerOpen(false)}
        currentProject={currentProject}
        onRunPipeline={() => currentProject && runFullPipeline(currentProject)}
        onRunSingleAgent={handleRunSingleAgent}
        isProcessing={isProcessingPipeline}
      />

      {/* New Project Upload Modal */}
      <NewProjectModal
        isOpen={isNewProjectModalOpen}
        onClose={() => setIsNewProjectModalOpen(false)}
        onCreateProject={handleCreateProject}
        onSelectSample={handleSelectSample}
        samples={projects}
      />

      {/* Command Palette Modal */}
      <CommandPalette
        isOpen={isCmdKOpen}
        onClose={() => setIsCmdKOpen(false)}
        setActiveTab={setActiveTab}
        onOpenNewProjectModal={() => setIsNewProjectModalOpen(true)}
        onRunPipeline={() => currentProject && runFullPipeline(currentProject)}
      />
    </div>
  );
}
