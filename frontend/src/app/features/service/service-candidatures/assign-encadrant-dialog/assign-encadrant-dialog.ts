import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../../../shared/material/material.module';
import { UserDto } from '../../../../core/models/user.model';
import { CandidatureDto } from '../../../../core/models/candidature.model';

export interface AssignEncadrantDialogData {
  candidature: CandidatureDto;
  encadrants: UserDto[];
}

@Component({
  selector: 'app-assign-encadrant-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './assign-encadrant-dialog.html',
  styleUrls: ['./assign-encadrant-dialog.scss']
})
export class AssignEncadrantDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AssignEncadrantDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AssignEncadrantDialogData
  ) {
    this.form = this.fb.group({
      encadrantId: [data.candidature.encadrantId ?? null, Validators.required]
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value.encadrantId as number);
  }
}
