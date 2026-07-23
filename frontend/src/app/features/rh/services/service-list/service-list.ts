import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { ServiceService } from '../../../../core/services/service.service';
import { UserService } from '../../../../core/services/user.service';
import { AuthService } from '../../../../core/services/auth.service';
import { ServiceDto } from '../../../../core/models/service.model';
import { UserDto } from '../../../../core/models/user.model';
import { MaterialModule } from '../../../../shared/material/material.module';
import { PrimeNgModule } from '../../../../shared/primeng/primeng.module';
import { ServiceFormDialogComponent } from '../service-form-dialog/service-form-dialog';

@Component({
  selector: 'app-service-list',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './service-list.html',
  styleUrls: ['./service-list.scss']
})
export class ServiceListComponent implements OnInit {
  services: ServiceDto[] = [];
  responsables: UserDto[] = [];
  loading = true;
  error = '';

  constructor(
    private serviceService: ServiceService,
    private userService: UserService,
    private authService: AuthService,
    private dialog: MatDialog,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.serviceService.getAll().subscribe({
      next: (data) => { this.services = data; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement des services'; this.loading = false; }
    });
    this.userService.getAllUsers().subscribe({
      next: (users) => { this.responsables = users.filter(u => u.role === 'RESPONSABLE_SERVICE'); }
    });
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(ServiceFormDialogComponent, {
      width: '480px',
      data: { service: null, responsables: this.responsables }
    });
    dialogRef.afterClosed().subscribe((formValue) => {
      if (!formValue) return;
      this.serviceService.create(formValue).subscribe({
        next: (service) => {
          this.services = [...this.services, service].sort((a, b) => a.nom.localeCompare(b.nom));
          this.messageService.add({ severity: 'success', summary: 'Service créé' });
        },
        error: (err) => this.messageService.add({
          severity: 'error', summary: 'Erreur', detail: err.error?.error || 'Erreur lors de la création du service'
        })
      });
    });
  }

  openEditDialog(service: ServiceDto): void {
    const dialogRef = this.dialog.open(ServiceFormDialogComponent, {
      width: '480px',
      data: { service, responsables: this.responsables }
    });
    dialogRef.afterClosed().subscribe((formValue) => {
      if (!formValue) return;
      this.serviceService.update(service.id, formValue).subscribe({
        next: (updated) => {
          this.services = this.services.map(s => s.id === updated.id ? updated : s);
          this.messageService.add({ severity: 'success', summary: 'Service mis à jour' });
        },
        error: (err) => this.messageService.add({
          severity: 'error', summary: 'Erreur', detail: err.error?.error || 'Erreur lors de la mise à jour'
        })
      });
    });
  }

  confirmDelete(service: ServiceDto): void {
    this.confirmationService.confirm({
      message: `Supprimer le service "${service.nom}" ?`,
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.delete(service)
    });
  }

  private delete(service: ServiceDto): void {
    this.serviceService.delete(service.id).subscribe({
      next: () => {
        this.services = this.services.filter(s => s.id !== service.id);
        this.messageService.add({ severity: 'success', summary: 'Service supprimé' });
      },
      error: (err) => this.messageService.add({
        severity: 'error', summary: 'Erreur', detail: err.error?.error || 'Erreur lors de la suppression'
      })
    });
  }

  logout(): void { this.authService.logout(); }
}
