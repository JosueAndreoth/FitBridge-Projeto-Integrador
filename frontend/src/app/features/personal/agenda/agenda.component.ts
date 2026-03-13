import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from '../../../core/services/personal.service';
import { AgendamentoResponse } from '../../../models/models';

@Component({
  selector: 'app-agenda',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatIconModule, MatToolbarModule, MatChipsModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Agenda</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card *ngFor="let a of agendamentos" class="agendamento-card">
        <mat-card-header>
          <mat-card-title>{{ a.alunoNome }}</mat-card-title>
          <mat-card-subtitle>{{ a.servicoNome }} — {{ a.dataHora | date:'dd/MM/yyyy HH:mm' }}</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <span class="status-badge" [class]="a.status.toLowerCase()">{{ a.status }}</span>
          <p *ngIf="a.observacao">{{ a.observacao }}</p>
        </mat-card-content>
        <mat-card-actions *ngIf="a.status === 'PENDENTE'">
          <button mat-button color="primary" (click)="confirmar(a)">
            <mat-icon>check</mat-icon> Confirmar
          </button>
          <button mat-button color="warn" (click)="cancelar(a)">
            <mat-icon>close</mat-icon> Cancelar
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
  `]
})
export class AgendaComponent implements OnInit {
  agendamentos: AgendamentoResponse[] = [];

  constructor(private personalService: PersonalService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.personalService.listarAgenda().subscribe(a => this.agendamentos = a);
  }

  confirmar(a: AgendamentoResponse): void {
    this.personalService.confirmarAgendamento(a.id).subscribe({
      next: updated => {
        const idx = this.agendamentos.findIndex(x => x.id === a.id);
        if (idx >= 0) this.agendamentos[idx] = updated;
        this.snack.open('Agendamento confirmado', 'Fechar', { duration: 2000 });
      }
    });
  }

  cancelar(a: AgendamentoResponse): void {
    this.personalService.cancelarAgendamento(a.id).subscribe({
      next: updated => {
        const idx = this.agendamentos.findIndex(x => x.id === a.id);
        if (idx >= 0) this.agendamentos[idx] = updated;
        this.snack.open('Agendamento cancelado', 'Fechar', { duration: 2000 });
      }
    });
  }
}
