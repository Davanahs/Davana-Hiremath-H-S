export type ProjectCategory =
  | 'All'
  | 'AI & Multi-Agent'
  | 'Healthcare & Security'
  | 'Video & Audio AI'
  | 'Full-Stack & Mobile'
  | 'Computer Vision & RL';

export type VisualTreatment = 'architecture' | 'workflow' | 'interface' | 'pipeline';

export interface BlueprintNode {
  id: string;
  label: string;
  sublabel: string;
  layer: 'input' | 'gateway' | 'engine' | 'router' | 'storage' | 'output';
  tech?: string;
}

export interface BlueprintEdge {
  from: string;
  to: string;
  label?: string;
}

export interface ProjectComponentItem {
  name: string;
  responsibility: string;
  tech: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  role: string;
  category: Exclude<ProjectCategory, 'All'>;
  visualTreatment: VisualTreatment;
  shortDescription: string;
  overview: string;
  problem: string;
  solution: string;
  workflowSteps: string[];
  components: ProjectComponentItem[];
  technologies: string[];
  aiImplementation?: string;
  apiIntegrations: string[];
  contributions: string[];
  challenges: string[];
  verifiedOutcomes?: string[];
  githubUrl?: string;
  liveUrl?: string;
  screenshotUrl?: string;
  screenshotCaption?: string;
  blueprintNodes: BlueprintNode[];
  blueprintEdges: BlueprintEdge[];
  featured?: boolean;
  priority?: 'primary' | 'secondary';
  inProgressFeature?: string;
  note?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  location: string;
  duration: string;
  type: 'Internship' | 'Training Program';
  summary: string;
  responsibilities: string[];
  technologies: string[];
  separateProjectStack?: {
    title: string;
    technologies: string[];
  };
  contributions: string[];
  verifiedOutcome: string;
}

export interface HackathonItem {
  id: string;
  eventName: string;
  organization: string;
  location: string;
  date: string;
  classification:
    | 'Official Hackathon Participation'
    | 'Mentored Buildathon'
    | 'Hackathon-Related Project'
    | 'Hackathon-Related Prototype'
    | 'Independent Prototype';
  statusLabel: string;
  projectDeveloped: string;
  linkedProjectId?: string;
  teamContribution: string;
  problemStatement: string;
  solutionOverview: string;
  technologies: string[];
  githubUrl?: string;
  screenshotUrl?: string;
}

export interface FreelanceItem {
  id: string;
  clientName: string;
  projectTitle: string;
  category: string;
  summary: string;
  clientRequirements: string[];
  responsibilities: string[];
  technicalDecisions: string[];
  outcome: string;
  technologies: string[];
  githubUrl?: string;
  liveUrl?: string;
  liveUrlStatus?: string;
  screenshotUrl?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: 'rose' | 'lavender' | 'charcoal';
  items: { name: string; context: string }[];
}
