import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { AuthService } from '../../../services/auth.service'

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card shadow mt-5">
            <div class="card-header bg-success text-white text-center">
              <h3><i class="fas fa-sign-in-alt me-2"></i>Iniciar Sesión</h3>
            </div>
            <div class="card-body">
              <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
                <div class="mb-3">
                  <label for="email" class="form-label">Email</label>
                  <input
                    type="email"
                    class="form-control"
                    id="email"
                    name="email"
                    [(ngModel)]="loginData.email"
                    required
                    email
                    #email="ngModel"
                    [class.is-invalid]="email.invalid && email.touched"
                  >
                  <div class="invalid-feedback" *ngIf="email.invalid && email.touched">
                    <span *ngIf="email.errors?.['required']">El email es requerido</span>
                    <span *ngIf="email.errors?.['email']">Formato de email inválido</span>
                  </div>
                </div>

                <div class="mb-3">
                  <label for="password" class="form-label">Contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="password"
                    name="password"
                    [(ngModel)]="loginData.password"
                    required
                    #password="ngModel"
                    [class.is-invalid]="password.invalid && password.touched"
                  >
                  <div class="invalid-feedback" *ngIf="password.invalid && password.touched">
                    La contraseña es requerida
                  </div>
                </div>

                <div class="alert alert-danger" *ngIf="errorMessage">
                  <i class="fas fa-exclamation-triangle me-2"></i>{{ errorMessage }}
                </div>

                <div class="d-grid">
                  <button
                    type="submit"
                    class="btn btn-success"
                    [disabled]="loginForm.invalid || isLoading"
                  >
                    <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isLoading" class="fas fa-sign-in-alt me-2"></i>
                    {{ isLoading ? 'Iniciando sesión...' : 'Iniciar Sesión' }}
                  </button>
                </div>
              </form>

              <div class="text-center mt-3">
                <p>¿No tienes una cuenta?
                  <a routerLink="/register" class="text-decoration-none">Regístrate aquí</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginData = {
    email: '',
    password: ''
  }
  
  errorMessage = ''
  isLoading = false

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    this.isLoading = true
    this.errorMessage = ''

    this.authService.login(this.loginData).subscribe({
      next: (response) => {
        this.isLoading = false
        this.router.navigate(['/dashboard'])
      },
      error: (error) => {
        this.isLoading = false
        this.errorMessage = error.error?.message || 'Credenciales inválidas'
      }
    })
  }
}