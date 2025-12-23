import { SnowComponent } from './snow/snow.component';

import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },

  // MODULES START
  { path: 'snow', component: SnowComponent },
  // MODULES END

  { path: '**', redirectTo: '/dashboard' }
];
