
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {

  email = '';
  password = '';
  errorMessage = '';
  isLoading = false;
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) { }

  login(): void {
    this.errorMessage = '';

    if (!this.email.trim() || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs.';
      return;
    }

    this.isLoading = true;

    this.authService.login({
      email: this.email.trim(),
      password: this.password
    }).subscribe({
      next: (response: any) => {
        this.isLoading = false;

        if (response.role === 'ADMIN') {
          sessionStorage.setItem('isAdminLoggedIn', 'true');
          sessionStorage.removeItem('isUserLoggedIn');
          this.router.navigate(['/dashboard']);
        }
        else if (response.role === 'USER') {
          sessionStorage.setItem('isUserLoggedIn', 'true');
          sessionStorage.removeItem('isAdminLoggedIn');
          this.router.navigate(['/user']);
        }
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Email ou mot de passe incorrect.';
      }
    });
  }
}
