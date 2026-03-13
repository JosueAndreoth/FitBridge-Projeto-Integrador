import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { PersonalService } from '../../../../core/services/personal.service';

@Component({
  selector: 'app-form-aluno',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatDatepickerModule,
    MatNativeDateModule, MatToolbarModule, MatIconModule, MatSnackBarModule
  ],
  template: `
    <mat-toolbar color="primary">
      <button mat-icon-button routerLink="/personal/alunos"><mat-icon>arrow_back</mat-icon></button>
      <span>{{ editando ? 'Editar Aluno' : 'Novo Aluno' }}</span>
    </mat-toolbar>
    <div class="page-container">
      <mat-card style="max-width:600px;margin:auto">
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field class="full-width">
              <mat-label>Nome</mat-label>
              <input matInput formControlName="nome" />
            </mat-form-field>
            <mat-form-field class="full-width" *ngIf="!editando">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" />
            </mat-form-field>
            <mat-form-field class="full-width" *ngIf="!editando">
              <mat-label>Senha</mat-label>
              <input matInput type="password" formControlName="senha" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Telefone</mat-label>
              <input matInput formControlName="telefone" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Sexo</mat-label>
              <mat-select formControlName="sexo">
                <mat-option value="MASCULINO">Masculino</mat-option>
                <mat-option value="FEMININO">Feminino</mat-option>
                <mat-option value="OUTRO">Outro</mat-option>
              </mat-select>
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Peso Inicial (kg)</mat-label>
              <input matInput type="number" formControlName="pesoInicial" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Altura (m)</mat-label>
              <input matInput type="number" step="0.01" formControlName="altura" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Objetivo</mat-label>
              <textarea matInput formControlName="objetivo" rows="3"></textarea>
            </mat-form-field>
            <div style="display:flex;gap:12px">
              <button mat-raised-button color="primary" type="submit" [disabled]="loading">Salvar</button>
              <a mat-button routerLink="/personal/alunos">Cancelar</a>
            </div>
          </form>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`.full-width { width: 100%; margin-bottom: 12px; }`]
})
export class FormAlunoComponent implements OnInit {
  editando = false;
  alunoId!: number;
  loading = false;

  form = this.fb.group({
    nome: ['', Validators.required],
    email: [''],
    senha: [''],
    telefone: [''],
    sexo: [''],
    pesoInicial: [null as number | null],
    altura: [null as number | null],
    objetivo: ['']
  });

  constructor(private fb: FormBuilder, private route: ActivatedRoute,
              private router: Router, private personalService: PersonalService,
              private snack: MatSnackBar) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editando = true;
      this.alunoId = +id;
    }
  }

  submit(): void {
    this.loading = true;
    const data = this.form.value as any;
    const obs = this.editando
      ? this.personalService.editarAluno(this.alunoId, data)
      : this.personalService.cadastrarAluno(data);
    obs.subscribe({
      next: () => {
        this.snack.open('Aluno salvo com sucesso', 'Fechar', { duration: 2000 });
        this.router.navigate(['/personal/alunos']);
      },
      error: err => {
        this.snack.open(err.error?.message || 'Erro ao salvar', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
