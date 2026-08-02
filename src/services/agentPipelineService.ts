import { HackathonProject, AgentType, AgentStep } from '../types';

export const AGENT_ROSTER: { id: AgentType; name: string; role: string; description: string }[] = [
  {
    id: 'planner',
    name: 'Planner Agent',
    role: 'Problem Deconstruction & Scope Engineering',
    description: 'Deconstructs challenge specifications, extracts constraints, and formulates milestone deliverables.'
  },
  {
    id: 'research',
    name: 'Research & Competitor Agent',
    role: 'Market Intelligence & Academic Review',
    description: 'Scours competitor landscapes, identifies market gaps, and cites foundational AI papers.'
  },
  {
    id: 'innovation',
    name: 'Innovation Agent',
    role: 'Product Strategy & Unfair Advantage',
    description: 'Brainstorms blue-ocean feature sets, high-impact value props, and defensible tech differentiators.'
  },
  {
    id: 'architecture',
    name: 'Architecture Agent',
    role: 'System Design & Tech Stack Engineering',
    description: 'Designs node data-flow graphs, component hierarchies, and server/client boundary architecture.'
  },
  {
    id: 'developer',
    name: 'Developer Agent',
    role: 'Code Blueprint & README Generator',
    description: 'Constructs comprehensive README documentation, environment setup, and execution roadmaps.'
  },
  {
    id: 'judge',
    name: 'Judge Simulator Agent',
    role: 'Rigorous Evaluation & QA Defense',
    description: 'Evaluates project against criteria, calculates winning probability %, and simulates tough Q&A.'
  },
  {
    id: 'pitch',
    name: 'Pitch & Presentation Agent',
    role: 'Executive Storytelling & Demo Scripting',
    description: 'Generates structured 10-slide pitch presentation, speaker notes, and timed video demo script.'
  }
];

export async function runAgentStepApi(
  agentType: AgentType,
  rawInput: string,
  rulesInput?: string,
  criteriaInput?: string,
  projectContext?: Partial<HackathonProject>
) {
  try {
    const res = await fetch('/api/hackai/run-agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ agentType, rawInput, rulesInput, criteriaInput, projectContext }),
    });

    if (!res.ok) {
      throw new Error(`Server returned HTTP ${res.status}`);
    }

    const json = await res.json();
    return json;
  } catch (err: any) {
    console.warn(`[Agent Pipeline] API call failed for ${agentType}, falling back to local orchestrator:`, err);
    return null;
  }
}

export function createInitialAgentSteps(): Record<AgentType, AgentStep> {
  const steps: any = {};
  AGENT_ROSTER.forEach((agent) => {
    steps[agent.id] = {
      id: agent.id,
      name: agent.name,
      role: agent.role,
      description: agent.description,
      status: 'idle',
      logs: []
    };
  });
  return steps;
}
