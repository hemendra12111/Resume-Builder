import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { ResumeFormComponent } from '../resume-form/resume-form.component';
import { PreviewModalComponent } from './preview-modal.component';

@Component({
  selector: 'app-resume-page',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule,
    MatDialogModule,
    ResumeFormComponent,
  ],
  templateUrl: './resume-page.component.html',
  styleUrls: ['./resume-page.component.scss'],
})
export class ResumePageComponent {
  private dialog = inject(MatDialog);

  openPreviewModal() {
    this.dialog.open(PreviewModalComponent, {
      width: '90%',
      maxWidth: '1200px',
      height: '90vh',
      panelClass: 'preview-modal',
    });
  }
}
