import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { PersonalService } from '../../../core/services/personal.service';
import { AuthService } from '../../../core/services/auth.service';
import { AgendamentoResponse, AlunoResponse } from '../../../models/models';

@Component({
  selector: 'app-dashboard-personal',
  standalone: true,
  imports: [CommonModule, RouterLink, MatCardModule, MatButtonModule, MatIconModule, MatToolbarModule],
  template: `
    <mat-toolbar color="primary">
      <span>FitBridge — Personal</span>
      <span class="spacer"></span>
      <span>{{ nome }}</span>
      <button mat-icon-button (click)="logout()"><mat-icon>logout</mat-icon></button>
    </mat-toolbar>
    <div class="page-container">
      <div class="cards-row">
        <mat-card class="stat-card">
          <mat-card-content>
            <mat-icon color="primary">group</mat-icon>
            <h2>{{ totalAlunos }}</h2>
            <p>Total de Alunos</p>
          </mat-card-content>
        </mat-card>
        <mat-card class="stat-card">
          <mat-card-content>
            <mat-icon color="accent">event</mat-icon>
            <h2>{{ sessoesHoje }}</h2>
            <p>Sessões Hoje</p>
          </mat-card-content>
        </mat-card>
        <mat-card class="stat-card">
          <mat-card-content>
            <mat-icon color="warn">pending</mat-icon>
            <h2>{{ agendamentosPendentes }}</h2>
            <p>Agendamentos Pendentes</p>
          </mat-card-content>
        </mat-card>
      </div>
      <div class="actions-row">
        <a mat-raised-button color="primary" routerLink="/personal/alunos">Gerenciar Alunos</a>
        <a mat-raised-button color="accent" routerLink="/personal/agenda">Ver Agenda</a>
        <a mat-raised-button routerLink="/personal/servicos">Serviços</a>
        <a mat-raised-button routerLink="/personal/planos">Planos de Treino</a>
      </div>
      <mat-card>
        <mat-card-header><mat-card-title>Próximos Agendamentos</mat-card-title></mat-card-header>
        <mat-card-content>
          <div *ngFor="let a of proximosAgendamentos" class="agendamento-item">
            <strong>{{ a.alunoNome }}</strong> — {{ a.servicoNome }}
            <span class="data">{{ a.dataHora | date:'dd/MM/yyyy HH:mm' }}</span>
            <span class="status" [class]="a.status.toLowerCase()">{{ a.status }}</span>
          </div>
          <p *ngIf="proximosAgendamentos.length === 0">Nenhum agendamento encontrado.</p>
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
    .agendamento-item { display: flex; align-items: center; gap: 12px; padding: 8px 0; border-bottom: 1px solid #eee; }
    .data { color: #666; font-size: 13px; }
    .status { padding: 2px 8px; border-radius: 12px; font-size: 12px; font-weight: 500; }
    .pendente { background: #fff3e0; color: #e65100; }
    .confirmado { background: #e8f5e9; color: #1b5e20; }
    .cancelado { background: #ffebee; color: #b71c1c; }
    .spacer { flex: 1 1 auto; }
  `]
})
export class DashboardPersonalComponent implements OnInit {
  totalAlunos = 0;
  sessoesHoje = 0;
  agendamentosPendentes = 0;
  proximosAgendamentos: AgendamentoResponse[] = [];
  nome = '';

  constructor(private personalService: PersonalService, private auth: AuthService) {}

  ngOnInit(): void {
    this.nome = this.auth.getUserNome() || '';
    this.personalService.listarAlunos().subscribe(a => this.totalAlunos = a.length);
    this.personalService.listarAgenda().subscribe(ag => {
      const hoje = new Date().toDateString();
      this.sessoesHoje = ag.filter(a => new Date(a.dataHora).toDateString() === hoje).length;
      this.agendamentosPendentes = ag.filter(a => a.status === 'PENDENTE').length;
      this.proximosAgendamentos = ag.slice(0, 5);
    });
  }

  logout(): void { this.auth.logout(); }
}
