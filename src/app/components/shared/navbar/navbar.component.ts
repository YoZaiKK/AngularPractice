import { Component, inject } from '@angular/core';
import {Router, RouterLink, RouterLinkActive} from '@angular/router';
import { routes } from '../../../app.routes';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent {
  private _router = inject(Router);
  public routes = [...routes].filter(route => route.path !== ''  && route.path !== '**');

  handleNavigate(path: string) {
    this._router.navigateByUrl(path);
  }
}
