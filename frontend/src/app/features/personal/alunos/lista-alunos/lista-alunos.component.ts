import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from '../../../../core/services/personal.service';
import { AlunoResponse } from '../../../../models/models';

@Component({
  selector: 'app-lista-alunos',
  standalone: true,
  imports: [
    CommonModule, RouterLink, MatTableModule, MatButtonModule,
    MatIconModule, MatCardModule, MatToolbarModule,
    MatFormFieldModule, MatInputModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Meus Alunos</span>
      <span class="spacer"></span>
      <a mat-raised-button color="accent" routerLink="/personal/alunos/novo">
        <mat-icon>add</mat-icon> Novo Aluno
      </a>
    </mat-toolbar>
    <div class="page-container">
      <mat-form-field>
        <mat-label>Buscar</mat-label>
        <input matInput (input)="filtrar($event)" placeholder="Nome ou email..." />
        <mat-icon matSuffix>search</mat-icon>
      </mat-form-field>
      <mat-card>
        <table mat-table [dataSource]="alunosFiltrados" class="full-width">
          <ng-container matColumnDef="nome">
            <th mat-header-cell *matHeaderCellDef>Nome</th>
            <td mat-cell *matCellDef="let a">{{ a.nome }}</td>
          </ng-container>
          <ng-container matColumnDef="email">
            <th mat-header-cell *matHeaderCellDef>Email</th>
            <td mat-cell *matCellDef="let a">{{ a.email }}</td>
          </ng-container>
          <ng-container matColumnDef="objetivo">
            <th mat-header-cell *matHeaderCellDef>Objetivo</th>
            <td mat-cell *matCellDef="let a">{{ a.objetivo }}</td>
          </ng-container>
          <ng-container matColumnDef="acoes">
            <th mat-header-cell *matHeaderCellDef>Ações</th>
            <td mat-cell *matCellDef="let a">
              <a mat-icon-button [routerLink]="['/personal/alunos', a.id, 'editar']" color="primary">
                <mat-icon>edit</mat-icon>
              </a>
              <a mat-icon-button [routerLink]="['/personal/alunos', a.id, 'evolucao']" color="accent">
                <mat-icon>monitor_weight</mat-icon>
              </a>
              <a mat-icon-button [routerLink]="['/personal/alunos', a.id, 'relatorio']">
                <mat-icon>bar_chart</mat-icon>
              </a>
              <button mat-icon-button color="warn" (click)="remover(a)">
                <mat-icon>delete</mat-icon>
              </button>
            </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="colunas"></tr>
          <tr mat-row *matRowDef="let row; columns: colunas;"></tr>
        </table>
        <p *ngIf="alunosFiltrados.length === 0" style="padding:16px">Nenhum aluno encontrado.</p>
      </mat-card>
    </div>
  `,
  styles: [`.spacer { flex: 1 1 auto; } .full-width { width: 100%; }`]
})
export class ListaAlunosComponent implements OnInit {
  alunos: AlunoResponse[] = [];
  alunosFiltrados: AlunoResponse[] = [];
  colunas = ['nome', 'email', 'objetivo', 'acoes'];

  constructor(private personalService: PersonalService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.personalService.listarAlunos().subscribe(a => {
      this.alunos = a;
      this.alunosFiltrados = a;
    });
  }

  filtrar(event: Event): void {
    const q = (event.target as HTMLInputElement).value.toLowerCase();
    this.alunosFiltrados = this.alunos.filter(a =>
      a.nome.toLowerCase().includes(q) || a.email.toLowerCase().includes(q)
    );
  }

  remover(aluno: AlunoResponse): void {
    if (confirm(`Remover aluno ${aluno.nome}?`)) {
      this.personalService.removerAluno(aluno.id).subscribe({
        next: () => {
          this.alunos = this.alunos.filter(a => a.id !== aluno.id);
          this.alunosFiltrados = this.alunosFiltrados.filter(a => a.id !== aluno.id);
          this.snack.open('Aluno removido', 'Fechar', { duration: 2000 });
        },
        error: () => this.snack.open('Erro ao remover aluno', 'Fechar', { duration: 3000 })
      });
    }
  }
}
