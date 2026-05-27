import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    //provideExperimentalZonlessChangeDetection(),
    provideZoneChangeDetection(
    { eventCoalescing: true }), // Keeps modern Angular performance optimal
    provideRouter(routes),                                 // Enables your login/register navigation
    provideHttpClient()                                    // Enables talking to your Spring Boot REST API
  ]
};
