import { Component, OnInit } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { PostService, Post } from '../../services/post.service'
import { AuthService, User } from '../../services/auth.service'

@Component({
  selector: 'app-posts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <div class="row">
        <div class="col-12">
          <div class="card">
            <div class="card-header bg-info text-white d-flex justify-content-between align-items-center">
              <h4 class="mb-0">
                <i class="fas fa-newspaper me-2"></i>Posts
              </h4>
              <button class="btn btn-light" (click)="toggleCreateForm()">
                <i class="fas fa-plus me-2"></i>Nuevo Post
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Filtros -->
      <div class="row mt-3">
        <div class="col-12">
          <div class="card">
            <div class="card-body py-2">
              <div class="row align-items-center">
                <div class="col-md-4">
                  <label for="filtroImportancia" class="form-label">Filtrar por importancia:</label>
                  <select
                    id="filtroImportancia"
                    class="form-select form-select-sm"
                    [(ngModel)]="filtroImportancia"
                    (change)="aplicarFiltros()"
                  >
                    <option value="todas">Todas</option>
                    <option value="urgente">Urgente</option>
                    <option value="alta">Alta</option>
                    <option value="media">Media</option>
                    <option value="baja">Baja</option>
                  </select>
                </div>
                <div class="col-md-4">
                  <label for="ordenPosts" class="form-label">Ordenar por:</label>
                  <select
                    id="ordenPosts"
                    class="form-select form-select-sm"
                    [(ngModel)]="ordenPosts"
                    (change)="aplicarFiltros()"
                  >
                    <option value="reciente">Más recientes</option>
                    <option value="antiguo">Más antiguos</option>
                    <option value="importancia">Por importancia</option>
                  </select>
                </div>
                <div class="col-md-4 d-flex align-items-end">
                  <button class="btn btn-outline-secondary btn-sm" (click)="limpiarFiltros()">
                    <i class="fas fa-refresh me-1"></i>Limpiar filtros
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Formulario para crear post -->
      <div class="row mt-3" *ngIf="showCreateForm">
        <div class="col-12">
          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">
                <i class="fas fa-edit me-2"></i>Crear Nuevo Post
              </h5>
            </div>
            <div class="card-body">
              <form (ngSubmit)="createPost()" #postForm="ngForm">
                <div class="row">
                  <div class="col-md-8">
                    <div class="mb-3">
                      <label for="titulo" class="form-label">Título</label>
                      <input
                        type="text"
                        class="form-control"
                        id="titulo"
                        name="titulo"
                        [(ngModel)]="newPost.titulo"
                        required
                        #titulo="ngModel"
                        [class.is-invalid]="titulo.invalid && titulo.touched"
                        placeholder="Escribe el título de tu post..."
                      >
                      <div class="invalid-feedback" *ngIf="titulo.invalid && titulo.touched">
                        El título es requerido
                      </div>
                    </div>
                  </div>
                  
                  <div class="col-md-4">
                    <div class="mb-3">
                      <label for="importancia" class="form-label">
                        <i class="fas fa-flag me-1"></i>Importancia
                      </label>
                      <select
                        class="form-select"
                        id="importancia"
                        name="importancia"
                        [(ngModel)]="newPost.importancia"
                        required
                      >
                        <option value="baja">🟢 Baja</option>
                        <option value="media" selected>🟡 Media</option>
                        <option value="alta">🔴 Alta</option>
                        <option value="urgente">⚫ Urgente</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div class="mb-3">
                  <label for="contenido" class="form-label">Contenido</label>
                  <textarea
                    class="form-control"
                    id="contenido"
                    name="contenido"
                    rows="4"
                    [(ngModel)]="newPost.contenido"
                    required
                    #contenido="ngModel"
                    [class.is-invalid]="contenido.invalid && contenido.touched"
                    placeholder="Escribe el contenido de tu post..."
                  ></textarea>
                  <div class="invalid-feedback" *ngIf="contenido.invalid && contenido.touched">
                    El contenido es requerido
                  </div>
                </div>

                <div class="mb-3">
                  <label for="tags" class="form-label">
                    <i class="fas fa-tags me-1"></i>Tags (opcional)
                  </label>
                  <input
                    type="text"
                    class="form-control"
                    id="tags"
                    name="tags"
                    [(ngModel)]="tagsString"
                    placeholder="Separados por comas: tecnología, desarrollo, angular..."
                  >
                  <small class="text-muted">Separa los tags con comas</small>
                </div>

                <div class="mb-3">
                  <small class="text-muted">
                    <i class="fas fa-calendar me-1"></i>
                    Fecha de creación: {{ getCurrentDate() }}
                  </small>
                </div>

                <div class="alert alert-danger" *ngIf="errorMessage">
                  <i class="fas fa-exclamation-triangle me-2"></i>{{ errorMessage }}
                </div>

                <div class="d-flex gap-2">
                  <button
                    type="submit"
                    class="btn btn-success"
                    [disabled]="postForm.invalid || isLoading"
                  >
                    <span *ngIf="isLoading" class="spinner-border spinner-border-sm me-2"></span>
                    <i *ngIf="!isLoading" class="fas fa-save me-2"></i>
                    {{ isLoading ? 'Guardando...' : 'Guardar Post' }}
                  </button>
                  <button type="button" class="btn btn-secondary" (click)="cancelCreate()">
                    <i class="fas fa-times me-2"></i>Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      <!-- Lista de posts -->
      <div class="row mt-3">
        <div class="col-12">
          <div *ngIf="isLoadingPosts" class="text-center">
            <div class="spinner-border text-primary" role="status">
              <span class="visually-hidden">Cargando...</span>
            </div>
            <p class="mt-2">Cargando posts...</p>
          </div>

          <div *ngIf="!isLoadingPosts && posts.length === 0" class="text-center">
            <i class="fas fa-newspaper fa-3x text-muted mb-3"></i>
            <h5 class="text-muted">No hay posts disponibles</h5>
            <p class="text-muted">¡Sé el primero en crear un post!</p>
          </div>

          <div class="card mb-3" *ngFor="let post of posts">
            <div class="card-header d-flex justify-content-between align-items-center">
              <div class="d-flex align-items-center">
                <h5 class="mb-0 me-3">{{ post.titulo }}</h5>
                <span class="badge bg-{{ getImportanciaColor(post.importancia) }}">
                  <i class="{{ getImportanciaIcon(post.importancia) }} me-1"></i>
                  {{ post.importancia | titlecase }}
                </span>
              </div>
              <div class="d-flex gap-2" *ngIf="currentUser && isPostOwner(post)">
                <button class="btn btn-sm btn-outline-primary" (click)="editPost(post)">
                  <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-outline-danger" (click)="deletePost(post._id!)">
                  <i class="fas fa-trash"></i>
                </button>
              </div>
            </div>
            <div class="card-body">
              <p class="card-text">{{ post.contenido }}</p>
              
              <!-- Tags -->
              <div *ngIf="post.tags && post.tags.length > 0" class="mb-2">
                <span *ngFor="let tag of post.tags" class="badge bg-light text-dark me-1">
                  <i class="fas fa-tag me-1"></i>{{ tag }}
                </span>
              </div>
              
              <div class="d-flex justify-content-between align-items-center text-muted">
                <div class="d-flex align-items-center">
                  <small class="me-3">
                    <i class="fas fa-user me-1"></i>{{ post.autor }}
                  </small>
                  <small class="me-3">
                    <i class="fas fa-calendar me-1"></i>
                    {{ formatDate(post.fechaCreacion) }}
                  </small>
                  <small *ngIf="post.fechaActualizacion && post.fechaActualizacion !== post.fechaCreacion">
                    <i class="fas fa-edit me-1"></i>
                    Editado: {{ formatDate(post.fechaActualizacion) }}
                  </small>
                </div>
                <div class="d-flex align-items-center gap-2">
                  <button
                    class="btn btn-sm"
                    [class.btn-danger]="isLikedByUser(post)"
                    [class.btn-outline-danger]="!isLikedByUser(post)"
                    (click)="toggleLike(post)"
                    [disabled]="!currentUser || isLikingPost === post._id"
                  >
                    <span *ngIf="isLikingPost === post._id" class="spinner-border spinner-border-sm me-1"></span>
                    <i *ngIf="isLikingPost !== post._id" class="fas fa-heart me-1"></i>
                    {{ post.likes?.length || 0 }}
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
export class PostsComponent implements OnInit {
  posts: Post[] = []
  currentUser: User | null = null
  showCreateForm = false
  isLoading = false
  isLoadingPosts = false
  isLikingPost: string | null = null
  errorMessage = ''
  filtroImportancia = 'todas'
  ordenPosts = 'reciente'
  tagsString = ''
  
  newPost: Partial<Post> = {
    titulo: '',
    contenido: '',
    importancia: 'media',
    tags: []
  }

  constructor(
    private postService: PostService,
    private authService: AuthService
  ) {}

  ngOnInit() {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user
    })
    this.loadPosts()
  }

  loadPosts() {
    this.isLoadingPosts = true
    const filtros = {
      importancia: this.filtroImportancia === 'todas' ? undefined : this.filtroImportancia,
      orden: this.ordenPosts
    }
    
    this.postService.getPosts(filtros).subscribe({
      next: (posts) => {
        this.posts = posts
        this.isLoadingPosts = false
        console.log('Posts cargados:', posts)
      },
      error: (error) => {
        console.error('Error cargando posts:', error)
        this.isLoadingPosts = false
      }
    })
  }

  // ✅ MÉTODO CORREGIDO PARA VERIFICAR SI EL POST ES DEL USUARIO
  isPostOwner(post: Post): boolean {
    if (!this.currentUser || !post.autorId) return false
    
    const userId = this.currentUser._id || this.currentUser.id
    const postAuthorId = typeof post.autorId === 'string' ? post.autorId : post.autorId._id
    
    return userId === postAuthorId
  }

  aplicarFiltros() {
    console.log('Aplicando filtros:', {
      importancia: this.filtroImportancia,
      orden: this.ordenPosts
    })
    this.loadPosts()
  }

  limpiarFiltros() {
    this.filtroImportancia = 'todas'
    this.ordenPosts = 'reciente'
    this.loadPosts()
  }

  toggleCreateForm() {
    this.showCreateForm = !this.showCreateForm
    if (this.showCreateForm) {
      this.resetForm()
    }
  }

  createPost() {
    if (!this.currentUser) return

    this.isLoading = true
    this.errorMessage = ''
    
    const tags = this.tagsString
      .split(',')
      .map(tag => tag.trim())
      .filter(tag => tag.length > 0)
    
    const postData = {
      ...this.newPost,
      tags: tags
    }

    console.log('Creando post:', postData)

    this.postService.createPost(postData).subscribe({
      next: (post) => {
        console.log('Post creado exitosamente:', post)
        this.posts.unshift(post)
        this.isLoading = false
        this.showCreateForm = false
        this.resetForm()
      },
      error: (error) => {
        console.error('Error al crear post:', error)
        this.isLoading = false
        this.errorMessage = error.error?.message || 'Error al crear el post'
      }
    })
  }

  editPost(post: Post) {
    console.log('Editar post:', post)
  }

  deletePost(postId: string) {
    if (confirm('¿Estás seguro de que quieres eliminar este post?')) {
      this.postService.deletePost(postId).subscribe({
        next: () => {
          this.posts = this.posts.filter(p => p._id !== postId)
          console.log('Post eliminado')
        },
        error: (error) => {
          console.error('Error eliminando post:', error)
        }
      })
    }
  }

  toggleLike(post: Post) {
    if (!post._id || !this.currentUser) return
    
    this.isLikingPost = post._id
    
    this.postService.likePost(post._id).subscribe({
      next: (response) => {
        console.log('Like response:', response)
        
        const postIndex = this.posts.findIndex(p => p._id === post._id)
        if (postIndex !== -1) {
          if (response.yaLikeado) {
            // Agregar like
            const userId = this.currentUser!._id || this.currentUser!.id!
            this.posts[postIndex].likes = [
              ...(this.posts[postIndex].likes || []),
              { usuario: userId, fecha: new Date() }
            ]
          } else {
            // Quitar like
            const userId = this.currentUser!._id || this.currentUser!.id!
            this.posts[postIndex].likes = (this.posts[postIndex].likes || [])
              .filter(like => like.usuario !== userId)
          }
        }
        
        this.isLikingPost = null
      },
      error: (error) => {
        console.error('Error al dar like:', error)
        this.isLikingPost = null
      }
    })
  }

  // ✅ MÉTODO CORREGIDO PARA VERIFICAR SI EL USUARIO DIO LIKE
  isLikedByUser(post: Post): boolean {
    if (!this.currentUser || !post.likes) return false
    
    const userId = this.currentUser._id || this.currentUser.id
    return post.likes.some(like => like.usuario === userId)
  }

  cancelCreate() {
    this.showCreateForm = false
    this.resetForm()
  }

  resetForm() {
    this.newPost = {
      titulo: '',
      contenido: '',
      importancia: 'media',
      tags: []
    }
    this.tagsString = ''
    this.errorMessage = ''
  }

  getCurrentDate(): string {
    return new Date().toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  formatDate(date: Date | string): string {
    const d = new Date(date)
    return d.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  getImportanciaColor(importancia: string): string {
    return this.postService.getImportanciaColor(importancia)
  }

  getImportanciaIcon(importancia: string): string {
    return this.postService.getImportanciaIcon(importancia)
  }
}