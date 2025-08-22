import { Component } from "@angular/core"

@Component({
  selector: "app-footer",
  standalone: true,
  template: `
    <footer class="bg-dark text-light py-4 mt-5">
      <div class="container">
        <div class="row">
          <div class="col-md-6">
            <h5><i class="fas fa-graduation-cap me-2"></i>Proyecto Final Diplomado</h5>
            <p class="mb-0">Desarrollado con Angular, Node.js, Express y MongoDB</p>
          </div>
          <div class="col-md-6 text-md-end">
            <p class="mb-0">
              <i class="fas fa-code me-2"></i>
              Desarrollado por: <strong>Maximiliano</strong>
            </p>
            <p class="mb-0">
              <i class="fas fa-calendar me-2"></i>
              {{ currentYear }}
            </p>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  currentYear = new Date().getFullYear()
}
