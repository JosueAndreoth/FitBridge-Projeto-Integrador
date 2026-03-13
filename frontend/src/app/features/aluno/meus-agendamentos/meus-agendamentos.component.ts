import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AlunoService } from '../../../core/services/aluno.service';
import { AgendamentoResponse } from '../../../models/models';

@Component({
  selector: 'app-meus-agendamentos',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatToolbarModule, MatIconModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/aluno/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Meus Agendamentos</span>
      <span class="spacer"></span>
      <a mat-raised-button color="accent" routerLink="/aluno/agendar">
        <mat-icon>add</mat-icon> Novo
      </a>
    </mat-toolbar>
    <div class="page-container">
      <mat-card *ngFor="let a of agendamentos" class="agendamento-card">
        <mat-card-header>
          <mat-card-title>{{ a.servicoNome }}</mat-card-title>
          <mat-card-subtitle>{{ a.dataHora | date:'dd/MM/yyyy HH:mm' }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <span class="status-badge" [class]="a.status.toLowerCase()">{{ a.status }}</span>
          <p *ngIf="a.observacao" style="margin-top:8px">{{ a.observacao }}</p>
        </mat-card-content>
        <mat-card-actions *ngIf="a.status === 'PENDENTE' || a.status === 'CONFIRMADO'">
          <button mat-button color="warn" (click)="cancelar(a)">
            <mat-icon>cancel</mat-icon> Cancelar
          </button>
        </mat-card-actions>
      </mat-card>
      <p *ngIf="agendamentos.length === 0">Nenhum agendamento encontrado.</p>
    </div>
  `,
  styles: [`
    .agendamento-card { margin-bottom: 12px; }
    .status-badge { padding: 4px 10px; border-radius: 12px; font-size: 12px; font-weight: 500; }
    .pendente { background: #fff3e0; color: #e65100; }
    .confirmado { background: #e8f5e9; color: #1b5e20; }
    .cancelado { background: #ffebee; color: #b71c1c; }
    .concluido { background: #e3f2fd; color: #0d47a1; }
    .spacer { flex: 1 1 auto; }
  `]
})
export class MeusAgendamentosComponent implements OnInit {
  agendamentos: AgendamentoResponse[] = [];

  constructor(private alunoService: AlunoService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.alunoService.meusAgendamentos().subscribe(a => this.agendamentos = a);
  }

  cancelar(a: AgendamentoResponse): void {
    if (confirm('Cancelar este agendamento?')) {
      this.alunoService.cancelarAgendamento(a.id).subscribe({
        next: updated => {
          const idx = this.agendamentos.findIndex(x => x.id === a.id);
          if (idx >= 0) this.agendamentos[idx] = updated;
          this.snack.open('Agendamento cancelado', 'Fechar', { duration: 2000 });
        },
        error: () => this.snack.open('Erro ao cancelar', 'Fechar', { duration: 3000 })
      });
    }
  }
}
