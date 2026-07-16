import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FlowStep {
  title: string;
  description: string;
}

@Component({
  selector: 'app-auth-branding',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './auth-branding.html',
  styleUrls: ['./auth-branding.scss']
})
export class AuthBrandingComponent {
  @Input() activeStep = 1;
  readonly currentYear = new Date().getFullYear();

  readonly steps: FlowStep[] = [
    { title: 'Créez votre compte', description: 'Inscrivez-vous en quelques instants sur l\'espace stages BNA.' },
    { title: 'Postulez à une offre', description: 'Consultez les offres de stage disponibles et déposez votre candidature.' },
    { title: 'Suivez votre dossier', description: 'Suivez en temps réel l\'avancement de votre candidature.' },
    { title: 'Rejoignez la BNA', description: 'Intégrez vos encadrants et démarrez votre stage à la Banque Nationale Agricole.' }
  ];
}
