import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ResumeDataService } from '../resume-data.service';
import { ProfessionalTemplateComponent } from './professional-template.component';

@Component({
  selector: 'app-resume-preview',
  standalone: true,
  imports: [CommonModule, ProfessionalTemplateComponent],
  templateUrl: './resume-preview.component.html',
  styleUrls: ['./resume-preview.component.scss'],
})
export class ResumePreviewComponent {
  constructor(private resumeService: ResumeDataService) {}

  get resumeData() {
    return this.resumeService.resumeData();
  }
}
