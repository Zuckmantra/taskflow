import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { AuthService, User } from '../../services/auth.service'
import { UserService } from '../../services/user.service'

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-primary text-white">
              <h4 class="mb-0">
                <i class="fas fa-user-edit me-2"></i>Mi Perfil
              </h4>
            </div>
          </div>
        </div>
      </div>

      <div class="row mt-3">
        <div class="col-md-8">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-edit me-2"></i>Editar Información Personal
              </h5>
            </div>
            <div class="card-body">
              <form (ngSubmit)="updateProfile()" #profileForm="ngForm">
                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="nombre" class="form-label">Nombre completo</label>
                    <input
                      type="text"
                      class="form-control"
                      id="nombre"
                      name="nombre"
                      [(ngModel)]="profileData.nombre"
                      required
                      #nombre="ngModel"
                      [class.is-invalid]="nombre.invalid && nombre.touched"
                    >
                    <div class="invalid-feedback" *ngIf="nombre.invalid && nombre.touched">
                      El nombre es requerido
                    </div>
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="email" class="form-label">Email</label>
                    <input
                      type="email"
                      class="form-control"
                      id="email"
                      name="email"
                      [(ngModel)]="profileData.email"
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
                </div>

                <div class="row">
                  <div class="col-md-6 mb-3">
                    <label for="telefono" class="form-label">Teléfono (opcional)</label>
                    <input
                      type="tel"
                      class="form-control"
                      id="telefono"
                      name="telefono"
                      [(ngModel)]="profileData.telefono"
                      placeholder="+57 300 123 4567"
                    >
                  </div>

                  <div class="col-md-6 mb-3">
                    <label for="fechaNacimiento" class="form-label">Fecha de nacimiento (opcional)</label>
                    <input
                      type="date"
                      class="form-control"
                      id="fechaNacimiento"
                      name="fechaNacimiento"
                      [(ngModel)]="profileData.fechaNacimiento"
                    >
                  </div>
                </div>

                <div class="alert alert-danger" *ngIf="errorMessage">
                  <i class="fas fa-exclamation-triangle me-2"></i>{{ errorMessage }}
                </div>

                <div class="alert alert-success" *ngIf="successMessage">
                  <i class="fas fa-check-circle me-2"></i>{{ successMessage }}
                </div>

                <div class="d-flex gap-2">
                  <button
                    type="submit"
                    class="btn btn-primary"
                    [disabled]="profileForm.invalid || isLoading"
                  >
                    <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isLoading" class="fas fa-save me-2"></i>
                    {{ isLoading ? 'Guardando...' : 'Guardar Cambios' }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="resetForm()">
                    <i class="fas fa-undo me-2"></i>Restablecer
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        <div class="col-md-4">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-info-circle me-2"></i>Información de Cuenta
              </h5>
            </div>
            <div class="card-body">
              <div class="text-center mb-3">
                <i class="fas fa-user-circle fa-4x text-muted"></i>
              </div>
              
              <div class="mb-2">
                <strong>ID de Usuario:</strong>
                <small class="text-muted d-block">{{ currentUser?._id }}</small>
              </div>
              
              <div class="mb-2">
                <strong>Miembro desde:</strong>
                <small class="text-muted d-block">{{ formatDate(currentUser?.fechaRegistro) }}</small>
              </div>
              
              <div class="mb-2">
                <strong>Estado:</strong>
                <span class="badge bg-success">Activo</span>
              </div>

              <hr>

              <div class="d-grid gap-2">
                <button class="btn btn-outline-warning" (click)="showChangePassword()">
                  <i class="fas fa-key me-2"></i>Cambiar Contraseña
                </button>
                <button class="btn btn-outline-danger" (click)="deleteAccount()">
                  <i class="fas fa-trash me-2"></i>Eliminar Cuenta
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal para cambiar contraseña -->
      <div class="modal" *ngIf="showPasswordModal" [style.display]="'block'">
        <div class="modal-dialog">
          <div class="modal-content">
            <div class="modal-header">
              <h5 class="modal-title">Cambiar Contraseña</h5>
              <button type="button" class="btn-close" (click)="hideChangePassword()"></button>
            </div>
            <div class="modal-body">
              <form (ngSubmit)="changePassword()" #passwordForm="ngForm">
                <div class="mb-3">
                  <label for="currentPassword" class="form-label">Contraseña actual</label>
                  <input
                    type="password"
                    class="form-control"
                    id="currentPassword"
                    name="currentPassword"
                    [(ngModel)]="passwordData.currentPassword"
                    required
                  >
                </div>
                <div class="mb-3">
                  <label for="newPassword" class="form-label">Nueva contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="newPassword"
                    name="newPassword"
                    [(ngModel)]="passwordData.newPassword"
                    required
                    minlength="6"
                  >
                </div>
                <div class="mb-3">
                  <label for="confirmPassword" class="form-label">Confirmar nueva contraseña</label>
                  <input
                    type="password"
                    class="form-control"
                    id="confirmPassword"
                    name="confirmPassword"
                    [(ngModel)]="passwordData.confirmPassword"
                    required
                  >
                </div>
                <div class="d-flex gap-2">
                  <button type="submit" class="btn btn-primary" [disabled]="passwordForm.invalid">
                    Cambiar Contraseña
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="hideChangePassword()">
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  currentUser: User | null = null
  isLoading = false
  errorMessage = ''
  successMessage = ''
  showPasswordModal = false

  // ✅ CORREGIR INICIALIZACIÓN DE profileData
  profileData: Partial<User> = {
    _id: '',
    nombre: '',
    email: '',
    telefono: '',
    fechaNacimiento: ''
  }

  passwordData = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }

  constructor(
    private authService: AuthService,
    private userService: UserService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user
      if (user) {
        this.profileData = {
          _id: user._id,
          nombre: user.nombre,
          email: user.email,
          telefono: user.telefono || '',
          fechaNacimiento: user.fechaNacimiento || ''
        }
      }
    })
  }

  updateProfile() {
    if (!this.currentUser || !this.profileData._id) return

    this.isLoading = true
    this.errorMessage = ''
    this.successMessage = ''

    // Crear objeto con solo los campos que se pueden actualizar
    const updateData = {
      nombre: this.profileData.nombre,
      email: this.profileData.email,
      telefono: this.profileData.telefono,
      fechaNacimiento: this.profileData.fechaNacimiento
    }

    this.userService.updateProfile(updateData).subscribe({
      next: (updatedUser) => {
        console.log('✅ Perfil actualizado:', updatedUser)
        
        // Actualizar el usuario actual en el servicio
        this.authService.updateCurrentUser(updatedUser)
        
        this.successMessage = 'Perfil actualizado correctamente'
        this.isLoading = false
        
        // Limpiar mensaje después de 3 segundos
        setTimeout(() => {
          this.successMessage = ''
        }, 3000)
      },
      error: (error) => {
        console.error('❌ Error actualizando perfil:', error)
        this.errorMessage = error.error?.message || 'Error al actualizar el perfil'
        this.isLoading = false
      }
    })
  }

  resetForm() {
    if (this.currentUser) {
      this.profileData = {
        _id: this.currentUser._id,
        nombre: this.currentUser.nombre,
        email: this.currentUser.email,
        telefono: this.currentUser.telefono || '',
        fechaNacimiento: this.currentUser.fechaNacimiento || ''
      }
    }
    this.errorMessage = ''
    this.successMessage = ''
  }

  showChangePassword() {
    this.showPasswordModal = true
    this.passwordData = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  }

  hideChangePassword() {
    this.showPasswordModal = false
  }

  changePassword() {
    if (this.passwordData.newPassword !== this.passwordData.confirmPassword) {
      this.errorMessage = 'Las contraseñas no coinciden'
      return
    }

    console.log('Cambiar contraseña:', this.passwordData)
    // Implementar lógica de cambio de contraseña
    this.hideChangePassword()
  }

  deleteAccount() {
    if (confirm('¿Estás seguro de que quieres eliminar tu cuenta? Esta acción no se puede deshacer.')) {
      console.log('Eliminar cuenta')
      // Implementar lógica de eliminación de cuenta
    }
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'No disponible'
    return new Date(date).toLocaleDateString('es-ES')
  }
}