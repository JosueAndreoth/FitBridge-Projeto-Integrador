import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { BaseChartDirective } from 'ng2-charts';
import { ChartData, ChartOptions } from 'chart.js';
import { AlunoService } from '../../../core/services/aluno.service';
import { EvolucaoFisicaResponse } from '../../../models/models';

@Component({
  selector: 'app-minha-evolucao',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatCardModule, MatButtonModule,
    MatToolbarModule, MatIconModule, MatTableModule, BaseChartDirective
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/aluno/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Minha Evolução</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card *ngIf="evolucoes.length > 0" style="margin-bottom:16px">
        <mat-card-header><mat-card-title>Evolução de Peso</mat-card-title></mat-card-header>
        <mat-card-content>
          <canvas baseChart [data]="chartData" [options]="chartOptions" type="line"></canvas>
        </mat-card-content>
      </mat-card>
      <mat-card>
        <mat-card-header><mat-card-title>Histórico</mat-card-title></mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="evolucoes" class="full-width">
            <ng-container matColumnDef="data"><th mat-header-cell *matHeaderCellDef>Data</th><td mat-cell *matCellDef="let e">{{ e.dataRegistro | date:'dd/MM/yyyy' }}</td></ng-container>
            <ng-container matColumnDef="peso"><th mat-header-cell *matHeaderCellDef>Peso</th><td mat-cell *matCellDef="let e">{{ e.pesoKg }} kg</td></ng-container>
            <ng-container matColumnDef="cintura"><th mat-header-cell *matHeaderCellDef>Cintura</th><td mat-cell *matCellDef="let e">{{ e.cinturaCm }} cm</td></ng-container>
            <ng-container matColumnDef="peito"><th mat-header-cell *matHeaderCellDef>Peito</th><td mat-cell *matCellDef="let e">{{ e.peitoCm }} cm</td></ng-container>
            <ng-container matColumnDef="observacao"><th mat-header-cell *matHeaderCellDef>Obs</th><td mat-cell *matCellDef="let e">{{ e.observacao }}</td></ng-container>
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
export class MinhaEvolucaoComponent implements OnInit {
  evolucoes: EvolucaoFisicaResponse[] = [];
  colunas = ['data', 'peso', 'cintura', 'peito', 'observacao'];

  chartData: ChartData<'line'> = { labels: [], datasets: [{ label: 'Peso (kg)', data: [], borderColor: '#1976d2', tension: 0.3 }] };
  chartOptions: ChartOptions<'line'> = { responsive: true };

  constructor(private alunoService: AlunoService) {}

  ngOnInit(): void {
    this.alunoService.minhaEvolucao().subscribe(e => {
      this.evolucoes = e;
      this.chartData = {
        labels: e.map(x => x.dataRegistro),
        datasets: [{ label: 'Peso (kg)', data: e.map(x => x.pesoKg ?? 0), borderColor: '#1976d2', tension: 0.3 }]
      };
    });
  }
}
