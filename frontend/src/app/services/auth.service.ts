import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { BehaviorSubject, Observable, tap } from 'rxjs'

export interface User {
  _id: string
  id?: string
  nombre: string
  email: string
  telefono?: string           // ✅ Agregar teléfono
  fechaNacimiento?: string    // ✅ Agregar fecha de nacimiento
  fechaRegistro?: Date
  avatar?: string
  rol?: string
  activo?: boolean
}

export interface LoginResponse {
  token: string
  user: User
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth'
  private currentUserSubject = new BehaviorSubject<User | null>(null)
  public currentUser$ = this.currentUserSubject.asObservable()

  constructor(private http: HttpClient) {
    this.loadUserFromStorage()
  }

  private loadUserFromStorage() {
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      try {
        const user = JSON.parse(userData)
        this.currentUserSubject.next(user)
        console.log('✅ Usuario cargado desde localStorage:', user)
      } catch (error) {
        console.error('❌ Error al cargar usuario:', error)
        this.logout()
      }
    }
  }

  get currentUser(): User | null {
    return this.currentUserSubject.value
  }

  // ✅ CORREGIR EL MÉTODO LOGIN
  login(email: string, password: string): Observable<LoginResponse>
  login(loginData: {email: string, password: string}): Observable<LoginResponse>
  login(emailOrData: string | {email: string, password: string}, password?: string): Observable<LoginResponse> {
    let loginPayload: {email: string, password: string}
    
    if (typeof emailOrData === 'string') {
      loginPayload = { email: emailOrData, password: password! }
    } else {
      loginPayload = emailOrData
    }
    
    console.log('🔐 Intentando login para:', loginPayload.email)
    
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, loginPayload).pipe(
      tap(response => {
        console.log('✅ Login exitoso:', response)
        
        const user = {
          ...response.user,
          id: response.user._id || response.user.id
        }
        
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(user))
        this.currentUserSubject.next(user)
      })
    )
  }

  register(userData: any): Observable<LoginResponse> {
    console.log('📝 Registrando usuario:', userData)
    
    return this.http.post<LoginResponse>(`${this.apiUrl}/register`, userData).pipe(
      tap(response => {
        console.log('✅ Registro exitoso:', response)
        
        const user = {
          ...response.user,
          id: response.user._id || response.user.id
        }
        
        localStorage.setItem('token', response.token)
        localStorage.setItem('user', JSON.stringify(user))
        this.currentUserSubject.next(user)
      })
    )
  }

  // ✅ AGREGAR MÉTODO PARA ACTUALIZAR USUARIO
  updateCurrentUser(updatedUser: User): void {
    console.log('🔄 Actualizando usuario actual:', updatedUser)
    localStorage.setItem('user', JSON.stringify(updatedUser))
    this.currentUserSubject.next(updatedUser)
  }

  logout(): void {
    console.log('👋 Cerrando sesión')
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    this.currentUserSubject.next(null)
  }

  isAuthenticated(): boolean {
    const token = localStorage.getItem('token')
    const user = this.currentUser
    return !!(token && user)
  }

  getToken(): string | null {
    return localStorage.getItem('token')
  }
}