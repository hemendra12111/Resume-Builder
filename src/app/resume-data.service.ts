import { Injectable, signal } from '@angular/core';
import {
  EducationDetails,
  ExperienceDetails,
  PersonalDetails,
  ProjectDetails,
  ResumeData,
} from './shared/models/resume.model';

const initialData: ResumeData = {
  personal: {
    name: '',
    email: '',
    phone: '',
    linkedin: '',
    github: '',
    profileImage: '',
  },
  education: [
    {
      school: '',
      degree: '',
      field: '',
      startYear: '',
      endYear: '',
      details: '',
    },
  ],
  experience: [
    {
      company: '',
      role: '',
      startDate: '',
      endDate: '',
      description: '',
    },
  ],
  skills: [],
  projects: [
    {
      title: '',
      description: '',
      link: '',
    },
  ],
  summary: '',
  template: 'modern',
};

@Injectable({ providedIn: 'root' })
export class ResumeDataService {
  resumeData = signal<ResumeData>(initialData);

  updatePersonal(personal: PersonalDetails) {
    this.resumeData.update((current) => ({
      ...current,
      personal,
    }));
  }

  updateEducation(education: EducationDetails[]) {
    this.resumeData.update((current) => ({
      ...current,
      education,
    }));
  }

  updateExperience(experience: ExperienceDetails[]) {
    this.resumeData.update((current) => ({
      ...current,
      experience,
    }));
  }

  updateSkills(skills: string[]) {
    this.resumeData.update((current) => ({
      ...current,
      skills,
    }));
  }

  updateProjects(projects: ProjectDetails[]) {
    this.resumeData.update((current) => ({
      ...current,
      projects,
    }));
  }

  updateSummary(summary: string) {
    this.resumeData.update((current) => ({
      ...current,
      summary,
    }));
  }

  setTemplate(template: 'modern' | 'classic' | 'minimalist') {
    this.resumeData.update((current) => ({
      ...current,
      template,
    }));
  }
}
