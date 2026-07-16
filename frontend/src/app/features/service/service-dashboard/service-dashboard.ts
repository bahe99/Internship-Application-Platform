import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { AuthResponse } from '../../../core/models/user.model';

@Component({
  selector: 'app-service-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './service-dashboard.html',
  styleUrls: ['./service-dashboard.scss']
})
export class ServiceDashboardComponent implements OnInit {
  user: AuthResponse | null = null;
  constructor(private authService: AuthService) {}
  ngOnInit(): void { this.user = this.authService.getCurrentUser(); }
  logout(): void { this.authService.logout(); }
}
