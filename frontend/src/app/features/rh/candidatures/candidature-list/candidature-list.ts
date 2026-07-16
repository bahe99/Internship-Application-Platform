import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CandidatureService } from '../../../../core/services/candidature.service';
import { AuthService } from '../../../../core/services/auth.service';
import {
  CandidatureDto,
  STATUT_LABELS,
  TYPE_STAGE_LABELS,
  statutSeverity
} from '../../../../core/models/candidature.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';
import { GanttChartComponent } from '../../../../shared/components/gantt-chart/gantt-chart';

@Component({
  selector: 'app-candidature-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule, GanttChartComponent],
  templateUrl: './candidature-list.html',
  styleUrls: ['./candidature-list.scss']
})
export class CandidatureListComponent implements OnInit {
  candidatures: CandidatureDto[] = [];
  loading = true;
  error = '';
  view: 'liste' | 'planning' = 'liste';

  readonly statutLabels = STATUT_LABELS;
  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly statutSeverity = statutSeverity;
  readonly statutOptions = Object.keys(STATUT_LABELS).map(value => ({ value, label: STATUT_LABELS[value] }));

  constructor(
    private candidatureService: CandidatureService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.candidatureService.getAll().subscribe({
      next: (data) => { this.candidatures = data; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement des candidatures'; this.loading = false; }
    });
  }

  openDetail(candidature: CandidatureDto): void {
    this.router.navigate(['/rh/candidatures', candidature.id]);
  }

  logout(): void { this.authService.logout(); }
}
