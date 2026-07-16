import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { CandidatureService } from '../../../core/services/candidature.service';
import { AuthResponse } from '../../../core/models/user.model';
import { CandidatureDto } from '../../../core/models/candidature.model';
import { GanttChartComponent } from '../../../shared/components/gantt-chart/gantt-chart';

@Component({
  selector: 'app-rh-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, GanttChartComponent],
  templateUrl: './rh-dashboard.html',
  styleUrls: ['./rh-dashboard.scss']
})
export class RhDashboardComponent implements OnInit {
  user: AuthResponse | null = null;
  candidatures: CandidatureDto[] = [];
  loadingCandidatures = true;

  constructor(private authService: AuthService, private candidatureService: CandidatureService) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.candidatureService.getAll().subscribe({
      next: (data) => { this.candidatures = data; this.loadingCandidatures = false; },
      error: () => { this.loadingCandidatures = false; }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
