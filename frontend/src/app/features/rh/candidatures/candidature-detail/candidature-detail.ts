import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CandidatureService } from '../../../../core/services/candidature.service';
import { AuthService } from '../../../../core/services/auth.service';
import {
  CandidatureDto,
  STATUT_LABELS,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  statutSeverity,
  isStatutFinal
} from '../../../../core/models/candidature.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';
import { MotifDialogComponent } from '../motif-dialog/motif-dialog';

@Component({
  selector: 'app-candidature-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './candidature-detail.html',
  styleUrls: ['./candidature-detail.scss']
})
export class CandidatureDetailComponent implements OnInit {
  candidature: CandidatureDto | null = null;
  loading = true;
  error = '';
  processing = false;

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
