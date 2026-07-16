import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';
import { ConfirmationService } from 'primeng/api';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { BnaPreset } from './core/config/bna-primeng-preset';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAnimationsAsync(),
    providePrimeNG({
      theme: {
        preset: BnaPreset,
        options: { darkModeSelector: false },
      },
      translation: {
        accept: 'Oui',
        reject: 'Non',
        today: "Aujourd'hui",
        clear: 'Effacer',
        emptyMessage: 'Aucun résultat',
        emptyFilterMessage: 'Aucun résultat trouvé',
      },
    }),
    MessageService,
    ConfirmationService,
  ]
};
