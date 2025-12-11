import { Routes } from '@angular/router';
import { CadastrarTarefas } from './cadastrar-tarefas/cadastrar-tarefas';
import { ConsultarTarefas } from './consultar-tarefas/consultar-tarefas';
import { EditarTarefas } from './editar-tarefas/editar-tarefas';

export const routes: Routes = [
  {
    path: 'cadastrar-tarefas',
    component: CadastrarTarefas,
  },
  {
    path: 'consultar-tarefas',
    component: ConsultarTarefas,
  },
  // editar sem ID: abre a tela e você decide o fluxo (seleção/lista)
  {
    path: 'editar-tarefas',
    component: EditarTarefas,
  },
  // editar com ID: vai direto para edição
  {
    path: 'editar-tarefas/:id',
    component: EditarTarefas,
  },
  {
    path: '',
    redirectTo: '/consultar-tarefas',
    pathMatch: 'full',
  },
  // wildcard para rotas inválidas
  {
    path: '**',
    redirectTo: '/consultar-tarefas',
  },
];
