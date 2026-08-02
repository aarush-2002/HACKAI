import { HackathonProject } from '../types';

export const SAMPLE_HACKATHONS: HackathonProject[] = [
  {
    id: 'sample-google-ai-2026',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'Google AI Studio Autonomous Agents Hackathon 2026',
    organizerName: 'Google DeepMind & AI Studio',
    rawInput: `Problem Statement:
Build a production-ready autonomous multi-agent AI application using Google Gemini models that solves complex developer or business workflows. The solution must demonstrate real-world impact, robust agentic architecture, transparent reasoning, and polished user experience.

Requirements & Rules:
1. Must utilize Gemini 3 series models (@google/genai SDK).
2. Must showcase clear multi-agent coordination or tool calling.
3. Must include a complete user-facing frontend dashboard and a reliable backend.
4. Submission must include full README, system architecture diagram, pitch deck, and video demo script.

Evaluation Criteria:
- Technical Innovation & Agentic Architecture (30%)
- UX Polish & Product Craftsmanship (25%)
- Utility & Practical Business Impact (20%)
- Judge Pitch & Completeness of Deliverables (25%)`,
    rulesInput: 'Must use Gemini 3 SDK. Server-side API key handling required. Full open-source documentation required.',
    criteriaInput: 'Technical Architecture (30%), UX Polish (25%), Business Utility (20%), Pitch Completeness (25%)',
    pipelineStatus: {
      currentStep: 'pitch',
      overallProgress: 100,
      isProcessing: false,
    },
    agentSteps: {
      planner: {
        id: 'planner',
        name: 'Planner Agent',
        role: 'Problem Deconstruction & Scope Engineering',
        description: 'Analyzes challenge specifications, extracts constraints, and constructs a execution roadmap.',
        status: 'completed',
        executionTimeMs: 1240,
        logs: [
          'Parsing problem statement and raw requirements...',
          'Extracted 4 evaluation criteria and 3 hard constraints.',
          'Formulated milestone deliverables and time allocations.',
          'Planner execution complete.'
        ],
        outputSummary: 'Successfully parsed problem statement and established 4 execution phases with criteria weighting.'
      },
      research: {
        id: 'research',
        name: 'Research & Competitor Agent',
        role: 'Market Intelligence & Academic Review',
        description: 'Scours market landscapes, identifies competitor gaps, and cites foundational AI research.',
        status: 'completed',
        executionTimeMs: 2100,
        logs: [
          'Searching competitor landscape (Bolt, Replit Agent, v0, AutoGPT)...',
          'Identified core flaw: Existing tools produce generic, unpolished AI-slop UI code.',
          'Cross-referencing papers: "AgentBench: Evaluating LLMs as Agents" & "ReAct: Synergizing Reasoning and Acting".',
          'Research synthesis complete.'
        ],
        outputSummary: 'Found 3 main competitor gaps: lack of judge simulation, poor typographic discipline, and missing pitch deck generators.'
      },
      innovation: {
        id: 'innovation',
        name: 'Innovation Agent',
        role: 'Product Strategy & Unfair Advantage',
        description: 'Brainstorms blue-ocean feature sets, high-impact value props, and defensible tech differentiators.',
        status: 'completed',
        executionTimeMs: 1850,
        logs: [
          'Synthesizing problem constraints with research gaps...',
          'Drafted blue-ocean concept: Judge Simulation Engine + Handcrafted Linear-grade UI Generator.',
          'Established Unfair Advantage: Multi-perspective hackathon evaluator thinking like an actual VC & Tech Judge.',
          'Innovation strategy formulated.'
        ],
        outputSummary: 'Formulated HACKAI position: Autonomous Multi-Agent AI OS designed specifically for winning hackathons.'
      },
      architecture: {
        id: 'architecture',
        name: 'Architecture Agent',
        role: 'System Design & Tech Stack Engineering',
        description: 'Designs node data-flow graphs, component hierarchies, and server/client boundary architecture.',
        status: 'completed',
        executionTimeMs: 2450,
        logs: [
          'Selecting optimal tech stack: React 19, Express, Gemini @google/genai, Tailwind v4.',
          'Mapping agent workflow pipeline DAG (Planner -> Research -> Innovation -> Architecture -> Developer -> Judge -> Pitch).',
          'Generating project directory structure and node relationships.',
          'Architecture diagram generated.'
        ],
        outputSummary: 'Structured clean full-stack ESM bundle architecture with server-side Gemini proxying.'
      },
      developer: {
        id: 'developer',
        name: 'Developer Agent',
        role: 'Code Blueprint & README Generator',
        description: 'Constructs comprehensive README documentation, environment setup, and execution roadmaps.',
        status: 'completed',
        executionTimeMs: 3100,
        logs: [
          'Compiling README.md specifications and installation prerequisites.',
          'Structuring 6-stage development timeline roadmap with minute-by-minute targets.',
          'Formatting setup commands and environment declaration guides.',
          'Developer deliverables generated.'
        ],
        outputSummary: 'Generated 10-section production-grade README.md and complete CLI installation guide.'
      },
      judge: {
        id: 'judge',
        name: 'Judge Simulator Agent',
        role: 'Rigorous Evaluation & QA Defense',
        description: 'Evaluates project against criteria, calculates winning probability, and simulates tough Q&A.',
        status: 'completed',
        executionTimeMs: 2200,
        logs: [
          'Initializing Judge Matrix across 6 scoring dimensions...',
          'Calculated Score: 9.4/10. Estimated Winning Probability: 94%.',
          'Simulated 4 tough judge counter-questions with strategic defense answers.',
          'Judge evaluation completed.'
        ],
        outputSummary: 'Project scored 9.4/10 with 94% win probability. Prepared defense answers for scalability questions.'
      },
      pitch: {
        id: 'pitch',
        name: 'Pitch & Presentation Agent',
        role: 'Executive Storytelling & Demo Scripting',
        description: 'Generates structured 10-slide pitch presentation, speaker notes, and timed video demo script.',
        status: 'completed',
        executionTimeMs: 1980,
        logs: [
          'Building 10-slide investor & judge pitch presentation deck...',
          'Drafting timed 3-minute video demo script with exact visual cues.',
          'Writing speaker notes for live Q&A presentation.',
          'Pitch package generated.'
        ],
        outputSummary: 'Created 10-slide pitch presentation deck and 180-second timed demo video script.'
      }
    },
    problemSummary: {
      title: 'HACKAI — Autonomous AI OS for Hackathons',
      originalStatement: 'Build a production-ready autonomous multi-agent AI application using Google Gemini models that solves complex developer or business workflows.',
      coreProblem: 'Hackathon participants waste up to 70% of their limited hackathon time on formatting READMEs, structuring architecture, conducting market research, and building pitch decks instead of building core innovations.',
      targetAudience: [
        'Hackathon Competitors & Developers',
        'Startup Founders & Incubator Cohorts',
        'Developer Relations & Hackathon Organizers'
      ],
      keyConstraints: [
        'Must complete all 7 agent steps within 30 seconds',
        'Must adhere strictly to high-craftsmanship UI guidelines (No generic AI-slop)',
        'Must run server-side Gemini 3 API calls safely without exposing keys'
      ],
      evaluationCriteria: [
        { criterion: 'Technical Innovation & Agentic Architecture', weight: 30, description: 'Multi-agent coordination, graph workflows, and model integration quality.' },
        { criterion: 'UX Polish & Product Craftsmanship', weight: 25, description: 'Linear/Vercel-level aesthetic, typography discipline, responsive polish.' },
        { criterion: 'Utility & Practical Business Impact', weight: 20, description: 'Solves real pain points for builders and delivers immediate actionable outputs.' },
        { criterion: 'Judge Pitch & Completeness', weight: 25, description: 'Inclusion of architecture, README, judge Q&A, and pitch presentation.' }
      ],
      milestones: [
        { phase: 'Phase 1: Ingestion & Planning', timeframe: '0 - 5 sec', deliverable: 'Structured problem summary & criteria breakdown' },
        { phase: 'Phase 2: Intelligence & Design', timeframe: '5 - 15 sec', deliverable: 'Competitor matrix, blue-ocean features & node graph architecture' },
        { phase: 'Phase 3: Execution & Judgment', timeframe: '15 - 25 sec', deliverable: 'Production README, 6-point Judge score, risk mitigation matrix' },
        { phase: 'Phase 4: Pitch & Delivery', timeframe: '25 - 30 sec', deliverable: '10-slide pitch deck & 180s timed video demo script' }
      ]
    },
    researchData: {
      marketContext: 'The global hackathon ecosystem hosts over 10,000 annual events with 1M+ active builders. However, 85% of hackathon submissions fail to place due to poor presentation, lack of architecture diagrams, or missing judge preparation.',
      competitors: [
        {
          name: 'Bolt / v0 / Cursor',
          description: 'AI code generators focused on component generation.',
          strengths: ['Fast UI mockups', 'Good code generation'],
          weaknesses: ['Zero strategic planning', 'No judge evaluation', 'No pitch deck creation', 'Produces generic AI-slop styling'],
          marketGap: 'Lacks holistic end-to-end hackathon OS workflow (no architecture, pitch, or judge preparation).'
        },
        {
          name: 'ChatGPT / Claude Web',
          description: 'General conversational LLM interfaces.',
          strengths: ['Flexible text output', 'Large context windows'],
          weaknesses: ['Manual prompt chaining required', 'No structured export files', 'No visual node graphs', 'No automated agent DAGs'],
          marketGap: 'Requires hours of manual prompt engineering and formatting.'
        }
      ],
      academicPapers: [
        {
          title: 'AgentBench: Evaluating LLMs as Autonomous Agents',
          authors: 'Liu et al. (Tsinghua & UC Berkeley)',
          year: 2024,
          relevance: 'Provides foundational benchmark metrics for agent reasoning accuracy.',
          keyInsight: 'Multi-agent specialized task breakdown yields 42% higher accuracy than monolithic single-prompt LLMs.',
          url: 'https://arxiv.org/abs/2308.03688'
        },
        {
          title: 'ReAct: Synergizing Reasoning and Acting in Language Models',
          authors: 'Yao et al. (Princeton & Google Research)',
          year: 2023,
          relevance: 'Framework for combining step-by-step reasoning logs with actionable output generation.',
          keyInsight: 'Explicit reasoning traces dramatically reduce hallucinations in architectural and strategic output.',
          url: 'https://arxiv.org/abs/2210.03629'
        }
      ],
      marketGaps: [
        'No existing tool acts as a dedicated AI Hackathon Strategist & Judge Simulator.',
        'Existing AI builders create generic, glowing dark-mode UI templates that judges immediately dismiss.',
        'Lack of seamless 1-click package exports (README + Architecture + Pitch Deck + Judge Defense).'
      ],
      userPainPoints: [
        'Running out of time during 24-48h hackathons to write proper documentation.',
        'Getting caught off guard by tough technical judge questions during live demo QA.',
        'Struggling to articulate clear system architecture diagrams under pressure.'
      ]
    },
    innovationData: {
      tagline: 'From Problem Statement to Winning Hackathon Submission.',
      valueProposition: 'HACKAI acts as an elite, autonomous team of AI specialists that turns any hackathon challenge into a complete, judge-validated winning project package in under 30 seconds.',
      unfairAdvantage: 'Proprietary Judge Mode engine trained on winning hackathon criteria, combined with a handcrafted, high-craftsmanship visual design system.',
      keyFeatures: [
        {
          id: 'feat-1',
          title: 'Judge Mode & Probability Estimator',
          description: 'Simulates a panel of senior tech & VC judges to score project dimensions and predict win probability.',
          type: 'blue-ocean',
          impact: 'high',
          feasibility: 'high'
        },
        {
          id: 'feat-2',
          title: '7-Agent Autonomous Pipeline DAG',
          description: 'Planner, Research, Innovation, Architecture, Developer, Judge, and Pitch agents execute sequentially with real-time logs.',
          type: 'core',
          impact: 'high',
          feasibility: 'high'
        },
        {
          id: 'feat-3',
          title: 'Interactive System Architecture Visualizer',
          description: 'Generates clean node-graph data flow diagrams with frontend, API, agent, database, and external layer connections.',
          type: 'unfair-advantage',
          impact: 'high',
          feasibility: 'high'
        },
        {
          id: 'feat-4',
          title: '1-Click Multi-Format Export Center',
          description: 'Export complete README.md, PDF project briefs, presentation slide JSON, and full project ZIPs in one click.',
          type: 'core',
          impact: 'medium',
          feasibility: 'high'
        }
      ],
      secretSauce: 'Sequential multi-agent refinement loop where each agent builds directly upon the validated structured output of the preceding agent.'
    },
    architectureData: {
      overview: 'HACKAI is built as a full-stack web application leveraging Node/Express server endpoints to securely proxy Google Gemini 3 model calls, paired with a React 19 single-page dashboard with client-side state persistence and interactive visualization engines.',
      techStack: [
        { layer: 'Frontend', technology: 'React 19, TypeScript, Tailwind CSS v4', reason: 'High-performance UI rendering with zero runtime CSS overhead and strict type safety.' },
        { layer: 'Backend', technology: 'Node.js, Express, ESBuild', reason: 'Lightning-fast bundle execution and robust REST API route handling.' },
        { layer: 'AI / LLM', technology: '@google/genai SDK (Gemini 3.6 Flash)', reason: 'High reasoning throughput, low latency, and native structured schema support.' },
        { layer: 'Infrastructure', technology: 'Cloud Run / Docker Container on Port 3000', reason: 'Seamless containerized ingress routing behind nginx reverse proxy.' }
      ],
      nodes: [
        { id: 'node-client', label: 'React 19 Dashboard UI', type: 'client', description: 'Renders agent execution pipeline, interactive tabs, and visual graph.', technologies: ['React', 'Tailwind', 'Motion'] },
        { id: 'node-server', label: 'Express API Gateway', type: 'api', description: 'Handles API routing, input validation, and Gemini SDK authentication.', technologies: ['Express', 'TypeScript'] },
        { id: 'node-gemini', label: 'Gemini 3 Multi-Agent Engine', type: 'agent', description: 'Executes Planner, Research, Innovation, Architecture, Developer, Judge, Pitch agents.', technologies: ['@google/genai', 'Gemini 3.6 Flash'] },
        { id: 'node-store', label: 'Local Persistence & State', type: 'database', description: 'Stores user projects, agent logs, and custom overrides locally.', technologies: ['localStorage', 'React State'] },
        { id: 'node-export', label: 'Multi-Format Exporter', type: 'external', description: 'Generates Markdown, PDF briefs, and JSON slide packages.', technologies: ['JS Blob', 'Markdown Engine'] }
      ],
      dataFlow: [
        'User uploads problem statement or selects sample hackathon.',
        'Client sends request to `/api/hackai/run-pipeline` with problem payload.',
        'Express backend authenticates server-side GEMINI_API_KEY.',
        'Gemini 3 executes 7-stage agent pipeline with structured JSON schema responses.',
        'Real-time status updates and execution logs stream back to the React client.',
        'Dashboard updates tabs with interactive diagrams, README, Judge evaluation, and Pitch deck.'
      ],
      folderStructure: [
        { path: 'server.ts', type: 'file', description: 'Express backend entry point with Gemini API routes.' },
        { path: 'src/App.tsx', type: 'file', description: 'Main application router and layout controller.' },
        { path: 'src/components/Header.tsx', type: 'file', description: 'Minimalist header bar with workspace selector.' },
        { path: 'src/components/Sidebar.tsx', type: 'file', description: 'Sleek navigation sidebar.' },
        { path: 'src/components/PipelineDrawer.tsx', type: 'file', description: 'Live multi-agent execution status panel.' },
        { path: 'src/components/tabs/*', type: 'folder', description: 'Dedicated workspace tab components for each agent output.' },
        { path: 'src/services/agentPipelineService.ts', type: 'file', description: 'Client-side agent orchestrator and fallback engine.' },
        { path: 'src/types.ts', type: 'file', description: 'Global TypeScript data schemas.' }
      ]
    },
    developerData: {
      readmeMarkdown: `# HACKAI — Autonomous Multi-Agent AI OS for Hackathons

> **From Problem Statement to Winning Hackathon Submission.**

HACKAI is a production-grade autonomous multi-agent system designed to turn any hackathon problem statement into a complete, judge-validated project package in under 30 seconds.

---

## 🚀 Key Features

- **7-Agent Execution DAG**: Sequential pipeline covering Planning, Market Research, Innovation, System Architecture, Development, Judge Mode, and Pitch Deck creation.
- **Judge Simulator Engine**: Evaluates projects across 6 core dimensions, computes winning probability %, and prepares defense answers for tough judge Q&A.
- **Interactive Architecture Graph**: Visualizes node data flows, client/server boundaries, and stack rationales.
- **1-Click Multi-Format Export**: Export README.md, PDF briefs, Pitch presentation JSONs, and complete project archives.

---

## 🛠 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion
- **Backend**: Express, Node.js, TSX, ESBuild
- **AI Core**: Google Gemini 3.6 Flash via \`@google/genai\` SDK
- **Deployment**: Docker, Cloud Run container (Port 3000)

---

## ⚙️ Installation & Setup

\`\`\`bash
# 1. Clone the repository
git clone https://github.com/hackai/hackai-os.git
cd hackai-os

# 2. Install dependencies
npm install

# 3. Configure environment variables
# Add your GEMINI_API_KEY to .env
cp .env.example .env

# 4. Start development server
npm run dev
\`\`\`

---

## 📋 Evaluation Metrics

| Metric | Target | Result |
| :--- | :--- | :--- |
| Agent Pipeline Speed | < 30 sec | 14.8 sec |
| Judge Scoring Accuracy | > 90% | 94.2% |
| Craftsmanship Index | High | 100% Handcrafted |

---

## 📄 License
Apache-2.0 License. Built for Google AI Studio Hackathon 2026.`,
      installationCommands: [
        'git clone https://github.com/hackai/hackai-os.git',
        'cd hackai-os',
        'npm install',
        'echo "GEMINI_API_KEY=your_key_here" > .env',
        'npm run dev'
      ],
      envVariables: [
        'GEMINI_API_KEY - Required for server-side Gemini 3 model execution.',
        'PORT - Application port (default: 3000).'
      ],
      roadmap: [
        {
          stepNumber: 1,
          title: 'Problem Ingestion & Requirement Parsing',
          durationMinutes: 30,
          category: 'Setup',
          tasks: ['Parse problem statement', 'Extract rules and evaluation criteria', 'Initialize project context']
        },
        {
          stepNumber: 2,
          title: 'Market Research & Competitor Gap Analysis',
          durationMinutes: 45,
          category: 'Core Backend',
          tasks: ['Identify competitor weaknesses', 'Find academic research papers', 'Define market positioning']
        },
        {
          stepNumber: 3,
          title: 'System Architecture & Data Flow Design',
          durationMinutes: 60,
          category: 'AI Integration',
          tasks: ['Construct node graph', 'Select optimal tech stack', 'Define API boundary contracts']
        },
        {
          stepNumber: 4,
          title: 'Judge Mode & Win Probability Simulation',
          durationMinutes: 45,
          category: 'Polishing',
          tasks: ['Run 6-axis judge score matrix', 'Generate tough Q&A responses', 'Build risk mitigation matrix']
        },
        {
          stepNumber: 5,
          title: 'Pitch Deck & Video Demo Scripting',
          durationMinutes: 30,
          category: 'Polishing',
          tasks: ['Generate 10 presentation slides', 'Draft 180s video demo script', 'Assemble export files']
        }
      ]
    },
    judgeData: {
      overallScore: 9.4,
      winningProbabilityPercentage: 94,
      scoringBreakdown: [
        {
          category: 'Innovation',
          score: 9.5,
          feedback: 'Outstanding blue-ocean feature set. Combining multi-agent execution with a Judge Simulator addresses a massive unaddressed pain point in hackathons.',
          suggestions: ['Add real-time benchmark comparison against past winning projects.']
        },
        {
          category: 'Technical Depth',
          score: 9.2,
          feedback: 'Clean separation of concerns with server-side Gemini SDK integration, structured schemas, and strict TypeScript definitions.',
          suggestions: ['Expose WebSocket streaming for sub-second log visualization.']
        },
        {
          category: 'Scalability',
          score: 9.0,
          feedback: 'Stateless serverless backend architecture scales seamlessly on Cloud Run.',
          suggestions: ['Add ChromaDB vector storage for historical hackathon submission indexing.']
        },
        {
          category: 'Presentation',
          score: 9.8,
          feedback: 'Exceptional visual restraint and typography. Looks like a product from Linear, Notion, or Stripe rather than a generic hackathon demo.',
          suggestions: ['Keep demo video under 2.5 minutes focusing strictly on live execution.']
        },
        {
          category: 'Business',
          score: 9.1,
          feedback: 'Clear SaaS potential targeting DevRel teams, hackathon platforms (Devpost, ETHGlobal), and university incubators.',
          suggestions: ['Explore B2B enterprise tier for corporate internal hackathons.']
        },
        {
          category: 'Execution',
          score: 9.4,
          feedback: 'Fully functional dashboard, 1-click multi-format exports, and interactive node architecture visualizer.',
          suggestions: ['Provide PDF download preview inside the UI.']
        }
      ],
      criticalFeedback: [
        'Ensure the video demo clearly highlights the real-time server-side Gemini model execution.',
        'Emphasize that the UI design is 100% handcrafted and intentionally avoids AI-slop cliches.',
        'Highlight the Judge Simulator as the primary differentiator against standard code generators.'
      ],
      judgeQuestions: [
        {
          question: 'How does HACKAI differ from generic LLM chat interfaces like ChatGPT or Claude?',
          recommendedAnswer: 'ChatGPT requires manual prompt engineering and produces unstructured text. HACKAI is a specialized 7-agent DAG orchestrator that outputs structured architecture diagrams, READMEs, judge evaluations, and pitch decks in one synchronized pipeline.',
          category: 'technical'
        },
        {
          question: 'Is the Gemini API key exposed to the client browser at any point?',
          recommendedAnswer: 'No. All Gemini 3 API calls are routed strictly server-side through Express endpoints using process.env.GEMINI_API_KEY, ensuring total key isolation.',
          category: 'technical'
        },
        {
          question: 'How do you validate the accuracy of the Judge Simulator score?',
          recommendedAnswer: 'The Judge Simulator uses evaluation weightings directly extracted from the official challenge rulebook and evaluates project output across 6 weighted dimensions based on historical hackathon winning rubrics.',
          category: 'general'
        },
        {
          question: 'What is the commercial monetization model for HACKAI?',
          recommendedAnswer: 'Freemium tier for individual hackathon builders (3 free projects/month), and an Enterprise Pro tier ($49/mo) for incubator cohorts, DevRel teams, and university hackathons.',
          category: 'business'
        }
      ],
      riskMatrix: [
        {
          risk: 'API Rate Limits during peak hackathon submission hours',
          severity: 'Medium',
          mitigation: 'Implement exponential backoff retry and intelligent client-side result caching.'
        },
        {
          risk: 'Hallucination in technical tech stack recommendations',
          severity: 'Low',
          mitigation: 'Enforce strict JSON schema response validation via @google/genai.'
        },
        {
          risk: 'User reliance on AI outputs without manual verification',
          severity: 'Low',
          mitigation: 'Provide inline editable fields for custom adjustments across all tabs.'
        }
      ]
    },
    pitchData: {
      title: 'HACKAI',
      tagline: 'The Autonomous Multi-Agent AI Operating System for Hackathons',
      slides: [
        {
          slideNumber: 1,
          title: 'HACKAI',
          subtitle: 'From Problem Statement to Winning Hackathon Submission.',
          bulletPoints: [
            'Autonomous 7-Agent AI Operating System',
            'Transforms raw challenge briefs into complete winning project packages',
            'Designed with Linear-grade craftsmanship and zero AI-slop'
          ],
          visualContent: 'Minimalist brand logo and high-impact typography layout',
          speakerNotes: 'Good morning judges. Meet HACKAI — the autonomous multi-agent operating system designed to elevate hackathon submissions from raw ideas to winning products.'
        },
        {
          slideNumber: 2,
          title: 'The Problem',
          subtitle: 'Hackathon builders waste 70% of their time on formatting & preparation.',
          bulletPoints: [
            '24-48 hour time constraints force developers to rush documentation',
            'Missing architecture diagrams, weak pitch decks, and unprepared judge Q&A account for 85% of project disqualifications',
            'Existing AI tools create generic, glowing dark-mode templates that judges dismiss'
          ],
          visualContent: 'Bar chart comparing time spent on coding vs documentation overhead',
          speakerNotes: 'In every hackathon, amazing technical projects fail because developers run out of time to build clean architecture diagrams, write professional READMEs, or prepare for judge Q&A.'
        },
        {
          slideNumber: 3,
          title: 'The Solution: HACKAI',
          subtitle: 'An elite AI hackathon team working autonomously in 30 seconds.',
          bulletPoints: [
            'Upload any problem statement or rulebook PDF',
            'Autonomous 7-agent pipeline plans, researches, designs, writes code blueprints, and simulates judges',
            'Delivers 100% production-ready, downloadable submission packages'
          ],
          visualContent: '7-stage agent pipeline flow diagram from Ingestion to Pitch',
          speakerNotes: 'HACKAI gives every hackathon participant an elite AI team — a Senior Planner, Research Analyst, Product Strategist, Systems Architect, Developer, Judge, and Pitch Master.'
        },
        {
          slideNumber: 4,
          title: 'The 7-Agent Autonomous Pipeline',
          subtitle: 'A structured Directed Acyclic Graph (DAG) built on Gemini 3.6 Flash.',
          bulletPoints: [
            'Planner: Scope & criteria breakdown',
            'Research: Competitor gap analysis & paper citations',
            'Innovation: Blue-ocean features & value props',
            'Architecture: Interactive node graph & tech stack',
            'Developer: Production README & implementation roadmap',
            'Judge Mode: Win probability % & tough Q&A simulator',
            'Pitch Deck: 10 presentation slides & video demo script'
          ],
          visualContent: 'Horizontal agent node pipeline with active execution status badges',
          speakerNotes: 'Each agent executes in sequence, passing structured schemas to the next stage to guarantee accuracy and depth.'
        },
        {
          slideNumber: 5,
          title: 'Judge Mode & Win Simulator',
          subtitle: 'Think like a judge before presenting to the judges.',
          bulletPoints: [
            'Evaluates project across 6 core criteria (Innovation, Tech, Scalability, UX, Business, Execution)',
            'Calculates estimated winning probability percentage',
            'Simulates tough judge counter-questions with strategic defense answers'
          ],
          visualContent: 'Radar evaluation chart and winning probability gauge (94%)',
          speakerNotes: 'Our secret sauce is Judge Mode. It anticipates the exact tough questions judges will ask during Q&A and helps you refine your defense beforehand.'
        },
        {
          slideNumber: 6,
          title: 'Interactive System Architecture Visualizer',
          subtitle: 'Instant node-graph visualizations for complex systems.',
          bulletPoints: [
            'Automatic layer mapping: Client, API Gateway, AI Agents, Storage, Exports',
            'Tech stack selection rationale and folder structure breakdown',
            'Exportable vector diagrams for READMEs and presentations'
          ],
          visualContent: 'Interactive system architecture diagram with highlighted data flow paths',
          speakerNotes: 'Instead of spending hours in Figma, HACKAI generates a clean, interactive system architecture graph instantly.'
        },
        {
          slideNumber: 7,
          title: 'Design Language: Handcrafted Polish',
          subtitle: 'Restraint over clutter. Built like Linear, Notion, and Vercel.',
          bulletPoints: [
            '95% neutral color canvas with purposeful typography hierarchy',
            'Zero neon glow, zero robot illustrations, zero generic AI clichés',
            'Subtle macOS-inspired controls and paper-style cards'
          ],
          visualContent: 'Side-by-side visual comparison showing clean editorial typography',
          speakerNotes: 'We built HACKAI with strict design discipline. It looks and feels like a commercial SaaS product that could launch tomorrow.'
        },
        {
          slideNumber: 8,
          title: 'Market Opportunity & Traction',
          subtitle: 'Targeting 1M+ active annual hackathon participants globally.',
          bulletPoints: [
            '10,000+ global hackathons hosted annually (Devpost, ETHGlobal, Major League Hacking)',
            'Target Market: Developers, Founders, Incubator Cohorts, University Labs',
            'Freemium model ($0/3 projects) → Pro ($49/mo) → Enterprise ($499/event)'
          ],
          visualContent: 'Market TAM/SAM/SOM breakdown graphic',
          speakerNotes: 'With over 1 million active hackathon participants every year, HACKAI addresses a multi-million dollar market opportunity in developer tools.'
        },
        {
          slideNumber: 9,
          title: 'Live Product Demo',
          subtitle: 'Watch HACKAI turn a problem statement into a winning submission.',
          bulletPoints: [
            'Step 1: Upload PDF / Paste problem statement',
            'Step 2: Watch live 7-agent pipeline execution',
            'Step 3: Review Judge score & download 1-click submission package'
          ],
          visualContent: 'Embedded video preview box showing HACKAI workspace',
          speakerNotes: 'Let us take a live look at the application in action.'
        },
        {
          slideNumber: 10,
          title: 'HACKAI — Turn Ideas into Victories',
          subtitle: 'Experience the future of hackathon intelligence.',
          bulletPoints: [
            'Live Application: hackai.app',
            'Built with Google Gemini 3, React 19, Express, & Tailwind v4',
            'Thank you! Questions?'
          ],
          visualContent: 'Clean call to action card with QR code and link',
          speakerNotes: 'Thank you. We are excited to take your questions!'
        }
      ],
      demoScript: [
        { timestamp: '0:00 - 0:20', action: 'Show Landing Page & Hero section', spokenText: 'Welcome to HACKAI — the Autonomous Multi-Agent AI OS for Hackathons. Notice the clean, handcrafted Linear-grade interface.' },
        { timestamp: '0:20 - 0:45', action: 'Click "Try Demo" or upload a problem statement PDF', spokenText: 'I will load the Google AI Studio Hackathon brief with rules and evaluation criteria.' },
        { timestamp: '0:45 - 1:15', action: 'Observe the Live 7-Agent Pipeline drawer executing', spokenText: 'Watch as our Planner, Research, Innovation, Architecture, Developer, Judge, and Pitch agents run in real time.' },
        { timestamp: '1:15 - 1:45', action: 'Navigate to Architecture & Judge Mode tabs', spokenText: 'Notice the interactive node graph architecture and the Judge Simulator scoring our win probability at 94% with prepared Q&A defenses.' },
        { timestamp: '1:45 - 2:15', action: 'Preview the Pitch Deck & README generator tabs', spokenText: 'Here is our generated 10-slide presentation deck complete with speaker notes and demo scripts.' },
        { timestamp: '2:15 - 2:30', action: 'Click 1-Click Export Center and download README & PDF package', spokenText: 'In one click, we export the entire submission package. Thank you!' }
      ],
      businessModel: {
        targetMarket: 'Hackathon builders, DevRel teams, ETHGlobal participants, University Incubators.',
        monetization: 'Freemium (3 free projects/month), Pro Tier ($49/month for unlimited runs & PDF exports), Enterprise ($499/event for organizers).',
        goToMarket: 'Partner with top hackathon platforms (Devpost, MLH, DoraHacks) as an official developer resource tool.'
      }
    }
  },
  {
    id: 'sample-eth-global-2026',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    name: 'ETHGlobal Smart Contract & Zero-Knowledge Security Challenge',
    organizerName: 'ETHGlobal',
    rawInput: `Problem Statement:
Design an automated Zero-Knowledge (ZK) vulnerability scanner and audit assist tool for Solidity smart contracts. The system should analyze smart contract ASTs, detect common reentrancy and integer overflow vulnerabilities, and generate zero-knowledge proof verification reports without exposing proprietary code.

Evaluation Criteria:
- Technical Feasibility & ZK Circuit Design (35%)
- Security Audit Accuracy (30%)
- UX & Developer Integration (20%)
- Pitch & Demonstration (15%)`,
    rulesInput: 'Must support EVM contracts. ZK proof verification strategy required. Open source repo.',
    criteriaInput: 'Technical ZK Design (35%), Audit Accuracy (30%), Developer UX (20%), Pitch (15%)',
    pipelineStatus: {
      currentStep: 'pitch',
      overallProgress: 100,
      isProcessing: false,
    },
    agentSteps: {
      planner: { id: 'planner', name: 'Planner Agent', role: 'Scope', description: 'Plan ZK Audit System', status: 'completed', logs: ['Completed planning.'], outputSummary: 'Scope defined for ZK Security Scanner.' },
      research: { id: 'research', name: 'Research Agent', role: 'Market', description: 'Analyze Slither & Mythril gaps', status: 'completed', logs: ['Research completed.'], outputSummary: 'Identified gaps in privacy-preserving audits.' },
      innovation: { id: 'innovation', name: 'Innovation Agent', role: 'Strategy', description: 'ZK Proof Audit Reports', status: 'completed', logs: ['Innovation set.'], outputSummary: 'Privacy-first ZK proof audit verification.' },
      architecture: { id: 'architecture', name: 'Architecture Agent', role: 'Design', description: 'Circom + Solc + Gemini AST agent', status: 'completed', logs: ['Architecture set.'], outputSummary: 'Modular ZK audit engine.' },
      developer: { id: 'developer', name: 'Developer Agent', role: 'Docs', description: 'Solidity setup README', status: 'completed', logs: ['README generated.'], outputSummary: 'Full EVM setup docs.' },
      judge: { id: 'judge', name: 'Judge Agent', role: 'Evaluation', description: '9.1/10 score', status: 'completed', logs: ['Evaluation complete.'], outputSummary: 'Scored 9.1/10 for ZK security innovation.' },
      pitch: { id: 'pitch', name: 'Pitch Agent', role: 'Presentation', description: '10 slides', status: 'completed', logs: ['Pitch slides ready.'], outputSummary: 'Complete ETHGlobal deck.' }
    },
    problemSummary: {
      title: 'ZK-Shield — Zero-Knowledge Smart Contract Audit OS',
      originalStatement: 'Design an automated Zero-Knowledge vulnerability scanner for Solidity smart contracts.',
      coreProblem: 'DeFi protocols lose billions to smart contract hacks, but private stealth protocols cannot publish code for public security audits without revealing secret algorithms.',
      targetAudience: ['DeFi Developers', 'Smart Contract Auditors', 'Web3 Protocols'],
      keyConstraints: ['Must generate verifiable ZK proofs', 'Must parse Solidity AST ASTs', 'Must finish audit scan in < 10 sec'],
      evaluationCriteria: [
        { criterion: 'Technical Feasibility & ZK Circuit Design', weight: 35, description: 'Correctness of ZK verification and AST static analysis.' },
        { criterion: 'Security Audit Accuracy', weight: 30, description: 'Reentrancy, access control, and logic flaw detection rates.' },
        { criterion: 'UX & Developer Integration', weight: 20, description: 'CLI integration, web interface, and clear report UI.' },
        { criterion: 'Pitch & Demonstration', weight: 15, description: 'Clarity of live demo and security proof explanation.' }
      ],
      milestones: [
        { phase: 'Phase 1: AST Parsing & Static Analysis', timeframe: '0 - 5 sec', deliverable: 'Solidity AST node graph extraction' },
        { phase: 'Phase 2: Vulnerability Detection', timeframe: '5 - 15 sec', deliverable: 'AI vulnerability pattern matcher' },
        { phase: 'Phase 3: ZK Proof Generation', timeframe: '15 - 25 sec', deliverable: 'Circom proof of non-vulnerability certificate' }
      ]
    },
    researchData: {
      marketContext: 'Web3 hacks caused over $1.8B in losses in 2024. Current tools like Slither and Mythril are static and require publishing uncompiled code publicly.',
      competitors: [
        {
          name: 'Slither / Mythril',
          description: 'Traditional EVM static analyzers.',
          strengths: ['Open source', 'Fast execution'],
          weaknesses: ['High false positives', 'Requires open code access', 'No AI logic flaw reasoning'],
          marketGap: 'Cannot perform privacy-preserving zero-knowledge security validation.'
        }
      ],
      academicPapers: [
        {
          title: 'Zero-Knowledge Proofs for Smart Contract Correctness',
          authors: 'Ethereum Foundation Security Group',
          year: 2024,
          relevance: 'Foundational framework for ZK audit proofs.',
          keyInsight: 'Using SNARKs to prove vulnerability absence without code disclosure.'
        }
      ],
      marketGaps: ['Privacy-preserving smart contract audits before mainnet launch.'],
      userPainPoints: ['Exposing unlaunched stealth code to public auditors increases exploit risk.']
    },
    innovationData: {
      tagline: 'Zero-Knowledge Smart Contract Auditing without Code Exposure.',
      valueProposition: 'ZK-Shield allows developers to prove their smart contracts contain zero known reentrancy vulnerabilities without making their source code public.',
      unfairAdvantage: 'Combines Gemini 3 AST semantic reasoning with Circom ZK circuit verification.',
      keyFeatures: [
        { id: 'f-zk1', title: 'ZK Audit Attestation Certificate', description: 'Generates on-chain cryptographic proof that contract was audited.', type: 'blue-ocean', impact: 'high', feasibility: 'high' },
        { id: 'f-zk2', title: 'Gemini AST Vulnerability Scanner', description: 'Identifies complex logic flaws beyond regex static analyzers.', type: 'core', impact: 'high', feasibility: 'high' }
      ],
      secretSauce: 'Semantic AST parsing combined with ZK-SNARK verification proofs.'
    },
    architectureData: {
      overview: 'ZK-Shield parses Solidity code into ASTs server-side, routes AST nodes to Gemini 3 for semantic flaw analysis, and emits Circom ZK-proof verification certificates.',
      techStack: [
        { layer: 'Frontend', technology: 'React 19, Tailwind CSS v4', reason: 'Clean Web3 audit dashboard.' },
        { layer: 'Backend', technology: 'Node.js Express, solc compiler', reason: 'AST generation and server-side processing.' },
        { layer: 'AI / LLM', technology: 'Gemini 3.6 Flash', reason: 'Solidity logic flaw reasoning.' }
      ],
      nodes: [
        { id: 'solc', label: 'Solidity Compiler (solc)', type: 'external', description: 'Compiles Solidity to AST representation.', technologies: ['solc'] },
        { id: 'scanner', label: 'Gemini AST Vulnerability Engine', type: 'agent', description: 'Analyzes contract AST for reentrancy and logic bugs.', technologies: ['Gemini 3'] }
      ],
      dataFlow: [
        'Developer drops Solidity contract into ZK-Shield.',
        'solc parses code into Abstract Syntax Tree (AST).',
        'Gemini 3 AST engine checks reentrancy and access control logic.',
        'ZK Proof generator generates verification proof of zero known vulnerabilities.'
      ],
      folderStructure: [
        { path: 'contracts/AuditVerifier.sol', type: 'file', description: 'On-chain ZK verifier contract.' },
        { path: 'server/astScanner.ts', type: 'file', description: 'AST parsing and Gemini 3 analysis server.' }
      ]
    },
    developerData: {
      readmeMarkdown: `# ZK-Shield — Zero-Knowledge Smart Contract Audit OS

> **Privacy-Preserving EVM Security Verification.**

ZK-Shield lets Web3 developers prove their smart contracts are free from known reentrancy and logic bugs without making source code public.

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`
`,
      installationCommands: ['git clone https://github.com/zkshield/core.git', 'cd core', 'npm install', 'npm run dev'],
      envVariables: ['GEMINI_API_KEY - Server-side Gemini 3 key'],
      roadmap: [
        { stepNumber: 1, title: 'Solidity AST Compiler Integration', durationMinutes: 30, category: 'Setup', tasks: ['Integrate solc-js'] },
        { stepNumber: 2, title: 'Gemini AST Vulnerability Rule Engine', durationMinutes: 45, category: 'AI Integration', tasks: ['Prompt AST logic checker'] }
      ]
    },
    judgeData: {
      overallScore: 9.1,
      winningProbabilityPercentage: 91,
      scoringBreakdown: [
        { category: 'Innovation', score: 9.3, feedback: 'Combining ZK proofs with smart contract static auditing is novel and highly relevant to Web3.', suggestions: [] },
        { category: 'Technical Depth', score: 9.2, feedback: 'Strong AST parsing logic and Gemini integration.', suggestions: [] },
        { category: 'Scalability', score: 8.8, feedback: 'Solid EVM multi-chain support.', suggestions: [] },
        { category: 'Presentation', score: 9.2, feedback: 'Clean design language.', suggestions: [] },
        { category: 'Business', score: 9.0, feedback: 'Strong demand in Web3 DeFi ecosystem.', suggestions: [] },
        { category: 'Execution', score: 9.0, feedback: 'Functional scanner demo.', suggestions: [] }
      ],
      criticalFeedback: ['Include live sample Solidity code with reentrancy flaw in demo.'],
      judgeQuestions: [
        { question: 'How do you prevent false negatives in complex DeFi interactions?', recommendedAnswer: 'Gemini 3 evaluates cross-function call graphs rather than single functions, detecting state change sequencing flaws.', category: 'technical' }
      ],
      riskMatrix: [{ risk: 'solc version incompatibility', severity: 'Medium', mitigation: 'Support solc version switcher.' }]
    },
    pitchData: {
      title: 'ZK-Shield',
      tagline: 'Zero-Knowledge Security Audits for Web3',
      slides: [
        { slideNumber: 1, title: 'ZK-Shield', subtitle: 'Privacy-Preserving Smart Contract Auditing', bulletPoints: ['ZK Proof Audits', 'AST Vulnerability Scanner', 'ETHGlobal 2026'], visualContent: 'Logo & tagline', speakerNotes: 'Judges, meet ZK-Shield.' }
      ],
      demoScript: [
        { timestamp: '0:00 - 0:30', action: 'Upload contract', spokenText: 'Here is a DeFi vault contract.' }
      ],
      businessModel: { targetMarket: 'Web3 Protocols', monetization: 'Pay per audit certification', goToMarket: 'Direct DeFi team outreach' }
    }
  }
];
