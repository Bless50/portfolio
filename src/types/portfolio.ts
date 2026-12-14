// ============ TYPES & INTERFACES ============

export interface CaseStudy {
  problem: string;
  solution: string;
  impact: string;
  rationale: string;
}

export type ProjectTrack = "developer" | "va";

export interface Project {
  id: string;
  title: string;
  tagline: string;
  track: ProjectTrack;
  category: string;
  year: string;
  thumbnail: string;
  tags: string[];
  problemSummary: string;
  howItWorks?: string[];
  liveUrl?: string;
  githubUrl?: string;
  // Developer track detail
  caseStudy?: CaseStudy;
  // CRM & Automation track detail
  projectBrief?: string;
  workflowHighlights?: string[];
  outcome?: string;
  toolsUsed?: string[];
  videoUrl?: string;
}

// ============ HERO & WORKFLOW ============
export interface PillarItem {
  number: string;
  title: string;
  description: string;
  iconName: "code" | "workflow" | "bot";
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

// ============ SERVICES & PROCESS ============
export interface ServiceItem {
  title: string;
  description: string;
  iconName: "globe" | "layers" | "phone" | "link" | "repeat" | "shield";
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

// ============ EXPERIENCE & EDUCATION ============
export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  location: string;
  summary: string;
}

export interface Education {
  degree: string;
  institution: string;
  status: string;
}
