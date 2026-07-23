import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';
import { NotificationDto } from '../../../core/models/notification.model';
import { MaterialModule } from '../../material/material.module';
import { PrimeNgModule } from '../../primeng/primeng.module';

type NotifType = 'success' | 'danger' | 'warn' | 'info';

const TYPE_ICON: Record<NotifType, string> = {
  success: 'check_circle',
  danger: 'cancel',
  warn: 'undo',
  info: 'business_center'
};

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [CommonModule, MaterialModule, PrimeNgModule],
  templateUrl: './notification-bell.html',
  styleUrls: ['./notification-bell.scss']
})
export class NotificationBellComponent implements OnInit {
  notifications: NotificationDto[] = [];
  unreadCount = 0;
  unreadIds = new Set<number>();

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    this.notificationService.getMine().subscribe({
      next: (data) => {
        this.notifications = data;
        this.unreadIds = new Set(data.filter(n => !n.lu).map(n => n.id));
        this.unreadCount = this.unreadIds.size;
      }
    });
  }

  onMenuOpened(): void {
    if (this.unreadCount === 0) return;
    this.notificationService.marquerToutCommeLu().subscribe({
      next: () => { this.unreadCount = 0; }
    });
  }

  typeOf(message: string): NotifType {
    if (message.includes('refusée')) return 'danger';
    if (message.includes('annulée')) return 'warn';
    if (message.includes('validée')) return 'success';
    return 'info';
  }

  iconOf(message: string): string {
    return TYPE_ICON[this.typeOf(message)];
  }
}
