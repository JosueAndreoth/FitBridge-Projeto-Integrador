import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, RouterLink,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatButtonModule, MatSelectModule, MatSnackBarModule
  ],
  template: `
    <div class="register-container">
      <mat-card class="register-card">
        <mat-card-header>
          <mat-card-title>FitBridge</mat-card-title>
          <mat-card-subtitle>Criar nova conta</mat-card-subtitle>
        </mat-card-header>
        <mat-card-content>
          <form [formGroup]="form" (ngSubmit)="submit()">
            <mat-form-field class="full-width">
              <mat-label>Nome completo</mat-label>
              <input matInput formControlName="nome" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Email</mat-label>
              <input matInput type="email" formControlName="email" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Senha</mat-label>
              <input matInput type="password" formControlName="senha" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Telefone</mat-label>
              <input matInput formControlName="telefone" />
            </mat-form-field>
            <mat-form-field class="full-width">
              <mat-label>Perfil</mat-label>
              <mat-select formControlName="perfil">
                <mat-option value="PERSONAL">Personal Trainer</mat-option>
                <mat-option value="ALUNO">Aluno</mat-option>
              </mat-select>
            </mat-form-field>
            <ng-container *ngIf="form.get('perfil')?.value === 'PERSONAL'">
              <mat-form-field class="full-width">
                <mat-label>CREF</mat-label>
                <input matInput formControlName="cref" />
              </mat-form-field>
              <mat-form-field class="full-width">
                <mat-label>Especialidade</mat-label>
                <input matInput formControlName="especialidade" />
              </mat-form-field>
            </ng-container>
            <button mat-raised-button color="primary" class="full-width" type="submit" [disabled]="loading">
              Cadastrar
            </button>
          </form>
        </mat-card-content>
        <mat-card-actions>
          <a mat-button routerLink="/login">Já tenho conta</a>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .register-container {
      display: flex; justify-content: center; align-items: center;
      min-height: 100vh; background: linear-gradient(135deg, #1976d2, #42a5f5);
      padding: 24px;
    }
    .register-card { width: 420px; padding: 16px; }
    .full-width { width: 100%; margin-bottom: 12px; }
    mat-card-title { font-size: 28px; font-weight: bold; color: #1976d2; }
  `]
})
export class RegisterComponent {
  form = this.fb.group({
    nome: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    telefone: [''],
    perfil: ['PERSONAL', Validators.required],
    cref: [''],
    especialidade: ['']
  });
  loading = false;

  constructor(private fb: FormBuilder, private auth: AuthService,
              private router: Router, private snack: MatSnackBar) {}

  submit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.auth.register(this.form.value as any).subscribe({
      next: res => {
        if (res.perfil === 'PERSONAL') this.router.navigate(['/personal/dashboard']);
        else this.router.navigate(['/aluno/dashboard']);
      },
      error: err => {
        this.snack.open(err.error?.message || 'Erro ao cadastrar', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }
}
