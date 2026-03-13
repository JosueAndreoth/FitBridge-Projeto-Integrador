import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { PersonalService } from '../../../../core/services/personal.service';
import { EvolucaoFisicaResponse } from '../../../../models/models';

@Component({
  selector: 'app-relatorio-aluno',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatToolbarModule, MatIconModule, MatTableModule, BaseChartDirective
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/alunos"><mat-icon>arrow_back</mat-icon></button>
      <span>Relatório de Evolução</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card *ngIf="evolucoes.length > 0">
        <mat-card-header><mat-card-title>Evolução de Peso</mat-card-title></mat-card-header>
        <mat-card-content>
          <canvas baseChart [data]="pesoChartData" [options]="chartOptions" type="line"></canvas>
        </mat-card-content>
      </mat-card>
      <mat-card style="margin-top:16px">
        <mat-card-header><mat-card-title>Histórico de Medidas</mat-card-title></mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="evolucoes" class="full-width">
            <ng-container matColumnDef="data"><th mat-header-cell *matHeaderCellDef>Data</th><td mat-cell *matCellDef="let e">{{ e.dataRegistro | date:'dd/MM/yyyy' }}</td></ng-container>
            <ng-container matColumnDef="peso"><th mat-header-cell *matHeaderCellDef>Peso</th><td mat-cell *matCellDef="let e">{{ e.pesoKg }} kg</td></ng-container>
            <ng-container matColumnDef="cintura"><th mat-header-cell *matHeaderCellDef>Cintura</th><td mat-cell *matCellDef="let e">{{ e.cinturaCm }} cm</td></ng-container>
            <ng-container matColumnDef="peito"><th mat-header-cell *matHeaderCellDef>Peito</th><td mat-cell *matCellDef="let e">{{ e.peitoCm }} cm</td></ng-container>
            <ng-container matColumnDef="quadril"><th mat-header-cell *matHeaderCellDef>Quadril</th><td mat-cell *matCellDef="let e">{{ e.quadrilCm }} cm</td></ng-container>
            <tr mat-header-row *matHeaderRowDef="colunas"></tr>
            <tr mat-row *matRowDef="let row; columns: colunas;"></tr>
          </table>
          <p *ngIf="evolucoes.length === 0">Nenhum registro de evolução encontrado.</p>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.full-width { width: 100%; }`]
})
export class RelatorioAlunoComponent implements OnInit {
  evolucoes: EvolucaoFisicaResponse[] = [];
  colunas = ['data', 'peso', 'cintura', 'peito', 'quadril'];

  pesoChartData: ChartData<'line'> = { labels: [], datasets: [{ label: 'Peso (kg)', data: [], borderColor: '#1976d2', tension: 0.3 }] };
  chartOptions: ChartOptions<'line'> = { responsive: true };

  constructor(private route: ActivatedRoute, private personalService: PersonalService) {}

  ngOnInit(): void {
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.personalService.relatorioAluno(id).subscribe(e => {
      this.evolucoes = e;
      this.pesoChartData = {
        labels: e.map(x => x.dataRegistro),
        datasets: [{ label: 'Peso (kg)', data: e.map(x => x.pesoKg ?? 0), borderColor: '#1976d2', tension: 0.3 }]
      };
    });
  }
}
