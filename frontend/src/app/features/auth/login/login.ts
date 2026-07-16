import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { AuthBrandingComponent } from '../../../shared/components/auth-branding';
import { MaterialModule } from '../../../shared/material/material.module';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, AuthBrandingComponent, MaterialModule],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  error = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.error = '';
    this.authService.login(this.form.value).subscribe({
      next: (res) => {
        this.loading = false;
        // Redirection selon le rôle
        switch (res.role) {
          case 'RH':
            this.router.navigate(['/rh/dashboard']);
            break;
          case 'RESPONSABLE_SERVICE':
            this.router.navigate(['/service/dashboard']);
            break;
          case 'ENCADRANT':
            this.router.navigate(['/encadrant/dashboard']);
            break;
          default: // CANDIDAT
            this.router.navigate(['/dashboard']);
        }
      },
      error: (err) => {
        this.loading = false;
        this.error = err.error?.error || 'Email ou mot de passe incorrect';
      }
    });
  }
}
