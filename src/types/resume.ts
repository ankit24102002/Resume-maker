export interface PersonalInfo {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  bullets: string[];
}

export interface ToolsAndTechnologies {
  Languages: string[];
  Backend: string[];
  Frontend: string[];
  Databases: string[];
  "Cloud & DevOps": string[];
  Core: string[];
  Tools: string[];
  "AI & ML": string[];
  [key: string]: string[];
}

export interface Project {
  id: string;
  name: string;
  technologies: string[];
  bullets: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

export type SectionKey =
  | "summary"
  | "workExperience"
  | "toolsAndTechnologies"
  | "projects"
  | "education"
  | "certificates";

export const DEFAULT_SECTION_ORDER: SectionKey[] = [
  "summary",
  "workExperience",
  "toolsAndTechnologies",
  "projects",
  "education",
  "certificates",
];

export type TextAlign = "left" | "center" | "right" | "justify";

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  workExperience: WorkExperience[];
  toolsAndTechnologies: ToolsAndTechnologies;
  projects: Project[];
  education: Education[];
  certificates: string[];
  sectionOrder: SectionKey[];
  sectionAlignments?: Partial<Record<SectionKey, TextAlign>>;
}
