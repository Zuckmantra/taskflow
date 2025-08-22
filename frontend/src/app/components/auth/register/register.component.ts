import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { Router, RouterModule } from '@angular/router'
import { AuthService } from '../../../services/auth.service'

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-md-6">
          <div class="card shadow mt-5">
            <div class="card-header bg-primary text-white text-center">
              <h3><i class="fas fa-user-plus me-2"></i>Registro</h3>
            </div>
            <div class="card-body">
              <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
                <div class="mb-3">
                  <label for="nombre" class="form-label">Nombre completo</label>
                  <input
                    type="text"
                    class="form-control"
                    id="nombre"
                    name="nombre"
                    [(ngModel)]="registerData.nombre"
                    required
                    #nombre="ngModel"
                    [class.is-invalid]="nombre.invalid && nombre.touched"
                  >
                  <div class="invalid-feedback" *ngIf="nombre.invalid && nombre.touched">
                    El nombre es requerido
                  </div>
                </div>

                <div class="mb-3">
                  <label for="email" class="form-label">Email</label>
                  <input
                    type="email"
                    class="form-control"
                    id="email"
                    name="email"
                    [(ngModel)]="registerData.email"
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
                  <label for="telefono" class="form-label">Teléfono (opcional)</label>
                  <input
                    type="tel"
                    class="form-control"
                    id="telefono"
                    name="telefono"
                    [(ngModel)]="registerData.telefono"
                  >
                </div>

                <div class="mb-3">
                  <label for="fechaNacimiento" class="form-label">Fecha de nacimiento (opcional)</label>
                  <input
                    type="date"
                    class="form-control"
                    id="fechaNacimiento"
                    name="fechaNacimiento"
                    [(ngModel)]="registerData.fechaNacimiento"
                  >
                </div>

                <div class="mb-3">
                  <label for="password" class="form-label">Contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="password"
                    name="password"
                    [(ngModel)]="registerData.password"
                    required
                    minlength="6"
                    #password="ngModel"
                    [class.is-invalid]="password.invalid && password.touched"
                  >
                  <div class="invalid-feedback" *ngIf="password.invalid && password.touched">
                    <span *ngIf="password.errors?.['required']">La contraseña es requerida</span>
                    <span *ngIf="password.errors?.['minlength']">Mínimo 6 caracteres</span>
                  </div>
                </div>

                <div class="mb-3">
                  <label for="confirmPassword" class="form-label">Confirmar contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="confirmPassword"
                    name="confirmPassword"
                    [(ngModel)]="confirmPassword"
                    required
                    #confirmPass="ngModel"
                    [class.is-invalid]="confirmPass.touched && registerData.password !== confirmPassword"
                  >
                  <div class="invalid-feedback" *ngIf="confirmPass.touched && registerData.password !== confirmPassword">
                    Las contraseñas no coinciden
                  </div>
                </div>

                <div class="alert alert-danger" *ngIf="errorMessage">
                  <i class="fas fa-exclamation-triangle me-2"></i>{{ errorMessage }}
                </div>

                <div class="alert alert-success" *ngIf="successMessage">
                  <i class="fas fa-check-circle me-2"></i>{{ successMessage }}
                </div>

                <div class="d-grid">
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [disabled]="registerForm.invalid || registerData.password !== confirmPassword || isLoading"
                  >
                    <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isLoading" class="fas fa-user-plus me-2"></i>
                    {{ isLoading ? 'Registrando...' : 'Registrarse' }}
                  </button>
                </div>
              </form>

              <div class="text-center mt-3">
                <p>¿Ya tienes una cuenta?
                  <a routerLink="/login" class="text-decoration-none">Inicia sesión aquí</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  registerData = {
    nombre: '',
    email: '',
    telefono: '',
    fechaNacimiento: '',
    password: ''
  }
  
  confirmPassword = ''
  errorMessage = ''
  successMessage = ''
  isLoading = false

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit() {
    if (this.registerData.password !== this.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden'
      return
    }

    this.isLoading = true
    this.errorMessage = ''
    this.successMessage = ''

    this.authService.register(this.registerData).subscribe({
      next: (response) => {
        this.isLoading = false
        this.successMessage = 'Registro exitoso. Redirigiendo...'
        setTimeout(() => {
          this.router.navigate(['/login'])
        }, 2000)
      },
      error: (error) => {
        this.isLoading = false
        this.errorMessage = error.error?.message || 'Error en el registro. Intenta de nuevo.'
      }
    })
  }
}