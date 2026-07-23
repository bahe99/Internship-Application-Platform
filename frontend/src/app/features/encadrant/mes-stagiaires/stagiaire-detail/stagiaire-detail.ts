import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CandidatureService } from '../../../../core/services/candidature.service';
import { AuthService } from '../../../../core/services/auth.service';
import {
  CandidatureDto,
  STATUT_LABELS,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  statutSeverity
} from '../../../../core/models/candidature.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';

@Component({
  selector: 'app-stagiaire-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './stagiaire-detail.html',
  styleUrls: ['./stagiaire-detail.scss']
})
export class StagiaireDetailComponent implements OnInit {
  candidature: CandidatureDto | null = null;
  loading = true;
  error = '';

  readonly statutLabels = STATUT_LABELS;
  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;
  readonly statutSeverity = statutSeverity;

  constructor(
    private route: ActivatedRoute,
    private candidatureService: CandidatureService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.candidatureService.getById(id).subscribe({
      next: (dto) => { this.candidature = dto; this.loading = false; },
      error: () => { this.error = 'Stagiaire introuvable'; this.loading = false; }
    });
  }

  downloadCv(): void {
    if (!this.candidature) return;
    this.candidatureService.downloadCv(this.candidature.id).subscribe(blob => this.openBlob(blob));
  }

  downloadLettreMotivation(): void {
    if (!this.candidature) return;
    this.candidatureService.downloadLettreMotivation(this.candidature.id).subscribe(blob => this.openBlob(blob));
  }

  private openBlob(blob: Blob): void {
    const url = URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  logout(): void { this.authService.logout(); }
}
