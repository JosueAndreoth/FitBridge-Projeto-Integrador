import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  {
    path: 'login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'acesso-negado',
    loadComponent: () => import('./shared/acesso-negado/acesso-negado.component').then(m => m.AcessoNegadoComponent)
  },
  {
    path: 'personal',
    canActivate: [authGuard, roleGuard('PERSONAL')],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/personal/dashboard/dashboard-personal.component').then(m => m.DashboardPersonalComponent) },
      { path: 'alunos', loadComponent: () => import('./features/personal/alunos/lista-alunos/lista-alunos.component').then(m => m.ListaAlunosComponent) },
      { path: 'alunos/novo', loadComponent: () => import('./features/personal/alunos/form-aluno/form-aluno.component').then(m => m.FormAlunoComponent) },
      { path: 'alunos/:id/editar', loadComponent: () => import('./features/personal/alunos/form-aluno/form-aluno.component').then(m => m.FormAlunoComponent) },
      { path: 'agenda', loadComponent: () => import('./features/personal/agenda/agenda.component').then(m => m.AgendaComponent) },
      { path: 'servicos', loadComponent: () => import('./features/personal/servicos/servicos.component').then(m => m.ServicosComponent) },
      { path: 'planos', loadComponent: () => import('./features/personal/planos/plano-treino/plano-treino.component').then(m => m.PlanoTreinoComponent) },
      { path: 'alunos/:id/evolucao', loadComponent: () => import('./features/personal/evolucao/evolucao-form/evolucao-form.component').then(m => m.EvolucaoFormComponent) },
      { path: 'alunos/:id/relatorio', loadComponent: () => import('./features/personal/evolucao/relatorio-aluno/relatorio-aluno.component').then(m => m.RelatorioAlunoComponent) }
    ]
  },
  {
    path: 'aluno',
    canActivate: [authGuard, roleGuard('ALUNO')],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./features/aluno/dashboard/dashboard-aluno.component').then(m => m.DashboardAlunoComponent) },
      { path: 'plano', loadComponent: () => import('./features/aluno/meu-plano/meu-plano.component').then(m => m.MeuPlanoComponent) },
      { path: 'evolucao', loadComponent: () => import('./features/aluno/minha-evolucao/minha-evolucao.component').then(m => m.MinhaEvolucaoComponent) },
      { path: 'agendar', loadComponent: () => import('./features/aluno/agendar-sessao/agendar-sessao.component').then(m => m.AgendarSessaoComponent) },
      { path: 'agendamentos', loadComponent: () => import('./features/aluno/meus-agendamentos/meus-agendamentos.component').then(m => m.MeusAgendamentosComponent) }
    ]
  },
  { path: '**', redirectTo: '/login' }
];
