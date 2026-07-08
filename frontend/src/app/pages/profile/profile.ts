import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { UserDto } from '../../models/user.model';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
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

  constructor(private fb: FormBuilder, private userService: UserService) {
    this.profileForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      telephone: ['']
    });
    this.passwordForm = this.fb.group({
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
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
