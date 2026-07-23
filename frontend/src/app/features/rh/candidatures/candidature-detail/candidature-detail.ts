import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CandidatureService } from '../../../../core/services/candidature.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ServiceService } from '../../../../core/services/service.service';
import {
  CandidatureDto,
  STATUT_LABELS,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  statutSeverity,
  isStatutFinal
} from '../../../../core/models/candidature.model';
import { ServiceDto } from '../../../../core/models/service.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';
import { MotifDialogComponent } from '../motif-dialog/motif-dialog';

@Component({
  selector: 'app-candidature-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './candidature-detail.html',
  styleUrls: ['./candidature-detail.scss']
})
export class CandidatureDetailComponent implements OnInit {
  candidature: CandidatureDto | null = null;
  loading = true;
  error = '';
  processing = false;

  services: ServiceDto[] = [];
  selectedServiceId: number | null = null;

  readonly statutLabels = STATUT_LABELS;
  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;
  readonly statutSeverity = statutSeverity;
  readonly isStatutFinal = isStatutFinal;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidatureService: CandidatureService,
    private serviceService: ServiceService,
    private authService: AuthService,
    private dialog: MatDialog,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.candidatureService.getById(id).subscribe({
      next: (dto) => { this.candidature = dto; this.loading = false; },
      error: () => { this.error = 'Candidature introuvable'; this.loading = false; }
    });
    this.serviceService.getAll().subscribe({
      next: (services) => { this.services = services; }
    });
  }

  confirmValider(): void {
    if (!this.candidature) return;
    this.confirmationService.confirm({
      message: `Confirmer la validation de la candidature de ${this.candidature.candidatPrenom} ${this.candidature.candidatNom} ?`,
      header: 'Valider la candidature',
      icon: 'pi pi-check-circle',
      accept: () => this.valider()
    });
  }

  private valider(): void {
    if (!this.candidature) return;
    this.processing = true;
    this.candidatureService.valider(this.candidature.id).subscribe({
      next: (dto) => {
        this.candidature = dto;
        this.processing = false;
        this.messageService.add({ severity: 'success', summary: 'Candidature validée' });
      },
      error: (err) => {
        this.processing = false;
        this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error });
      }
    });
  }

  openRefuserDialog(): void {
    if (!this.candidature) return;
    const dialogRef = this.dialog.open(MotifDialogComponent, {
      width: '480px',
      data: { title: 'Refuser la candidature', label: 'Motif du refus', motifRequired: true, confirmLabel: 'Refuser' }
    });
    dialogRef.afterClosed().subscribe((motif) => {
      if (motif === undefined) return;
      this.processing = true;
      this.candidatureService.refuser(this.candidature!.id, motif).subscribe({
        next: (dto) => {
          this.candidature = dto;
          this.processing = false;
          this.messageService.add({ severity: 'success', summary: 'Candidature refusée' });
        },
        error: (err) => {
          this.processing = false;
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error });
        }
      });
    });
  }

  openAnnulerDialog(): void {
    if (!this.candidature) return;
    const dialogRef = this.dialog.open(MotifDialogComponent, {
      width: '480px',
      data: { title: 'Annuler la candidature', label: 'Motif (optionnel)', motifRequired: false, confirmLabel: 'Annuler la candidature' }
    });
    dialogRef.afterClosed().subscribe((motif) => {
      if (motif === undefined) return;
      this.processing = true;
      this.candidatureService.annuler(this.candidature!.id, motif).subscribe({
        next: (dto) => {
          this.candidature = dto;
          this.processing = false;
          this.messageService.add({ severity: 'success', summary: 'Candidature annulée' });
        },
        error: (err) => {
          this.processing = false;
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error });
        }
      });
    });
  }

  confirmAffecterService(): void {
    if (!this.candidature || !this.selectedServiceId) return;
    const service = this.services.find(s => s.id === this.selectedServiceId);
    this.confirmationService.confirm({
      message: `Affecter cette candidature au service "${service?.nom}" ?`,
      header: 'Affecter à un service',
      icon: 'pi pi-building',
      accept: () => this.affecterService()
    });
  }

  private affecterService(): void {
    if (!this.candidature || !this.selectedServiceId) return;
    this.processing = true;
    this.candidatureService.affecterService(this.candidature.id, this.selectedServiceId).subscribe({
      next: (dto) => {
        this.candidature = dto;
        this.processing = false;
        this.messageService.add({ severity: 'success', summary: 'Candidature affectée au service' });
      },
      error: (err) => {
        this.processing = false;
        this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error });
      }
    });
  }

  confirmAnnulerAffectationService(): void {
    if (!this.candidature) return;
    this.confirmationService.confirm({
      message: `Annuler l'affectation au service "${this.candidature.serviceNom}" ? La candidature repassera à "Acceptée".`,
      header: "Annuler l'affectation au service",
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.annulerAffectationService()
    });
  }

  private annulerAffectationService(): void {
    if (!this.candidature) return;
    this.processing = true;
    this.candidatureService.annulerAffectationService(this.candidature.id).subscribe({
      next: (dto) => {
        this.candidature = dto;
        this.processing = false;
        this.messageService.add({ severity: 'success', summary: "Affectation au service annulée" });
      },
      error: (err) => {
        this.processing = false;
        this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error });
      }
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
