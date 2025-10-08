import { Routes } from '@angular/router';
import { Navbar } from './navbar/navbar';
import { LoginComponent } from './login.component/login.component';
// import { Front} from './front/front';
export const routes: Routes = [
    { path: 'home', component: Navbar },
    { path: 'login', component: LoginComponent  },
    { path: 'signin', component: Navbar },
    { path: '', redirectTo: '/home', pathMatch: 'full' }

];
