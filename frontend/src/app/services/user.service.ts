import { Injectable } from '@angular/core'
import { HttpClient } from '@angular/common/http'
import { Observable } from 'rxjs'
import { User } from './auth.service'

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'http://localhost:3000/api/users'

  constructor(private http: HttpClient) {}

  updateProfile(updateData: Partial<User>): Observable<User> {
    console.log('🔄 Actualizando perfil:', updateData)
    return this.http.put<User>(`${this.apiUrl}/profile`, updateData)
  }

  deleteAccount(): Observable<any> {
    console.log('🗑️ Eliminando cuenta')
    return this.http.delete(`${this.apiUrl}/account`)
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(this.apiUrl)
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${id}`)
  }

  getCurrentProfile(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/profile`)
  }

  updateUser(user: User): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${user.id}`, user)
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`)
  }

  changePassword(currentPassword: string, newPassword: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/change-password`, {
      currentPassword,
      newPassword
    })
  }
}