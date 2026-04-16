import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatDividerModule } from '@angular/material/divider';
import { ResumePreviewComponent } from '../resume-preview/resume-preview.component';
import { TemplateSelectorComponent } from '../template-selector/template-selector.component';
import { DownloadButtonComponent } from '../download-button/download-button.component';

@Component({
  selector: 'app-preview-modal',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule,
    ResumePreviewComponent,
    TemplateSelectorComponent,
    DownloadButtonComponent,
  ],
  template: `
    <div class="preview-modal-container">
      <div class="modal-header">
        <h2>Resume Preview</h2>
      </div>

      <div class="modal-controls">
        <div class="controls-left">
          <app-template-selector></app-template-selector>
        </div>
        <div class="controls-right">
          <app-download-button></app-download-button>
        </div>
      </div>

      <mat-divider></mat-divider>

      <div class="modal-content">
        <app-resume-preview></app-resume-preview>
      </div>
    </div>
  `,
  styles: [`
    .preview-modal-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      padding: 0;
    }

    .modal-header {
      padding: 1rem 1.5rem;
      display: flex;
      align-items: center;
      justify-content: space-between;

      h2 {
        margin: 0;
        font-size: 1.5rem;
        color: #333;
      }
    }

    .modal-controls {
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      flex-wrap: wrap;
    }

    .controls-left {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    .controls-right {
      display: flex;
      gap: 0.5rem;
      align-items: center;
    }

    mat-divider {
      margin: 0;
    }

    .modal-content {
      flex: 1;
      overflow-y: auto;
      padding: 1.5rem;
      background: #f9f9f9;
    }

    @media (max-width: 768px) {
      .modal-controls {
        flex-direction: column;
        align-items: stretch;
      }

      .controls-left,
      .controls-right {
        width: 100%;
        justify-content: center;
      }

      .modal-content {
        padding: 1rem;
      }
    }
  `],
})
export class PreviewModalComponent {}
