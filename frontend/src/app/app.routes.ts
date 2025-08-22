import { Routes } from "@angular/router"
import { HomeComponent } from "./components/home/home.component"
import { LoginComponent } from "./components/auth/login/login.component"
import { RegisterComponent } from "./components/auth/register/register.component"
import { DashboardComponent } from "./components/dashboard/dashboard.component"
import { ProfileComponent } from "./components/profile/profile.component"
import { PostsComponent } from "./components/posts/posts.component"
import { EstadisticasComponent } from "./components/estadisticas/estadisticas.component"
import { authGuard } from "./guards/auth.guard"

export const routes: Routes = [
  {
    path: "",
    component: HomeComponent,
  },
  {
    path: "login",
    component: LoginComponent,
  },
  {
    path: "register",
    component: RegisterComponent,
  },
  {
    path: "dashboard",
    component: DashboardComponent,
    canActivate: [authGuard],
  },
  {
    path: "profile",
    component: ProfileComponent,
    canActivate: [authGuard],
  },
  {
    path: "posts",
    component: PostsComponent,
    canActivate: [authGuard],
  },
  {
    path: "estadisticas",
    component: EstadisticasComponent,
    canActivate: [authGuard],
  },
  {
    path: "**",
    redirectTo: "",
  },
]