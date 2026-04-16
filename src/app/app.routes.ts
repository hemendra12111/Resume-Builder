import { Routes } from '@angular/router';
import { ResumePageComponent } from './resume-page/resume-page.component';

export const routes: Routes = [
  { path: '', component: ResumePageComponent },
  { path: '**', redirectTo: '' },
];
