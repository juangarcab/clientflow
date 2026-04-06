import { Routes } from '@angular/router';
import { DashboardPageComponent } from './features/dashboard/pages/dashboard-page.component';
import { LeadListPageComponent } from './features/leads/pages/lead-list-page.component';
import { LeadDetailPageComponent } from './features/leads/pages/lead-detail-page.component';
import { LeadFormPageComponent } from './features/leads/pages/lead-form-page.component';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardPageComponent },
  { path: 'leads', component: LeadListPageComponent },
  { path: 'leads/new', component: LeadFormPageComponent },
  { path: 'leads/:id', component: LeadDetailPageComponent },
  { path: 'leads/:id/edit', component: LeadFormPageComponent },
  { path: '**', redirectTo: '/dashboard' } // fallback redirect
];
