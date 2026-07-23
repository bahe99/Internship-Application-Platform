import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FileSelectEvent } from 'primeng/fileupload';
import { CandidatureService } from '../../../core/services/candidature.service';
import { AuthService } from '../../../core/services/auth.service';
import {
  CandidatureDto,
  TYPE_STAGE_LABELS,
  STATUT_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  labelsToOptions,
  statutSeverity
} from '../../../core/models/candidature.model';
import { MaterialModule } from '../../../shared/material/material.module';
import { PrimeNgModule } from '../../../shared/primeng/primeng.module';
import { NotificationBellComponent } from '../../../shared/components/notification-bell/notification-bell';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
  const debut = group.get('dateDebutSouhaitee')?.value;
  const fin = group.get('dateFinSouhaitee')?.value;
  if (debut && fin && fin <= debut) {
    return { dateRangeInvalid: true };
  }
  return null;
}

function toIsoDate(value: Date | string): string {
  if (typeof value === 'string') return value;
  const year = value.getFullYear();
  const month = String(value.getMonth() + 1).padStart(2, '0');
  const day = String(value.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

@Component({
  selector: 'app-candidature',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, MaterialModule, PrimeNgModule, NotificationBellComponent],
  templateUrl: './candidature.html',
  styleUrls: ['./candidature.scss']
})
export class CandidatureComponent implements OnInit {
  candidature: CandidatureDto | null = null;
  loadingInitial = true;
  submitting = false;
  error = '';
  fileError = '';

  cvFile: File | null = null;
  lettreFile: File | null = null;

  form: FormGroup;

  readonly typeStageLabels = TYPE_STAGE_LABELS;
  readonly statutLabels = STATUT_LABELS;
  readonly niveauEtudesLabels = NIVEAU_ETUDES_LABELS;
  readonly specialiteLabels = SPECIALITE_LABELS;
  readonly niveauEtudesOptions = labelsToOptions(NIVEAU_ETUDES_LABELS);
  readonly specialiteOptions = labelsToOptions(SPECIALITE_LABELS);
  readonly statutSeverity = statutSeverity;

  constructor(private fb: FormBuilder, private candidatureService: CandidatureService, private authService: AuthService) {
    this.form = this.fb.group({
      etablissement: ['', Validators.required],
      specialite: ['', Validators.required],
      niveauEtudes: ['', Validators.required],
      typeStage: ['', Validators.required],
      dateDebutSouhaitee: ['', Validators.required],
      dateFinSouhaitee: ['', Validators.required]
    }, { validators: dateRangeValidator });
  }

  ngOnInit(): void {
    this.candidatureService.getMine().subscribe({
      next: (dto) => {
        this.candidature = dto;
        this.loadingInitial = false;
      },
      error: (err) => {
        this.loadingInitial = false;
        if (err.status !== 404) {
          this.error = 'Erreur lors du chargement de votre candidature';
        }
      }
    });
  }

  onCvSelected(event: FileSelectEvent): void {
    this.cvFile = this.validateFile(event.files[0] ?? null);
  }

  onLettreSelected(event: FileSelectEvent): void {
    this.lettreFile = this.validateFile(event.files[0] ?? null);
  }

  private validateFile(file: File | null): File | null {
    this.fileError = '';
    if (!file) return null;

    if (file.type !== 'application/pdf') {
      this.fileError = 'Seuls les fichiers PDF sont acceptés';
      return null;
    }
    if (file.size > MAX_FILE_SIZE) {
      this.fileError = 'Le fichier ne doit pas dépasser 10 Mo';
      return null;
    }
    return file;
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    if (!this.cvFile) {
      this.error = 'Le CV est obligatoire';
      return;
    }

    this.error = '';
    this.submitting = true;

    const formData = new FormData();
    Object.entries(this.form.value).forEach(([key, value]) => {
      const serialized = value instanceof Date ? toIsoDate(value) : (value as string);
      formData.append(key, serialized);
    });
    formData.append('cv', this.cvFile);
    if (this.lettreFile) {
      formData.append('lettreMotivation', this.lettreFile);
    }

    this.candidatureService.submit(formData).subscribe({
      next: (dto) => {
        this.candidature = dto;
        this.submitting = false;
      },
      error: (err) => {
        this.submitting = false;
        this.error = err.error?.error || 'Erreur lors du dépôt de la candidature';
      }
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
