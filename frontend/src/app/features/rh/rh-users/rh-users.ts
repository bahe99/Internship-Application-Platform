import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { MessageService, ConfirmationService } from 'primeng/api';
import { UserService } from '../../../core/services/user.service';
import { AuthService } from '../../../core/services/auth.service';
import { UserDto } from '../../../core/models/user.model';
import { MaterialModule } from '../../../shared/material/material.module';
import { PrimeNgModule } from '../../../shared/primeng/primeng.module';
import { CreateStaffDialogComponent } from './create-staff-dialog/create-staff-dialog';

@Component({
  selector: 'app-rh-users',
  standalone: true,
  imports: [CommonModule, RouterLink, MaterialModule, PrimeNgModule],
  templateUrl: './rh-users.html',
  styleUrls: ['./rh-users.scss']
})
export class RhUsersComponent implements OnInit {
  users: UserDto[] = [];
  loading = true;
  error = '';

  constructor(
    private userService: UserService,
    private authService: AuthService,
    private dialog: MatDialog,
    private messageService: MessageService,
    private confirmationService: ConfirmationService
  ) {}

  ngOnInit(): void {
    this.userService.getAllUsers().subscribe({
      next: (users) => { this.users = users; this.loading = false; },
      error: () => { this.error = 'Erreur lors du chargement'; this.loading = false; }
    });
  }

  confirmToggleStatus(user: UserDto): void {
    this.confirmationService.confirm({
      message: `${user.enabled ? 'Désactiver' : 'Activer'} le compte de ${user.prenom} ${user.nom} ?`,
      header: 'Confirmation',
      icon: 'pi pi-exclamation-triangle',
      accept: () => this.toggleStatus(user.id)
    });
  }

  private toggleStatus(userId: number): void {
    this.userService.toggleUserStatus(userId).subscribe({
      next: () => {
        const user = this.users.find(u => u.id === userId);
        if (user) user.enabled = !user.enabled;
        this.messageService.add({ severity: 'success', summary: 'Statut mis à jour' });
      },
      error: () => this.messageService.add({ severity: 'error', summary: 'Erreur lors de la mise à jour du statut' })
    });
  }

  openCreateStaffDialog(): void {
    const dialogRef = this.dialog.open(CreateStaffDialogComponent, { width: '480px' });
    dialogRef.afterClosed().subscribe((formValue) => {
      if (!formValue) return;
      this.userService.createStaffUser(formValue).subscribe({
        next: (user) => {
          this.users = [user, ...this.users];
          this.messageService.add({ severity: 'success', summary: 'Compte créé', detail: user.email });
        },
        error: (err) => this.messageService.add({
          severity: 'error',
          summary: 'Erreur',
          detail: err.error?.error || 'Erreur lors de la création du compte'
        })
      });
    });
  }

  logout(): void { this.authService.logout(); }
}
