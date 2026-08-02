export type AgentType = 
  | 'planner' 
  | 'research' 
  | 'innovation' 
  | 'architecture' 
  | 'developer' 
  | 'judge' 
  | 'pitch';

export type AgentStatus = 'idle' | 'running' | 'completed' | 'error';

export interface AgentStep {
  id: AgentType;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  executionTimeMs?: number;
  logs: string[];
  outputSummary?: string;
}

export interface ProblemSummary {
  title: string;
  originalStatement: string;
  coreProblem: string;
  targetAudience: string[];
  keyConstraints: string[];
  evaluationCriteria: {
    criterion: string;
    weight: number; // e.g. 25 (%)
    description: string;
  }[];
  milestones: {
    phase: string;
    timeframe: string;
    deliverable: string;
  }[];
}

export interface CompetitorItem {
  name: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  marketGap: string;
}

export interface ResearchPaper {
  title: string;
  authors: string;
  year: number;
  relevance: string;
  keyInsight: string;
  url?: string;
}

export interface ResearchData {
  marketContext: string;
  competitors: CompetitorItem[];
  academicPapers: ResearchPaper[];
  marketGaps: string[];
  userPainPoints: string[];
}

export interface InnovationFeature {
  id: string;
  title: string;
  description: string;
  type: 'core' | 'blue-ocean' | 'unfair-advantage';
  impact: 'high' | 'medium';
  feasibility: 'high' | 'medium';
}

export interface InnovationData {
  tagline: string;
  valueProposition: string;
  unfairAdvantage: string;
  keyFeatures: InnovationFeature[];
  secretSauce: string;
}

export interface TechStackItem {
  layer: 'Frontend' | 'Backend' | 'AI / LLM' | 'Database' | 'Infrastructure' | 'DevOps';
  technology: string;
  reason: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  type: 'client' | 'api' | 'agent' | 'database' | 'external';
  description: string;
  technologies: string[];
}

export interface ArchitectureData {
  overview: string;
  techStack: TechStackItem[];
  nodes: ArchitectureNode[];
  dataFlow: string[];
  folderStructure: {
    path: string;
    type: 'folder' | 'file';
    description: string;
  }[];
}

export interface RoadmapStep {
  stepNumber: number;
  title: string;
  durationMinutes: number;
  category: 'Setup' | 'Core Backend' | 'Frontend UI' | 'AI Integration' | 'Polishing';
  tasks: string[];
}

export interface DeveloperData {
  readmeMarkdown: string;
  installationCommands: string[];
  envVariables: string[];
  roadmap: RoadmapStep[];
}

export interface JudgeScoreItem {
  category: 'Innovation' | 'Technical Depth' | 'Scalability' | 'Presentation' | 'Business' | 'Execution';
  score: number; // 1-10
  feedback: string;
  suggestions: string[];
}

export interface JudgeQA {
  question: string;
  recommendedAnswer: string;
  category: 'technical' | 'business' | 'scalability' | 'general';
}

export interface JudgeData {
  overallScore: number; // e.g. 9.2
  winningProbabilityPercentage: number; // 1-100
  scoringBreakdown: JudgeScoreItem[];
  criticalFeedback: string[];
  judgeQuestions: JudgeQA[];
  riskMatrix: {
    risk: string;
    severity: 'High' | 'Medium' | 'Low';
    mitigation: string;
  }[];
}

export interface PitchSlide {
  slideNumber: number;
  title: string;
  subtitle: string;
  bulletPoints: string[];
  visualContent: string;
  speakerNotes: string;
}

export interface PitchData {
  title: string;
  tagline: string;
  slides: PitchSlide[];
  demoScript: {
    timestamp: string;
    action: string;
    spokenText: string;
  }[];
  businessModel: {
    targetMarket: string;
    monetization: string;
    goToMarket: string;
  };
}

export interface HackathonProject {
  id: string;
  createdAt: string;
  updatedAt: string;
  name: string;
  organizerName?: string;
  rawInput: string;
  rulesInput?: string;
  criteriaInput?: string;
  pipelineStatus: {
    currentStep: AgentType;
    overallProgress: number; // 0 - 100
    isProcessing: boolean;
  };
  agentSteps: Record<AgentType, AgentStep>;
  problemSummary?: ProblemSummary;
  researchData?: ResearchData;
  innovationData?: InnovationData;
  architectureData?: ArchitectureData;
  developerData?: DeveloperData;
  judgeData?: JudgeData;
  pitchData?: PitchData;
}
