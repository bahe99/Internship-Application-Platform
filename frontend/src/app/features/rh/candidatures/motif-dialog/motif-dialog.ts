import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../../../shared/material/material.module';

export interface MotifDialogData {
  title: string;
  label: string;
  motifRequired: boolean;
  confirmLabel: string;
}

@Component({
  selector: 'app-motif-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './motif-dialog.html',
  styleUrls: ['./motif-dialog.scss']
})
export class MotifDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<MotifDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: MotifDialogData
  ) {
    this.form = this.fb.group({
      motif: ['', data.motifRequired ? Validators.required : []]
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value.motif as string);
  }
}
