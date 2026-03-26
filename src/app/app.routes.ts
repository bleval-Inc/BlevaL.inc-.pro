import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'classes', loadComponent: () => import('./classes/classes').then(m => m.ClassesPageComponent) },
  { path: 'memberships', loadComponent: () => import('./memberships/memberships').then(m => m.MembershipsPageComponent) },
  { path: 'trainers', loadComponent: () => import('./trainers/trainers').then(m => m.TrainersPageComponent) },
  { path: 'about', loadComponent: () => import('./about/about').then(m => m.AboutComponent) },
  { path: 'contact', loadComponent: () => import('./contact/contact').then(m => m.ContactComponent) },

  { path: '**', redirectTo: '' }
];
