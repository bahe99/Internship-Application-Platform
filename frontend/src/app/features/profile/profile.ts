import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../core/services/user.service';
import { AuthService } from '../../core/services/auth.service';
import { UserDto } from '../../core/models/user.model';
import { MaterialModule } from '../../shared/material/material.module';

const DASHBOARD_ROUTE_BY_ROLE: Record<string, string> = {
  CANDIDAT: '/dashboard',
  RH: '/rh/dashboard',
  RESPONSABLE_SERVICE: '/service/dashboard',
  ENCADRANT: '/encadrant/dashboard'
};

interface NavItem {
  icon: string;
  label: string;
  link: string;
}

const NAV_ITEMS_BY_ROLE: Record<string, NavItem[]> = {
  CANDIDAT: [
    { icon: '🏠', label: 'Tableau de bord', link: '/dashboard' },
    { icon: '📄', label: 'Ma candidature', link: '/candidature' },
    { icon: '👤', label: 'Mon profil', link: '/profile' }
  ],
  RH: [
    { icon: '🏠', label: 'Tableau de bord', link: '/rh/dashboard' },
    { icon: '📋', label: 'Candidatures', link: '/rh/candidatures' },
    { icon: '🏢', label: 'Services', link: '/rh/services' },
    { icon: '👥', label: 'Utilisateurs', link: '/rh/users' },
    { icon: '👤', label: 'Mon profil', link: '/profile' }
  ],
  RESPONSABLE_SERVICE: [
    { icon: '🏠', label: 'Tableau de bord', link: '/service/dashboard' },
    { icon: '📋', label: 'Candidatures affectées', link: '/service/candidatures' },
    { icon: '👤', label: 'Mon profil', link: '/profile' }
  ],
  ENCADRANT: [
    { icon: '🏠', label: 'Tableau de bord', link: '/encadrant/dashboard' },
    { icon: '🎓', label: 'Mes stagiaires', link: '/encadrant/stagiaires' },
    { icon: '👤', label: 'Mon profil', link: '/profile' }
  ]
};

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MaterialModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class ProfileComponent implements OnInit {
  user: UserDto | null = null;
  profileForm: FormGroup;
  passwordForm: FormGroup;
  profileSuccess = '';
  profileError = '';
  passwordSuccess = '';
  passwordError = '';
  loading = false;
  dashboardRoute = '/login';
  navItems: NavItem[] = [];

  constructor(private fb: FormBuilder, private userService: UserService, private authService: AuthService) {
    this.profileForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['']
    });
    this.passwordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
    const role = this.authService.getCurrentUser()?.role;
    this.dashboardRoute = (role && DASHBOARD_ROUTE_BY_ROLE[role]) || '/login';
    this.navItems = (role && NAV_ITEMS_BY_ROLE[role]) || [];
  }

  logout(): void {
    this.authService.logout();
  }

  ngOnInit(): void {
    this.userService.getMyProfile().subscribe({
      next: (user) => {
        this.user = user;
        this.profileForm.patchValue({ nom: user.nom, prenom: user.prenom, telephone: user.telephone });
      }
    });
  }

  updateProfile(): void {
    if (this.profileForm.invalid) return;
    this.loading = true;
    this.profileSuccess = '';
    this.profileError = '';
    this.userService.updateMyProfile(this.profileForm.value).subscribe({
      next: (user) => {
        this.user = user;
        this.loading = false;
        this.profileSuccess = 'Profil mis à jour avec succès';
      },
      error: (err) => {
        this.loading = false;
        this.profileError = err.error?.error || 'Erreur lors de la mise à jour';
      }
    });
  }

  changePassword(): void {
    if (this.passwordForm.invalid) return;
    this.passwordSuccess = '';
    this.passwordError = '';
    const { oldPassword, newPassword } = this.passwordForm.value;
    this.userService.changePassword(oldPassword, newPassword).subscribe({
      next: () => {
        this.passwordSuccess = 'Mot de passe changé avec succès';
        this.passwordForm.reset();
      },
      error: (err) => {
        this.passwordError = err.error?.error || 'Erreur lors du changement';
      }
    });
  }
}
