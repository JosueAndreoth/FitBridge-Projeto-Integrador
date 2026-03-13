import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { AlunoService } from '../../../core/services/aluno.service';
import { PlanoTreinoResponse, TreinoExercicioResponse } from '../../../models/models';

@Component({
  selector: 'app-meu-plano',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatToolbarModule, MatIconModule, MatExpansionModule, MatChipsModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/aluno/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Meu Plano de Treino</span>
    </mat-toolbar>
    <div class="page-container">
      <div *ngIf="plano; else semPlano">
        <mat-card style="margin-bottom:16px">
          <mat-card-header>
            <mat-card-title>{{ plano.nome }}</mat-card-title>
            <mat-card-subtitle>Personal: {{ plano.personalNome }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <p *ngIf="plano.descricao">{{ plano.descricao }}</p>
            <p>Início: {{ plano.dataInicio | date:'dd/MM/yyyy' }} — Fim: {{ plano.dataFim | date:'dd/MM/yyyy' }}</p>
          </mat-card-content>
        </mat-card>
        <ng-container *ngFor="let dia of diasSemana">
          <mat-card *ngIf="exerciciosPorDia(dia).length > 0" style="margin-bottom:12px">
            <mat-card-header><mat-card-title>{{ dia }}</mat-card-title></mat-card-header>
            <mat-card-content>
              <div *ngFor="let e of exerciciosPorDia(dia)" class="exercicio-row">
                <div class="exercicio-info">
                  <strong>{{ e.exercicioNome }}</strong>
                  <small>{{ e.grupoMuscular }}</small>
                </div>
                <div class="exercicio-params">
                  <mat-chip>{{ e.series }}x{{ e.repeticoes }}</mat-chip>
                  <mat-chip *ngIf="e.cargaKg">{{ e.cargaKg }} kg</mat-chip>
                  <mat-chip *ngIf="e.descansoSeg">{{ e.descansoSeg }}s</mat-chip>
                </div>
              </div>
            </mat-card-content>
          </mat-card>
        </ng-container>
      </div>
      <ng-template #semPlano>
        <mat-card>
          <mat-card-content>
            <p>Você ainda não possui um plano de treino ativo. Aguarde seu personal trainer criar um plano para você.</p>
          </mat-card-content>
        </mat-card>
      </ng-template>
    </div>
  `,
  styles: [`
    .exercicio-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px solid #eee; }
    .exercicio-info { display: flex; flex-direction: column; }
    .exercicio-params { display: flex; gap: 6px; flex-wrap: wrap; }
  `]
})
export class MeuPlanoComponent implements OnInit {
  plano: PlanoTreinoResponse | null = null;
  diasSemana = ['SEGUNDA', 'TERCA', 'QUARTA', 'QUINTA', 'SEXTA', 'SABADO', 'DOMINGO'];

  constructor(private alunoService: AlunoService) {}

  ngOnInit(): void {
    this.alunoService.meuPlano().subscribe({ next: p => this.plano = p, error: () => {} });
  }

  exerciciosPorDia(dia: string): TreinoExercicioResponse[] {
    return this.plano?.exercicios.filter(e => e.diaSemana === dia) ?? [];
  }
}
