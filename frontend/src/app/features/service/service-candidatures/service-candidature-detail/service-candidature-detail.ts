import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { CandidatureService } from '../../../../core/services/candidature.service';
import { UserService } from '../../../../core/services/user.service';
import { AuthService } from '../../../../core/services/auth.service';
import {
  CandidatureDto,
  STATUT_LABELS,
  TYPE_STAGE_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  statutSeverity
} from '../../../../core/models/candidature.model';
import { UserDto } from '../../../../core/models/user.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';
import { AssignEncadrantDialogComponent } from '../assign-encadrant-dialog/assign-encadrant-dialog';

@Component({
  selector: 'app-service-candidature-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './service-candidature-detail.html',
  styleUrls: ['./service-candidature-detail.scss']
})
export class ServiceCandidatureDetailComponent implements OnInit {
  candidature: CandidatureDto | null = null;
  encadrants: UserDto[] = [];
  loading = true;
  error = '';
  processing = false;

  readonly statutLabels = STATUT_LABELS;
  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;
  readonly statutSeverity = statutSeverity;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private candidatureService: CandidatureService,
    private userService: UserService,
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
    this.userService.getEncadrantsForMyService().subscribe({
      next: (encadrants) => { this.encadrants = encadrants; }
    });
  }

  openAssignEncadrantDialog(): void {
    if (!this.candidature) return;
    const dialogRef = this.dialog.open(AssignEncadrantDialogComponent, {
      width: '480px',
      data: { candidature: this.candidature, encadrants: this.encadrants }
    });
    dialogRef.afterClosed().subscribe((encadrantId) => {
      if (!encadrantId || !this.candidature) return;
      this.processing = true;
      this.candidatureService.affecterEncadrant(this.candidature.id, encadrantId).subscribe({
        next: (updated) => {
          this.candidature = updated;
          this.processing = false;
          this.messageService.add({ severity: 'success', summary: "Candidat affecté à l'encadrant" });
        },
        error: (err) => {
          this.processing = false;
          this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error || "Erreur lors de l'affectation" });
        }
      });
    });
  }

  confirmAnnulerEncadrant(): void {
    if (!this.candidature) return;
    this.confirmationService.confirm({
      message: `Annuler l'affectation de ${this.candidature.candidatPrenom} ${this.candidature.candidatNom} à l'encadrant ${this.candidature.encadrantNom} ?`,
      header: "Annuler l'affectation à l'encadrant",
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.processing = true;
        this.candidatureService.annulerAffectationEncadrant(this.candidature!.id).subscribe({
          next: (updated) => {
            this.candidature = updated;
            this.processing = false;
            this.messageService.add({ severity: 'success', summary: "Affectation à l'encadrant annulée" });
          },
          error: (err) => {
            this.processing = false;
            this.messageService.add({ severity: 'error', summary: 'Erreur', detail: err.error?.error || "Erreur lors de l'annulation" });
          }
        });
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
