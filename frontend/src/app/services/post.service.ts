import { Injectable } from '@angular/core'
import { HttpClient, HttpParams } from '@angular/common/http'
import { Observable } from 'rxjs'

export interface Post {
  _id?: string
  titulo: string
  contenido: string
  autor: string
  autorId: string | { _id: string }  // ✅ CORREGIR TIPO
  fechaCreacion: Date
  fechaActualizacion?: Date
  importancia: 'baja' | 'media' | 'alta' | 'urgente'
  tags?: string[]
  likes?: Array<{
    usuario: string
    fecha: Date
  }>
  publicado?: boolean
  estado?: 'borrador' | 'publicado'
}

export interface EstadisticasPost {
  totalPosts: number
  postsPublicados: number
  postsBorradores: number
  totalLikes: number
  totalComentarios: number
  promedioLikesPorPost: number
  postMasPopular?: {
    titulo: string
    likes: number
  }
  postsPorImportancia: Array<{
    _id: string
    cantidad: number
  }>
  postsPorMes: Array<{
    _id: { mes: number, ano: number }
    cantidad: number
  }>
}

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = 'http://localhost:3000/api/posts'

  constructor(private http: HttpClient) {}

  getPosts(filtros?: { importancia?: string, orden?: string }): Observable<Post[]> {
    let params = new HttpParams()
    
    if (filtros?.importancia && filtros.importancia !== 'todas') {
      params = params.set('importancia', filtros.importancia)
    }
    
    if (filtros?.orden) {
      params = params.set('orden', filtros.orden)
    }
    
    console.log('Obteniendo posts con filtros:', filtros)
    console.log('Parametros HTTP:', params.toString())
    
    return this.http.get<Post[]>(this.apiUrl, { params })
  }

  getMisPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/mis-posts`)
  }

  getPost(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.apiUrl}/${id}`)
  }

  createPost(post: Partial<Post>): Observable<Post> {
    console.log('Enviando post al backend:', post)
    return this.http.post<Post>(this.apiUrl, post)
  }

  updatePost(id: string, post: Partial<Post>): Observable<Post> {
    return this.http.put<Post>(`${this.apiUrl}/${id}`, post)
  }

  deletePost(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`)
  }

  likePost(id: string): Observable<{ likes: number, yaLikeado: boolean }> {
    console.log('Dando like al post:', id)
    return this.http.post<{ likes: number, yaLikeado: boolean }>(`${this.apiUrl}/${id}/like`, {})
  }

  getEstadisticas(): Observable<EstadisticasPost> {
    return this.http.get<EstadisticasPost>(`${this.apiUrl}/estadisticas`)
  }

  // Metodos auxiliares para la UI
  getImportanciaColor(importancia: string): string {
    const colores: { [key: string]: string } = {
      'baja': 'success',
      'media': 'warning',
      'alta': 'danger',
      'urgente': 'dark'
    }
    return colores[importancia] || 'secondary'
  }

  getImportanciaIcon(importancia: string): string {
    const iconos: { [key: string]: string } = {
      'baja': 'fas fa-arrow-down',
      'media': 'fas fa-minus',
      'alta': 'fas fa-arrow-up',
      'urgente': 'fas fa-exclamation-triangle'
    }
    return iconos[importancia] || 'fas fa-circle'
  }
}