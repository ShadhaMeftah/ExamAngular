import { Routes } from '@angular/router';
import { BookList } from './components/book-list/book-list';
import { BookDetails } from './components/book-details/book-details';

export const routes: Routes = [
    //Chaque route est un objet
    { path: '', component: BookList },
  { path: 'works/:id', component: BookDetails },
  { path: '**', component: BookList }
];
