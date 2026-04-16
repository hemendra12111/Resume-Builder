import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { ResumeDataService } from '../resume-data.service';

@Component({
  selector: 'app-template-selector',
  standalone: true,
  imports: [CommonModule, MatButtonModule],
  templateUrl: './template-selector.component.html',
  styleUrls: ['./template-selector.component.scss'],
})
export class TemplateSelectorComponent {
  templates = ['modern', 'classic', 'minimalist'] as const;

  constructor(private resumeService: ResumeDataService) {}

  get activeTemplate() {
    return this.resumeService.resumeData().template;
  }

  selectTemplate(template: 'modern' | 'classic' | 'minimalist') {
    this.resumeService.setTemplate(template);
  }
}
