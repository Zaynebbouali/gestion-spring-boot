
import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard';
import { CategoryComponent } from './components/category/category';
import { VenueComponent } from './components/venue/venue';
import { LoginComponent } from './components/login/login';
import { EventComponent } from './components/event/event';
import { SpeakerComponent } from './components/speaker/speaker';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'categories', component: CategoryComponent },
  { path: 'venues', component: VenueComponent },
  { path: 'events', component: EventComponent },
  { path: 'speakers', component: SpeakerComponent },
  { path: '**', redirectTo: 'login' }
];
