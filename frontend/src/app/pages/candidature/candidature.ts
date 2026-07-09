import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CandidatureService } from '../../services/candidature.service';
import {
  CandidatureDto,
  TYPE_STAGE_LABELS,
  STATUT_LABELS,
  NIVEAU_ETUDES_LABELS,
  SPECIALITE_LABELS,
  labelsToOptions
} from '../../models/candidature.model';

const MAX_FILE_SIZE = 10 * 1024 * 1024;

function dateRangeValidator(group: AbstractControl): ValidationErrors | null {
  const debut = group.get('dateDebutSouhaitee')?.value;
  const fin = group.get('dateFinSouhaitee')?.value;
  if (debut && fin && fin <= debut) {
    return { dateRangeInvalid: true };
  }
  return null;
}

@Component({
  selector: 'app-candidature',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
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

  constructor(private fb: FormBuilder, private candidatureService: CandidatureService) {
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

  onCvSelected(event: Event): void {
    this.cvFile = this.validateFile(event);
  }

  onLettreSelected(event: Event): void {
    this.lettreFile = this.validateFile(event);
  }

  private validateFile(event: Event): File | null {
    this.fileError = '';
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    if (!file) return null;

    if (file.type !== 'application/pdf') {
      this.fileError = 'Seuls les fichiers PDF sont acceptés';
      input.value = '';
      return null;
    }
    if (file.size > MAX_FILE_SIZE) {
      this.fileError = 'Le fichier ne doit pas dépasser 10 Mo';
      input.value = '';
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
    Object.entries(this.form.value).forEach(([key, value]) => formData.append(key, value as string));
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
}
