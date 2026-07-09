import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';
import { roleGuard } from './guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', loadComponent: () => import('./pages/login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./pages/register/register').then(m => m.RegisterComponent) },

  // Candidat
  { path: 'dashboard', loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [authGuard, roleGuard(['CANDIDAT'])] },
  { path: 'candidature', loadComponent: () => import('./pages/candidature/candidature').then(m => m.CandidatureComponent), canActivate: [authGuard, roleGuard(['CANDIDAT'])] },

  // RH
  { path: 'rh/dashboard', loadComponent: () => import('./pages/rh/rh-dashboard').then(m => m.RhDashboardComponent), canActivate: [authGuard, roleGuard(['RH'])] },
  { path: 'rh/users', loadComponent: () => import('./pages/rh/rh-users').then(m => m.RhUsersComponent), canActivate: [authGuard, roleGuard(['RH'])] },

  // Responsable Service
  { path: 'service/dashboard', loadComponent: () => import('./pages/service/service-dashboard').then(m => m.ServiceDashboardComponent), canActivate: [authGuard, roleGuard(['RESPONSABLE_SERVICE'])] },

  // Encadrant
  { path: 'encadrant/dashboard', loadComponent: () => import('./pages/encadrant/encadrant-dashboard').then(m => m.EncadrantDashboardComponent), canActivate: [authGuard, roleGuard(['ENCADRANT'])] },

  // Profil commun à tous
  { path: 'profile', loadComponent: () => import('./pages/profile/profile').then(m => m.ProfileComponent), canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];
