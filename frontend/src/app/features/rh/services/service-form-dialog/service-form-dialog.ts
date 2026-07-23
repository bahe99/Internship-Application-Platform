import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../../../shared/material/material.module';
import { UserDto } from '../../../../core/models/user.model';
import { ServiceDto } from '../../../../core/models/service.model';

export interface ServiceFormDialogData {
  service: ServiceDto | null;
  responsables: UserDto[];
}

@Component({
  selector: 'app-service-form-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './service-form-dialog.html',
  styleUrls: ['./service-form-dialog.scss']
})
export class ServiceFormDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<ServiceFormDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: ServiceFormDialogData
  ) {
    this.form = this.fb.group({
      nom: [data.service?.nom ?? '', Validators.required],
      description: [data.service?.description ?? ''],
      responsableId: [data.service?.responsableId ?? null]
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value);
  }
}
