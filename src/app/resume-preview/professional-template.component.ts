import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeData, ResumeTemplate } from '../shared/models/resume.model';

@Component({
  selector: 'app-professional-template',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './professional-template.component.html',
  styleUrls: ['./professional-template.component.scss'],
})
export class ProfessionalTemplateComponent {
  @Input() resumeData!: ResumeData;
  @Input() templateType: ResumeTemplate = 'modern';

  formatDateRange(startDate: string, endDate: string): string {
    if (!startDate) return '';
    const start = startDate.substring(0, 7);
    const end = endDate === 'Present' ? 'Present' : endDate?.substring(0, 7) || 'Present';
    return `${start} – ${end}`;
  }
}
