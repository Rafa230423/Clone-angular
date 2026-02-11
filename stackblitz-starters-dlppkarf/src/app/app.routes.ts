import { Routes } from '@angular/router';
import { LandingComponent } from '../landing/landing.component';
import { LoginComponent } from '../login/login.component';
import { HomeComponent } from '../home/home.component';
import { RegisterComponent } from '../register/register.component';
import { authGuard } from './auth.guard';
import { RecoverComponent } from '../recover/recover.component';
import { ProfileDetailComponent } from '../profile-detail/profile-detail.component';
import { CodexComponent } from '../codex/codex.component';
import { CharacterDetailComponent } from '../character-detail/character-detail.component';
import { MapSectionComponent } from '../map/map-section.component';
import { MissionsComponent } from '../missions/missions.component';




export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'recover', component: RecoverComponent },
  { path: 'home', component: HomeComponent, canActivate: [authGuard] },
  { path: 'profile-detail', component: ProfileDetailComponent },
  { path: 'codex', component: CodexComponent },
  { path: 'character/:id', component: CharacterDetailComponent },
  { path: 'map', component: MapSectionComponent},
  { path: 'missions', component: MissionsComponent }




  

];
