import { Component } from '@angular/core'
import { CommonModule } from '@angular/common'
import { RouterModule } from '@angular/router'
import { AuthService, User } from "../../services/auth.service" 

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container mt-4">
      <div class="jumbotron bg-primary text-white p-5 rounded">
        <h1 class="display-4">¡Bienvenido a TaskFlow!</h1>
        <p class="lead">Tu aplicación de gestión de tareas y posts.</p>
        <hr class="my-4 border-light">
        <p>Organiza tus tareas y comparte contenido con la comunidad.</p>
        <a class="btn btn-light btn-lg" routerLink="/register" role="button">
          <i class="fas fa-rocket me-2"></i>Comenzar Ahora
        </a>
      </div>

      <div class="row mt-5">
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="fas fa-tasks fa-3x text-primary mb-3"></i>
              <h5 class="card-title">Gestión de Tareas</h5>
              <p class="card-text">Organiza y administra tus tareas de manera eficiente.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="fas fa-users fa-3x text-success mb-3"></i>
              <h5 class="card-title">Comunidad</h5>
              <p class="card-text">Conecta y comparte con otros usuarios.</p>
            </div>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card h-100">
            <div class="card-body text-center">
              <i class="fas fa-chart-line fa-3x text-warning mb-3"></i>
              <h5 class="card-title">Progreso</h5>
              <p class="card-text">Visualiza tu progreso y estadísticas.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class HomeComponent {

}