import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AlunoService } from '../../../core/services/aluno.service';
import { AuthService } from '../../../core/services/auth.service';
import { AgendamentoResponse, PlanoTreinoResponse } from '../../../models/models';

@Component({
  selector: 'app-dashboard-aluno',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatToolbarModule],
  template: `
    <mat-toolbar color="primary">
      <span>FitBridge — Aluno</span>
      <span class="spacer"></span>
      <span>{{ nome }}</span>
      <button mat-icon-button (click)="logout()"><mat-icon>logout</mat-icon></button>
    </mat-toolbar>
    <div class="page-container">
      <div class="cards-row">
        <mat-card class="stat-card" routerLink="/aluno/plano" style="cursor:pointer">
          <mat-card-content>
            <mat-icon color="primary">fitness_center</mat-icon>
            <p>Meu Plano de Treino</p>
            <small>{{ planoNome || 'Nenhum plano ativo' }}</small>
          </mat-card-content>
        </mat-card>
        <mat-card class="stat-card" routerLink="/aluno/agendamentos" style="cursor:pointer">
          <mat-card-content>
            <mat-icon color="accent">event</mat-icon>
            <h2>{{ totalAgendamentos }}</h2>
            <p>Agendamentos</p>
          </mat-card-content>
        </mat-card>
        <mat-card class="stat-card" routerLink="/aluno/evolucao" style="cursor:pointer">
          <mat-card-content>
            <mat-icon color="warn">monitor_weight</mat-icon>
            <p>Minha Evolução</p>
          </mat-card-content>
        </mat-card>
      </div>
      <div class="actions-row">
        <a mat-raised-button color="primary" routerLink="/aluno/plano">Ver Plano de Treino</a>
        <a mat-raised-button color="accent" routerLink="/aluno/agendar">Agendar Sessão</a>
        <a mat-raised-button routerLink="/aluno/evolucao">Minha Evolução</a>
      </div>
      <mat-card>
        <mat-card-header><mat-card-title>Próximas Sessões</mat-card-title></mat-card-header>
        <mat-card-content>
          <div *ngFor="let a of proximosSessoes" class="sessao-item">
            <strong>{{ a.servicoNome }}</strong>
            <span class="data">{{ a.dataHora | date:'dd/MM/yyyy HH:mm' }}</span>
            <span class="status" [class]="a.status.toLowerCase()">{{ a.status }}</span>
          </div>
          <p *ngIf="proximosSessoes.length === 0">Nenhuma sessão agendada.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .cards-row { display: flex; gap: 16px; margin-bottom: 24px; flex-wrap: wrap; }
    .stat-card { flex: 1; min-width: 160px; text-align: center; }
    .stat-card mat-icon { font-size: 36px; height: 36px; width: 36px; }
    .stat-card h2 { font-size: 36px; margin: 8px 0; }
    .actions-row { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
    .sessao-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid #eee; }
    .data { color: #666; font-size: 13px; }
    .status { padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 500; }
    .pendente { background: #fff3e0; color: #e65100; }
    .confirmado { background: #e8f5e9; color: #1b5e20; }
    .cancelado { background: #ffebee; color: #b71c1c; }
    .spacer { flex: 1 1 auto; }
  `]
})
export class DashboardAlunoComponent implements OnInit {
  nome = '';
  planoNome = '';
  totalAgendamentos = 0;
  proximosSessoes: AgendamentoResponse[] = [];

  constructor(private alunoService: AlunoService, private auth: AuthService) {}

  ngOnInit(): void {
    this.nome = this.auth.getUserNome() || '';
    this.alunoService.meuPlano().subscribe({ next: p => this.planoNome = p.nome, error: () => {} });
    this.alunoService.meusAgendamentos().subscribe(a => {
      this.totalAgendamentos = a.length;
      this.proximosSessoes = a.slice(0, 5);
    });
  }

  logout(): void { this.auth.logout(); }
}
