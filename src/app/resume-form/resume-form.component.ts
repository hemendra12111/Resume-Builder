import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormArray, FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatStepperModule } from '@angular/material/stepper';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { ResumeDataService } from '../resume-data.service';
import { AIAssistantService } from '../ai-assistant.service';
import { EducationDetails, ExperienceDetails, PersonalDetails, ProjectDetails } from '../shared/models/resume.model';
import { debounceTime, takeUntil } from 'rxjs';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-resume-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatProgressBarModule,
    MatTooltipModule,
  ],
  templateUrl: './resume-form.component.html',
  styleUrls: ['./resume-form.component.scss'],
})
export class ResumeFormComponent implements OnInit, OnDestroy {
  resumeForm!: FormGroup;
  private destroy$ = new Subject<void>();
  aiSuggestions: { [key: string]: string } = {};
  loadingAI = false;

  constructor(
    private fb: FormBuilder,
    private resumeService: ResumeDataService,
    private aiService: AIAssistantService
  ) {
    this.initializeForm();
  }

  private initializeForm() {
    this.resumeForm = this.fb.group({
      personal: this.fb.group({
        name: ['', [Validators.minLength(2)]],
        email: ['', [Validators.email]],
        phone: ['', [Validators.pattern(/^[+]?[0-9\s\-()]*$/)]],
        linkedin: [''],
        github: [''],
        profileImage: [''],
      }),
      education: this.fb.array([this.createEducationGroup()]),
      experience: this.fb.array([this.createExperienceGroup()]),
      skills: [''],
      projects: this.fb.array([this.createProjectGroup()]),
      summary: [''],
    });
  }

  ngOnInit() {
    this.loadExistingData();
    this.resumeForm.valueChanges
      .pipe(debounceTime(500), takeUntil(this.destroy$))
      .subscribe(() => {
        this.saveToService();
      });
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }

  get personalFormGroup() {
    return this.resumeForm.get('personal') as FormGroup;
  }

  get educationControls() {
    return this.resumeForm.get('education') as FormArray;
  }

  get experienceControls() {
    return this.resumeForm.get('experience') as FormArray;
  }

  get projectsControls() {
    return this.resumeForm.get('projects') as FormArray;
  }

  getErrorMessage(fieldName: string): string {
    const control = this.resumeForm.get(fieldName);
    if (!control || !control.errors) return '';

    if (control.errors['required']) return `${fieldName} is required`;
    if (control.errors['email']) return 'Invalid email format';
    if (control.errors['minlength']) {
      return `${fieldName} must be at least ${control.errors['minlength'].requiredLength} characters`;
    }
    if (control.errors['pattern']) return `${fieldName} has invalid format`;
    return 'Invalid input';
  }

  createEducationGroup(item?: EducationDetails) {
    return this.fb.group({
      school: [item?.school ?? '', Validators.required],
      degree: [item?.degree ?? '', Validators.required],
      field: [item?.field ?? ''],
      startYear: [item?.startYear ?? '', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      endYear: [item?.endYear ?? '', [Validators.required, Validators.pattern(/^\d{4}$/)]],
      details: [item?.details ?? ''],
    });
  }

  createExperienceGroup(item?: ExperienceDetails) {
    return this.fb.group({
      company: [item?.company ?? '', Validators.required],
      role: [item?.role ?? '', Validators.required],
      startDate: [item?.startDate ?? '', Validators.required],
      endDate: [item?.endDate ?? '', Validators.required],
      description: [item?.description ?? '', Validators.required],
    });
  }

  createProjectGroup(item?: ProjectDetails) {
    return this.fb.group({
      title: [item?.title ?? '', Validators.required],
      description: [item?.description ?? ''],
      link: [item?.link ?? '', Validators.pattern(/^(https?:\/\/)?[\w-]+(\.[\w-]+)*(:[0-9]+)?(\/.*)?$/)],
    });
  }

  addEducation() {
    this.educationControls.push(this.createEducationGroup());
  }

  removeEducation(index: number) {
    if (this.educationControls.length > 1) {
      this.educationControls.removeAt(index);
    }
  }

  addExperience() {
    this.experienceControls.push(this.createExperienceGroup());
  }

  removeExperience(index: number) {
    if (this.experienceControls.length > 1) {
      this.experienceControls.removeAt(index);
    }
  }

  addProject() {
    this.projectsControls.push(this.createProjectGroup());
  }

  removeProject(index: number) {
    if (this.projectsControls.length > 1) {
      this.projectsControls.removeAt(index);
    }
  }

  async getAISuggestion(fieldName: string, value: string) {
    if (!value || value.length < 10) return;
    this.loadingAI = true;
    try {
      const suggestion = await this.aiService.getSuggestion(fieldName, value);
      this.aiSuggestions[fieldName] = suggestion;
    } finally {
      this.loadingAI = false;
    }
  }

  applySuggestion(fieldName: string) {
    const suggestion = this.aiSuggestions[fieldName];
    if (suggestion) {
      this.resumeForm.get(fieldName)?.setValue(suggestion);
      delete this.aiSuggestions[fieldName];
    }
  }

  private loadExistingData() {
    const data = this.resumeService.resumeData();

    this.resumeForm.patchValue({
      personal: data.personal,
      skills: data.skills.join(', '),
      summary: data.summary,
    });

    this.educationControls.clear();
    data.education.forEach((item) => this.educationControls.push(this.createEducationGroup(item)));

    this.experienceControls.clear();
    data.experience.forEach((item) => this.experienceControls.push(this.createExperienceGroup(item)));

    this.projectsControls.clear();
    data.projects.forEach((item) => this.projectsControls.push(this.createProjectGroup(item)));
  }

  saveToService() {
    const value = this.resumeForm.value as {
      personal: PersonalDetails;
      education: EducationDetails[];
      experience: ExperienceDetails[];
      skills: string;
      projects: ProjectDetails[];
      summary: string;
    };

    this.resumeService.updatePersonal(value.personal);
    this.resumeService.updateEducation(value.education || []);
    this.resumeService.updateExperience(value.experience || []);
    this.resumeService.updateSkills(this.normalizeSkills(value.skills || ''));
    this.resumeService.updateProjects(value.projects || []);
    this.resumeService.updateSummary(value.summary || '');
  }

  private normalizeSkills(raw: string) {
    return raw
      .split(/[,;\n]/)
      .map((skill) => skill.trim())
      .filter((skill) => skill.length > 0);
  }

  onImageSelected(event: Event) {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.validateAndProcessImage(file);
    }
  }

  private validateAndProcessImage(file: File) {
    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select a valid image file.');
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      alert('Image size must be less than 5MB.');
      return;
    }

    // Convert to base64
    const reader = new FileReader();
    reader.onload = (e) => {
      const base64String = e.target?.result as string;
      this.personalFormGroup.get('profileImage')?.setValue(base64String);
    };
    reader.readAsDataURL(file);
  }

  removeImage() {
    this.personalFormGroup.get('profileImage')?.setValue('');
  }

  getImagePreview(): string {
    return this.personalFormGroup.get('profileImage')?.value || '';
  }
}
