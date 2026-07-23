import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CandidatureService } from '../../../core/services/candidature.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  CandidatureDto,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS
} from '../../../core/models/candidature.model';
import { PrimeNgModule } from '../../../shared/primeng/primeng.module';

@Component({
  selector: 'app-mes-stagiaires',
  standalone: true,
  imports: [CommonModule, RouterLink, PrimeNgModule],
  templateUrl: './mes-stagiaires.html',
  styleUrls: ['./mes-stagiaires.scss']
})
export class MesStagiairesComponent implements OnInit {
  stagiaires: CandidatureDto[] = [];
  loading = true;
  error = '';

  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;

  constructor(
    private candidatureService: CandidatureService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.candidatureService.getAllForEncadrant().subscribe({
      next: (data) => { this.stagiaires = data; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement de vos stagiaires'; this.loading = false; }
    });
  }

  openDetail(candidature: CandidatureDto): void {
    this.router.navigate(['/encadrant/stagiaires', candidature.id]);
  }

  logout(): void { this.authService.logout(); }
}
