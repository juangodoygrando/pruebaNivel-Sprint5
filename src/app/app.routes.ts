import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home.component';
import { CardComponent } from './features/card/card.component';
import { ListComponent } from './features/list/list.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'country',
    component: ListComponent,
  },
  {
    path: 'country/:countryId',
    component: CardComponent,
  },
  {
    path: '**',
    component: HomeComponent,
  },
];
