import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Auth
  { path: 'login', loadComponent: () => import('./features/auth/login/login').then(m => m.LoginComponent) },
  { path: 'register', loadComponent: () => import('./features/auth/register/register').then(m => m.RegisterComponent) },

  // Candidat
  { path: 'dashboard', loadComponent: () => import('./features/candidat/dashboard/dashboard').then(m => m.DashboardComponent), canActivate: [authGuard, roleGuard(['CANDIDAT'])] },
  { path: 'candidature', loadComponent: () => import('./features/candidat/candidature/candidature').then(m => m.CandidatureComponent), canActivate: [authGuard, roleGuard(['CANDIDAT'])] },

  // RH
  { path: 'rh/dashboard', loadComponent: () => import('./features/rh/rh-dashboard/rh-dashboard').then(m => m.RhDashboardComponent), canActivate: [authGuard, roleGuard(['RH'])] },
  { path: 'rh/users', loadComponent: () => import('./features/rh/rh-users/rh-users').then(m => m.RhUsersComponent), canActivate: [authGuard, roleGuard(['RH'])] },
  { path: 'rh/candidatures', loadComponent: () => import('./features/rh/candidatures/candidature-list/candidature-list').then(m => m.CandidatureListComponent), canActivate: [authGuard, roleGuard(['RH'])] },
  { path: 'rh/candidatures/:id', loadComponent: () => import('./features/rh/candidatures/candidature-detail/candidature-detail').then(m => m.CandidatureDetailComponent), canActivate: [authGuard, roleGuard(['RH'])] },
  { path: 'rh/services', loadComponent: () => import('./features/rh/services/service-list/service-list').then(m => m.ServiceListComponent), canActivate: [authGuard, roleGuard(['RH'])] },

  // Responsable Service
  { path: 'service/dashboard', loadComponent: () => import('./features/service/service-dashboard/service-dashboard').then(m => m.ServiceDashboardComponent), canActivate: [authGuard, roleGuard(['RESPONSABLE_SERVICE'])] },
  { path: 'service/candidatures', loadComponent: () => import('./features/service/service-candidatures/service-candidatures').then(m => m.ServiceCandidaturesComponent), canActivate: [authGuard, roleGuard(['RESPONSABLE_SERVICE'])] },
  { path: 'service/candidatures/:id', loadComponent: () => import('./features/service/service-candidatures/service-candidature-detail/service-candidature-detail').then(m => m.ServiceCandidatureDetailComponent), canActivate: [authGuard, roleGuard(['RESPONSABLE_SERVICE'])] },

  // Encadrant
  { path: 'encadrant/dashboard', loadComponent: () => import('./features/encadrant/encadrant-dashboard/encadrant-dashboard').then(m => m.EncadrantDashboardComponent), canActivate: [authGuard, roleGuard(['ENCADRANT'])] },
  { path: 'encadrant/stagiaires', loadComponent: () => import('./features/encadrant/mes-stagiaires/mes-stagiaires').then(m => m.MesStagiairesComponent), canActivate: [authGuard, roleGuard(['ENCADRANT'])] },
  { path: 'encadrant/stagiaires/:id', loadComponent: () => import('./features/encadrant/mes-stagiaires/stagiaire-detail/stagiaire-detail').then(m => m.StagiaireDetailComponent), canActivate: [authGuard, roleGuard(['ENCADRANT'])] },

  // Profil commun à tous
  { path: 'profile', loadComponent: () => import('./features/profile/profile').then(m => m.ProfileComponent), canActivate: [authGuard] },

  { path: '**', redirectTo: 'login' }
];
