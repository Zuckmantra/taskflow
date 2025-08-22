import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { AuthService, User } from '../../services/auth.service'
import { PostService } from '../../services/post.service'

@Component({
  selector: 'app-dashboard',  // ✅ DEBE SER app-dashboard
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container mt-4">
      <!-- Header de bienvenida -->
      <div class="row">
        <div class="col-12">
          <div class="card bg-primary text-white">
            <div class="card-body">
              <div class="row align-items-center">
                <div class="col-md-8">
                  <h2 class="card-title mb-1">
                    <i class="fas fa-dashboard me-2"></i>¡Bienvenido/a, {{ currentUser?.nombre }}!
                  </h2>
                  <p class="card-text opacity-75">
                    <i class="fas fa-calendar me-1"></i>{{ getCurrentDate() }}
                  </p>
                </div>
                <div class="col-md-4 text-end">
                  <div class="bg-white bg-opacity-25 rounded p-3">
                    <i class="fas fa-user-circle fa-3x"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Estadísticas rápidas -->
      <div class="row mt-4">
        <div class="col-md-3 mb-3">
          <div class="card border-0 shadow-sm">
            <div class="card-body text-center">
              <i class="fas fa-newspaper fa-2x text-primary mb-3"></i>
              <h3 class="text-primary">{{ resumenEstadisticas.totalPosts }}</h3>
              <p class="text-muted mb-0">Total Posts</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 mb-3">
          <div class="card border-0 shadow-sm">
            <div class="card-body text-center">
              <i class="fas fa-heart fa-2x text-danger mb-3"></i>
              <h3 class="text-danger">{{ resumenEstadisticas.totalLikes }}</h3>
              <p class="text-muted mb-0">Likes Recibidos</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 mb-3">
          <div class="card border-0 shadow-sm">
            <div class="card-body text-center">
              <i class="fas fa-eye fa-2x text-success mb-3"></i>
              <h3 class="text-success">{{ resumenEstadisticas.postsPublicados }}</h3>
              <p class="text-muted mb-0">Posts Publicados</p>
            </div>
          </div>
        </div>
        
        <div class="col-md-3 mb-3">
          <div class="card border-0 shadow-sm">
            <div class="card-body text-center">
              <i class="fas fa-draft2digital fa-2x text-warning mb-3"></i>
              <h3 class="text-warning">{{ resumenEstadisticas.postsBorradores }}</h3>
              <p class="text-muted mb-0">Borradores</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Información del usuario -->
      <div class="row mt-4">
        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-user me-2"></i>Mi Perfil
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-4">
                  <div class="text-center">
                    <i class="fas fa-user-circle fa-4x text-muted"></i>
                  </div>
                </div>
                <div class="col-8">
                  <p><strong>Nombre:</strong> {{ currentUser?.nombre }}</p>
                  <p><strong>Email:</strong> {{ currentUser?.email }}</p>
                  <p *ngIf="currentUser?.telefono">
                    <strong>Teléfono:</strong> {{ currentUser?.telefono }}
                  </p>
                  <p><strong>Miembro desde:</strong> {{ formatDate(currentUser?.fechaRegistro) }}</p>
                  <p *ngIf="currentUser?.fechaNacimiento">
                    <strong>Fecha de nacimiento:</strong> 
                    {{ currentUser?.fechaNacimiento | date:'dd/MM/yyyy' }}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-chart-line me-2"></i>Actividad Reciente
              </h5>
            </div>
            <div class="card-body">
              <div *ngIf="isLoadingStats" class="text-center">
                <div class="spinner-border text-primary" role="status"></div>
                <p class="mt-2">Cargando estadísticas...</p>
              </div>
              
              <div *ngIf="!isLoadingStats">
                <div class="d-flex justify-content-between mb-2">
                  <span>Posts este mes:</span>
                  <strong>{{ resumenEstadisticas.postsEsteMes || 0 }}</strong>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Promedio likes/post:</span>
                  <strong>{{ resumenEstadisticas.promedioLikesPorPost || 0 }}</strong>
                </div>
                <div class="d-flex justify-content-between mb-2">
                  <span>Post más popular:</span>
                  <strong>{{ resumenEstadisticas.postMasPopular?.titulo || 'N/A' }}</strong>
                </div>
              </div>

              <div class="mt-3">
                <button class="btn btn-primary btn-sm me-2" routerLink="/posts">
                  <i class="fas fa-plus me-1"></i>Crear Post
                </button>
                <button class="btn btn-outline-primary btn-sm" routerLink="/estadisticas">
                  <i class="fas fa-chart-bar me-1"></i>Ver Estadísticas
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Enlaces rápidos -->
      <div class="row mt-4">
        <div class="col-12">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-rocket me-2"></i>Acciones Rápidas
              </h5>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-3 mb-3">
                  <button class="btn btn-outline-primary w-100" routerLink="/posts">
                    <i class="fas fa-newspaper fa-2x d-block mb-2"></i>
                    Ver Posts
                  </button>
                </div>
                <div class="col-md-3 mb-3">
                  <button class="btn btn-outline-success w-100" routerLink="/profile">
                    <i class="fas fa-user-edit fa-2x d-block mb-2"></i>
                    Editar Perfil
                  </button>
                </div>
                <div class="col-md-3 mb-3">
                  <button class="btn btn-outline-info w-100" routerLink="/estadisticas">
                    <i class="fas fa-chart-line fa-2x d-block mb-2"></i>
                    Estadísticas
                  </button>
                </div>
                <div class="col-md-3 mb-3">
                  <button class="btn btn-outline-warning w-100" (click)="logout()">
                    <i class="fas fa-sign-out-alt fa-2x d-block mb-2"></i>
                    Cerrar Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {  // ✅ DEBE SER DashboardComponent
  currentUser: User | null = null
  isLoadingStats = false
  resumenEstadisticas = {
    totalPosts: 0,
    totalLikes: 0,
    postsPublicados: 0,
    postsBorradores: 0,
    postsEsteMes: 0,
    promedioLikesPorPost: 0,
    postMasPopular: null as any
  }

  constructor(
    private authService: AuthService,
    private postService: PostService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user
      if (user) {
        this.cargarResumenEstadisticas()
      }
    })
  }

  cargarResumenEstadisticas() {
    this.isLoadingStats = true
    
    this.postService.getEstadisticas().subscribe({
      next: (stats) => {
        this.resumenEstadisticas = {
          totalPosts: stats.totalPosts || 0,
          totalLikes: stats.totalLikes || 0,
          postsPublicados: stats.postsPublicados || 0,
          postsBorradores: stats.postsBorradores || 0,
          postsEsteMes: 0, // Puedes calcular esto si tienes los datos
          promedioLikesPorPost: stats.promedioLikesPorPost || 0,
          postMasPopular: stats.postMasPopular || null
        }
        this.isLoadingStats = false
      },
      error: (error) => {
        console.error('Error cargando estadísticas:', error)
        this.isLoadingStats = false
      }
    })
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  formatDate(date: Date | string | undefined): string {
    if (!date) return 'No disponible'
    return new Date(date).toLocaleDateString('es-ES')
  }

  logout() {
    this.authService.logout()
  }
}