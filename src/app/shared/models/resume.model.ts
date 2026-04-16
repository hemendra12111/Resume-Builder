export interface PersonalDetails {
  name: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  profileImage?: string; // Base64 encoded image data
}

export interface EducationDetails {
  school: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  details: string;
}

export interface ExperienceDetails {
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface ProjectDetails {
  title: string;
  description: string;
  link: string;
}

export type ResumeTemplate = 'modern' | 'classic' | 'minimalist';

export interface ResumeData {
  personal: PersonalDetails;
  education: EducationDetails[];
  experience: ExperienceDetails[];
  skills: string[];
  projects: ProjectDetails[];
  summary: string;
  template: ResumeTemplate;
}

export interface ValidationError {
  field: string;
  message: string;
}

export interface AISuggestion {
  originalText: string;
  suggestedText: string;
  category: string;
}


