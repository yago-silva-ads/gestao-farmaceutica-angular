import { Routes } from '@angular/router';
import { Cadastrar } from './pages/cadastrar/cadastrar';
import { Consultar } from './pages/consultar/consultar';
import { Alterar } from './pages/alterar/alterar';
import { Excluir } from './pages/excluir/excluir';
import { Listagem } from './pages/listagem/listagem';

export const routes: Routes = [
  { path: '', component: Listagem },
  { path: 'cadastrar', component: Cadastrar, title:'Cadastrar' },
  { path: 'consultar', component: Consultar },
  { path: 'alterar/:id', component: Alterar },
  { path: 'excluir', component: Excluir },
  { path: 'listagem', component: Listagem },
  { path: '**', redirectTo: 'consultar' }
];