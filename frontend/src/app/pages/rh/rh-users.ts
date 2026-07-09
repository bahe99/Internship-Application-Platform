import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { UserDto } from '../../models/user.model';

@Component({
  selector: 'app-rh-users',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './rh-users.html',
  styleUrls: ['./rh-users.scss']
})
export class RhUsersComponent implements OnInit {
  users: UserDto[] = [];
  loading = true;
  error = '';

  staffForm: FormGroup;
  creating = false;
  createError = '';
  createSuccess = '';

  constructor(private fb: FormBuilder, private userService: UserService, private authService: AuthService) {
    this.staffForm = this.fb.group({
      prenom: ['', Validators.required],
      nom: ['', Validators.required],
      role: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => { this.users = users; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement'; this.loading = false; }
    });
  }

  toggleStatus(userId: number): void {
    this.userService.toggleUserStatus(userId).subscribe({
      next: () => {
        const user = this.users.find(u => u.id === userId);
        if (user) user.enabled = !user.enabled;
      }
    });
  }

  createStaffUser(): void {
    if (this.staffForm.invalid) return;
    this.creating = true;
    this.createError = '';
    this.createSuccess = '';
    this.userService.createStaffUser(this.staffForm.value).subscribe({
      next: (user) => {
        this.creating = false;
        this.createSuccess = `Compte créé : ${user.email}`;
        this.users = [user, ...this.users];
        this.staffForm.reset();
      },
      error: (err) => {
        this.creating = false;
        this.createError = err.error?.error || 'Erreur lors de la création du compte';
      }
    });
  }

  logout(): void { this.authService.logout(); }
}
