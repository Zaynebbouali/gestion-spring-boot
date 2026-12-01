
import { Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard';
import { CategoryComponent } from './components/category/category';
import { VenueComponent } from './components/venue/venue';
import { LoginComponent } from './components/login/login';

import { authGuard } from './guards/auth.guard';
import { SpeakerComponent } from './components/speaker/speaker';
import { EventComponent } from './components/event/event';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'categories',
    component: CategoryComponent,
    canActivate: [authGuard]
  },

  {
    path: 'venues',
    component: VenueComponent,
    canActivate: [authGuard]
  },

  { path: 'events', component: EventComponent, canActivate: [authGuard]},

  { path: 'speakers', component: SpeakerComponent, canActivate: [authGuard]},

  { path: '**', redirectTo: 'login' }

];
