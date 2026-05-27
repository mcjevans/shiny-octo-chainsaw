import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {
  credentials = { username: '', password: '' };
  message = '';
  isSuccess = false;

  constructor(private authService: AuthService) {}

  onLogin() {
    this.authService.login(this.credentials).subscribe({
      next: (response) => {
        this.message = 'Login Successful! Welcome back.';
        this.isSuccess = true;
      },
      error: (err) => {
        this.message = 'Invalid credentials. Please try again.';
        this.isSuccess = false;
      }
    });
  }
}
