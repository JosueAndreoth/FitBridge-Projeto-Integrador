import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatDialogModule, MatDialog } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { PersonalService } from '../../../core/services/personal.service';
import { ServicoResponse } from '../../../models/models';

@Component({
  selector: 'app-servicos',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatIconModule, MatToolbarModule,
    MatDialogModule, MatSnackBarModule, MatSlideToggleModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/dashboard"><mat-icon>arrow_back</mat-icon></button>
      <span>Serviços</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card style="margin-bottom:24px">
        <mat-card-header>
          <mat-card-title>{{ editando ? 'Editar Serviço' : 'Novo Serviço' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="salvar()">
            <mat-form-field class="full-width">
              <mat-label>Nome</mat-label>
              <input matInput formControlName="nome" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Descrição</mat-label>
              <textarea matInput formControlName="descricao" rows="2"></textarea>
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Preço (R$)</mat-label>
              <input matInput type="number" step="0.01" formControlName="preco" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Duração (min)</mat-label>
              <input matInput type="number" formControlName="duracaoMin" />
            </mat-form-field>
            <div style="display:flex;gap:12px;margin-top:8px">
              <button mat-raised-button color="primary" type="submit">Salvar</button>
              <button mat-button type="button" (click)="cancelarEdicao()">Cancelar</button>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
      <mat-card *ngFor="let s of servicos" class="servico-card">
        <mat-card-header>
          <mat-card-title>{{ s.nome }}</mat-card-title>
          <mat-card-subtitle>R$ {{ s.preco | number:'1.2-2' }} — {{ s.duracaoMin }} min</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>{{ s.descricao }}</mat-card-content>
        <mat-card-actions>
          <button mat-icon-button color="primary" (click)="editar(s)"><mat-icon>edit</mat-icon></button>
          <button mat-icon-button color="warn" (click)="remover(s)"><mat-icon>delete</mat-icon></button>
          <span [style.color]="s.ativo ? 'green' : 'red'">{{ s.ativo ? 'Ativo' : 'Inativo' }}</span>
        </mat-card-actions>
      </mat-card>
      <p *ngIf="servicos.length === 0">Nenhum serviço cadastrado.</p>
    </div>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 12px; } .servico-card { margin-bottom: 12px; }`]
})
export class ServicosComponent implements OnInit {
  servicos: ServicoResponse[] = [];
  editando = false;
  editandoId!: number;

  form = this.fb.group({
    nome: ['', Validators.required],
    descricao: [''],
    preco: [null as number | null, Validators.required],
    duracaoMin: [null as number | null],
    ativo: [true]
  });

  constructor(private fb: FormBuilder, private personalService: PersonalService,
              private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.personalService.listarServicos().subscribe(s => this.servicos = s);
  }

  salvar(): void {
    if (this.form.invalid) return;
    const obs = this.editando
      ? this.personalService.editarServico(this.editandoId, this.form.value as any)
      : this.personalService.criarServico(this.form.value as any);
    obs.subscribe({
      next: () => {
        this.snack.open('Serviço salvo', 'Fechar', { duration: 2000 });
        this.personalService.listarServicos().subscribe(s => this.servicos = s);
        this.cancelarEdicao();
      },
      error: () => this.snack.open('Erro ao salvar', 'Fechar', { duration: 3000 })
    });
  }

  editar(s: ServicoResponse): void {
    this.editando = true;
    this.editandoId = s.id;
    this.form.patchValue({ nome: s.nome, descricao: s.descricao, preco: s.preco, duracaoMin: s.duracaoMin, ativo: s.ativo });
  }

  cancelarEdicao(): void {
    this.editando = false;
    this.form.reset({ ativo: true });
  }

  remover(s: ServicoResponse): void {
    if (confirm(`Remover serviço "${s.nome}"?`)) {
      this.personalService.removerServico(s.id).subscribe({
        next: () => {
          this.servicos = this.servicos.filter(x => x.id !== s.id);
          this.snack.open('Serviço removido', 'Fechar', { duration: 2000 });
        }
      });
    }
  }
}
