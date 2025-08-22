import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router'
import { PostService, EstadisticasPost } from '../../services/post.service'
import { AuthService, User } from '../../services/auth.service'

@Component({
  selector: 'app-estadisticas',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <!-- Header con gradiente -->
      <div class="row">
        <div class="col-12">
          <div class="card border-0 shadow-lg" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);">
            <div class="card-body text-white text-center py-5">
              <h1 class="display-4 mb-3">
                <i class="fas fa-chart-line me-3"></i>Mis Estadísticas
              </h1>
              <p class="lead">Analiza tu actividad y rendimiento en TaskFlow</p>
              <small class="opacity-75">
                <i class="fas fa-clock me-1"></i>Actualizado: {{ getCurrentDateTime() }}
              </small>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div *ngIf="isLoading" class="text-center mt-5">
        <div class="spinner-border text-primary" style="width: 3rem; height: 3rem;" role="status">
          <span class="visually-hidden">Cargando estadísticas...</span>
        </div>
        <h4 class="mt-3 text-muted">Analizando tus datos...</h4>
      </div>

      <!-- Error -->
      <div *ngIf="errorMessage" class="alert alert-danger mt-4 shadow">
        <div class="d-flex align-items-center">
          <i class="fas fa-exclamation-triangle fa-2x me-3"></i>
          <div>
            <h5>Error al cargar estadísticas</h5>
            <p class="mb-0">{{ errorMessage }}</p>
            <small>Verifica que el backend esté funcionando y que tengas permisos.</small>
          </div>
        </div>
        <button class="btn btn-outline-danger mt-3" (click)="cargarEstadisticas()">
          <i class="fas fa-redo me-2"></i>Intentar de nuevo
        </button>
      </div>

      <!-- Estadísticas principales -->
      <div *ngIf="!isLoading && estadisticas" class="row mt-4">
        <!-- Total de Posts -->
        <div class="col-md-3 mb-4">
          <div class="card h-100 border-0 shadow-sm card-hover">
            <div class="card-body text-center position-relative overflow-hidden">
              <div class="position-absolute top-0 end-0 p-3 opacity-25">
                <i class="fas fa-newspaper fa-3x text-primary"></i>
              </div>
              <div class="position-relative">
                <div class="display-4 text-primary fw-bold mb-2 counter">
                  {{ estadisticas.totalPosts }}
                </div>
                <h6 class="text-muted mb-3">Total de Posts</h6>
                <div class="progress" style="height: 4px;">
                  <div class="progress-bar bg-primary" style="width: 100%"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Posts Publicados -->
        <div class="col-md-3 mb-4">
          <div class="card h-100 border-0 shadow-sm card-hover">
            <div class="card-body text-center position-relative overflow-hidden">
              <div class="position-absolute top-0 end-0 p-3 opacity-25">
                <i class="fas fa-eye fa-3x text-success"></i>
              </div>
              <div class="position-relative">
                <div class="display-4 text-success fw-bold mb-2">
                  {{ estadisticas.postsPublicados }}
                </div>
                <h6 class="text-muted mb-3">Posts Publicados</h6>
                <div class="progress" style="height: 4px;">
                  <div class="progress-bar bg-success" [style.width.%]="getPercentagePublicados()"></div>
                </div>
                <small class="text-muted">{{ getPercentagePublicados() }}% del total</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Likes Recibidos -->
        <div class="col-md-3 mb-4">
          <div class="card h-100 border-0 shadow-sm card-hover">
            <div class="card-body text-center position-relative overflow-hidden">
              <div class="position-absolute top-0 end-0 p-3 opacity-25">
                <i class="fas fa-heart fa-3x text-danger"></i>
              </div>
              <div class="position-relative">
                <div class="display-4 text-danger fw-bold mb-2">
                  {{ estadisticas.totalLikes }}
                </div>
                <h6 class="text-muted mb-3">Likes Recibidos</h6>
                <div class="progress" style="height: 4px;">
                  <div class="progress-bar bg-danger" [style.width.%]="getLikesProgress()"></div>
                </div>
                <small class="text-muted">{{ estadisticas.promedioLikesPorPost }} promedio/post</small>
              </div>
            </div>
          </div>
        </div>

        <!-- Comentarios -->
        <div class="col-md-3 mb-4">
          <div class="card h-100 border-0 shadow-sm card-hover">
            <div class="card-body text-center position-relative overflow-hidden">
              <div class="position-absolute top-0 end-0 p-3 opacity-25">
                <i class="fas fa-comments fa-3x text-info"></i>
              </div>
              <div class="position-relative">
                <div class="display-4 text-info fw-bold mb-2">
                  {{ estadisticas.totalComentarios }}
                </div>
                <h6 class="text-muted mb-3">Comentarios</h6>
                <div class="progress" style="height: 4px;">
                  <div class="progress-bar bg-info" [style.width.%]="getCommentsProgress()"></div>
                </div>
                <small class="text-muted">Interacciones</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Post más popular -->
      <div *ngIf="!isLoading && estadisticas" class="row mt-4">
        <div class="col-md-6 mb-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-header bg-gradient-warning text-dark">
              <h5 class="mb-0">
                <i class="fas fa-trophy me-2"></i>Post Más Popular
              </h5>
            </div>
            <div class="card-body">
              <div *ngIf="estadisticas.postMasPopular; else noPopularPost">
                <div class="d-flex align-items-center mb-3">
                  <div class="flex-grow-1">
                    <h6 class="text-primary mb-1">{{ estadisticas.postMasPopular.titulo }}</h6>
                    <div class="d-flex align-items-center">
                      <i class="fas fa-heart text-danger me-2"></i>
                      <span class="fw-bold">{{ estadisticas.postMasPopular.likes }} likes</span>
                    </div>
                  </div>
                  <div class="text-end">
                    <div class="badge bg-warning text-dark fs-6">
                      <i class="fas fa-crown me-1"></i>TOP
                    </div>
                  </div>
                </div>
                <!-- ✅ USAR MÉTODOS EN LUGAR DE Math DIRECTO -->
                <div class="progress mb-2" style="height: 8px;">
                  <div class="progress-bar bg-gradient-warning" 
                       [style.width.%]="getPopularPostPercentage()">
                  </div>
                </div>
                <small class="text-muted">
                  {{ getPopularPostPercentageText() }}% de todos tus likes
                </small>
              </div>
              <ng-template #noPopularPost>
                <div class="text-center text-muted py-4">
                  <i class="fas fa-star fa-3x mb-3 opacity-50"></i>
                  <p>Aún no tienes posts con likes</p>
                  <small>¡Crea contenido increíble para recibir likes!</small>
                </div>
              </ng-template>
            </div>
          </div>
        </div>

        <!-- Borradores -->
        <div class="col-md-6 mb-4">
          <div class="card h-100 border-0 shadow-sm">
            <div class="card-header bg-gradient-secondary text-white">
              <h5 class="mb-0">
                <i class="fas fa-draft2digital me-2"></i>Borradores Pendientes
              </h5>
            </div>
            <div class="card-body">
              <div class="text-center">
                <div class="display-3 text-secondary mb-3">
                  {{ estadisticas.postsBorradores }}
                </div>
                <p class="text-muted">Posts sin publicar</p>
                
                <div *ngIf="estadisticas.postsBorradores > 0" class="alert alert-info">
                  <i class="fas fa-lightbulb me-2"></i>
                  <small>¡Tienes {{ estadisticas.postsBorradores }} ideas esperando ser publicadas!</small>
                </div>
                
                <div *ngIf="estadisticas.postsBorradores === 0" class="alert alert-success">
                  <i class="fas fa-check-circle me-2"></i>
                  <small>¡Genial! No tienes borradores pendientes</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Estado vacío -->
      <div *ngIf="!isLoading && !estadisticas && !errorMessage" class="text-center mt-5">
        <div class="card border-0 shadow-sm">
          <div class="card-body py-5">
            <div class="mb-4">
              <i class="fas fa-chart-bar fa-5x text-muted opacity-50"></i>
            </div>
            <h3 class="text-muted mb-3">No hay estadísticas disponibles</h3>
            <p class="text-muted">Crea algunos posts para comenzar a ver tus estadísticas</p>
            <div class="mt-4">
              <button class="btn btn-primary" routerLink="/posts">
                <i class="fas fa-plus me-2"></i>Crear mi primer post
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CSS personalizado -->
    <style>
      .card-hover {
        transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
      }
      
      .card-hover:hover {
        transform: translateY(-5px);
        box-shadow: 0 8px 25px rgba(0,0,0,0.15) !important;
      }
      
      .bg-gradient-primary {
        background: linear-gradient(135deg, #007bff, #0056b3);
      }
      
      .bg-gradient-warning {
        background: linear-gradient(135deg, #ffc107, #e0a800);
      }
      
      .bg-gradient-info {
        background: linear-gradient(135deg, #17a2b8, #117a8b);
      }
      
      .bg-gradient-secondary {
        background: linear-gradient(135deg, #6c757d, #545b62);
      }
      
      .counter {
        animation: countUp 1.5s ease-out;
      }
      
      @keyframes countUp {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }
    </style>
  `
})
export class EstadisticasComponent implements OnInit {
  estadisticas: EstadisticasPost | null = null
  currentUser: User | null = null
  isLoading = false
  errorMessage = ''

  constructor(
    private postService: PostService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user
      if (user) {
        this.cargarEstadisticas()
      }
    })
  }

  cargarEstadisticas() {
    if (!this.currentUser) {
      this.errorMessage = 'Debes iniciar sesión para ver las estadísticas'
      return
    }

    this.isLoading = true
    this.errorMessage = ''

    console.log('🔄 Cargando estadísticas...')

    this.postService.getEstadisticas().subscribe({
      next: (estadisticas) => {
        console.log('✅ Estadísticas recibidas:', estadisticas)
        this.estadisticas = estadisticas
        this.isLoading = false
      },
      error: (error) => {
        console.error('❌ Error al cargar estadísticas:', error)
        this.errorMessage = error.error?.message || error.message || 'Error desconocido'
        this.isLoading = false
      }
    })
  }

  getCurrentDateTime(): string {
    return new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  getPercentagePublicados(): number {
    if (!this.estadisticas || this.estadisticas.totalPosts === 0) return 0
    return Math.round((this.estadisticas.postsPublicados / this.estadisticas.totalPosts) * 100)
  }

  getLikesProgress(): number {
    if (!this.estadisticas || this.estadisticas.totalLikes === 0) return 0
    return Math.min(100, this.estadisticas.totalLikes * 10)
  }

  getCommentsProgress(): number {
    if (!this.estadisticas || this.estadisticas.totalComentarios === 0) return 0
    return Math.min(100, this.estadisticas.totalComentarios * 15)
  }

  // ✅ MÉTODOS PARA REEMPLAZAR Math EN EL TEMPLATE
  getPopularPostPercentage(): number {
    if (!this.estadisticas?.postMasPopular || !this.estadisticas.totalLikes) return 0
    const totalLikes = this.estadisticas.totalLikes > 0 ? this.estadisticas.totalLikes : 1
    return (this.estadisticas.postMasPopular.likes / totalLikes) * 100
  }

  getPopularPostPercentageText(): string {
    if (!this.estadisticas?.postMasPopular || !this.estadisticas.totalLikes) return '0'
    const totalLikes = this.estadisticas.totalLikes > 0 ? this.estadisticas.totalLikes : 1
    const percentage = (this.estadisticas.postMasPopular.likes / totalLikes) * 100
    return percentage.toFixed(1)
  }
}