import { NgModule } from '@angular/core';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { FileUploadModule } from 'primeng/fileupload';
import { TagModule } from 'primeng/tag';
import { BadgeModule } from 'primeng/badge';
import { ChartModule } from 'primeng/chart';
import { TimelineModule } from 'primeng/timeline';
import { ButtonModule } from 'primeng/button';

// Facade regroupant tous les modules PrimeNG autorisés par les règles du projet :
// p-table, p-toast, p-confirmDialog, p-fileUpload, p-tag, p-badge, p-chart,
// p-timeline. ButtonModule (p-button) est inclus car il accompagne systématiquement
// ces composants métier (actions de table, upload, confirm dialog).
// Note : "p-calendar" (règle PrimeNG) n'est volontairement pas inclus. Le rôle
// "sélection de date" est déjà couvert par Material DatePicker (règle 1, groupe
// formulaires) — l'inclure aussi ici dupliquerait un rôle, ce que la règle 3 interdit
// explicitement. Même arbitrage pour Dialogs (MatDialog = formulaires/contenu,
// p-confirmDialog = confirmations simples uniquement) et Toast/Snackbar (p-toast
// partout, pas de MatSnackBar).
// MessageService/ConfirmationService (état applicatif) sont fournis au niveau racine
// dans app.config.ts, pas ici, pour rester des singletons uniques sur toute l'app.
const PRIMENG_MODULES = [
  TableModule,
  ToastModule,
  ConfirmDialogModule,
  FileUploadModule,
  TagModule,
  BadgeModule,
  ChartModule,
  TimelineModule,
  ButtonModule,
];

@NgModule({
  imports: PRIMENG_MODULES,
  exports: PRIMENG_MODULES,
})
export class PrimeNgModule {}
