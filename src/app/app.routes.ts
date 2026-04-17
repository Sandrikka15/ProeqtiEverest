import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
{
  path: '',
  component: Home,
  pathMatch: 'full'
},
  {
    path : "home",
    loadComponent : () => import('./home/home').then(m => m.Home)
  },
  {
    path : "details",
    loadComponent : () => import('./details/details').then(m => m.Details)
  },
  {
    path : "**",
    loadComponent : () => import('./error/error').then(m => m.Error)
  },
  {
    path : "booked",
    loadComponent : () => import('./booked/booked').then(m => m.Booked)
  },
  {
    path : "hotels",
    loadComponent : () => import('./hotels/hotels').then(m => m.Hotels)
  },
  {
    path : "rooms",
    loadComponent : () => import('./rooms/rooms').then(m => m.Rooms)
  },
  {
    path: "login",
    loadComponent: () => import('./login/login').then(m => m.Login)
  },
  {
    path: "register",
    loadComponent: () => import('./register/register').then(m => m.Register)
  }
];
