import { Routes } from '@angular/router';
import { LoginComponent } from './ui/login.component';
import { BoardComponent } from './ui/board.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: BoardComponent }
];
