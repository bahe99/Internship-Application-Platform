import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MaterialModule } from '../../../../shared/material/material.module';
import { ServiceDto } from '../../../../core/models/service.model';
import { UserDto } from '../../../../core/models/user.model';

export interface AssignServiceDialogData {
  user: UserDto;
  services: ServiceDto[];
}

@Component({
  selector: 'app-assign-service-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MaterialModule],
  templateUrl: './assign-service-dialog.html',
  styleUrls: ['./assign-service-dialog.scss']
})
export class AssignServiceDialogComponent {
  form: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<AssignServiceDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: AssignServiceDialogData
  ) {
    this.form = this.fb.group({
      serviceId: [data.user.serviceId ?? null, Validators.required]
    });
  }

  cancel(): void {
    this.dialogRef.close();
  }

  submit(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value.serviceId as number);
  }
}
