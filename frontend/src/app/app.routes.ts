
import { Routes } from '@angular/router';

import { DashboardComponent } from './components/dashboard/dashboard';
import { CategoryComponent } from './components/category/category';
import { VenueComponent } from './components/venue/venue';
import { LoginComponent } from './components/login/login';
import { SpeakerComponent } from './components/speaker/speaker';
import { EventComponent } from './components/event/event';
import { UserComponent } from './components/user/user';
import { ReservationComponent } from './components/reservation/reservation';
import { UserSpaceComponent } from './user-space/user-space';
import { MyReservationsComponent } from './my-reservations/my-reservations';

import { authGuard } from './guards/auth.guard';
import { userGuard } from './UserGuard/user.guard';

export const routes: Routes = [

  // Connexion
  { path: 'login', component: LoginComponent },

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Espace Admin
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
  {
    path: 'events',
    component: EventComponent,
    canActivate: [authGuard]
  },
  {
    path: 'speakers',
    component: SpeakerComponent,
    canActivate: [authGuard]
  },
  {
    path: 'users',
    component: UserComponent,
    canActivate: [authGuard]
  },
  {
    path: 'reservations',
    component: ReservationComponent,
    canActivate: [authGuard]
  },

  // Espace User
  {
    path: 'user',
    component: UserSpaceComponent,
    canActivate: [userGuard],
    children: [
      {
        path: 'my-reservations',
        component: MyReservationsComponent
      }
    ]
  },

  // Route inconnue
  { path: '**', redirectTo: 'login' }
];
