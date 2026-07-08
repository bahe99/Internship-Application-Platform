import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { UserService } from '../../services/user.service';
import { AuthService } from '../../services/auth.service';
import { UserDto } from '../../models/user.model';

@Component({
  selector: 'app-rh-users',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './rh-users.html',
  styleUrls: ['./rh-users.scss']
})
export class RhUsersComponent implements OnInit {
  users: UserDto[] = [];
  loading = true;
  error = '';

  constructor(private userService: UserService, private authService: AuthService) {}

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

  logout(): void { this.authService.logout(); }
}
