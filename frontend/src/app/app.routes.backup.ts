import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { CategoryComponent } from './components/category/category';
import { VenueComponent } from './components/venue/venue';
import { LoginComponent } from './components/login/login';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'categories', component: CategoryComponent },
  { path: 'venues', component: VenueComponent },
  { path: '**', redirectTo: 'login' }
];