import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    path: 'pick-cab',
    loadComponent: () => import('./pages/ride-booking/ride-booking').then((m) => m.RideBooking),
  },
  {
    path: 'add-ride',
    loadComponent: () => import('./pages/add-ride/add-ride').then((m) => m.AddRide),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
