
import { Component, OnInit } from '@angular/core';
import {
  Router,
  RouterOutlet,
  RouterLink,
  RouterLinkActive,
  NavigationEnd
} from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  isLoggedIn = false;

  constructor(private router: Router) {}

  ngOnInit(): void {

    this.isLoggedIn =
      sessionStorage.getItem('isAdminLoggedIn') === 'true';

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
        this.isLoggedIn =
          sessionStorage.getItem('isAdminLoggedIn') === 'true';
      });
  }

  logout(): void {

    sessionStorage.removeItem('isAdminLoggedIn');

    this.isLoggedIn = false;

    this.router.navigate(['/login']);
  }

}
