import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { CandidatureService } from '../../../core/services/candidature.service';
import { ServiceService } from '../../../core/services/service.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  CandidatureDto,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS
} from '../../../core/models/candidature.model';
import { MaterialModule } from '../../../shared/material/material.module';
import { PrimeNgModule } from '../../../shared/primeng/primeng.module';

@Component({
  selector: 'app-service-candidatures',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './service-candidatures.html',
  styleUrls: ['./service-candidatures.scss']
})
export class ServiceCandidaturesComponent implements OnInit {
  candidatures: CandidatureDto[] = [];
  loading = true;
  error = '';
  monServiceNom = '';

  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;

  constructor(
    private candidatureService: CandidatureService,
    private serviceService: ServiceService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.candidatureService.getAllForResponsable().subscribe({
      next: (data) => { this.candidatures = data; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement des candidatures'; this.loading = false; }
    });

    const currentUserId = this.authService.getCurrentUser()?.id;
    this.serviceService.getAll().subscribe({
      next: (services) => {
        const monService = services.find(s => s.responsableId === currentUserId);
        this.monServiceNom = monService?.nom || '';
      }
    });
  }

  openDetail(candidature: CandidatureDto): void {
    this.router.navigate(['/service/candidatures', candidature.id]);
  }

  logout(): void { this.authService.logout(); }
}
