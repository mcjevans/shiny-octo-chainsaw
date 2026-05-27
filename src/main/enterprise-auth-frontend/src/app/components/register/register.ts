import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// Important: Make sure this path correctly points to your auth.ts file!
import { AuthService } from '../../services/auth'; 

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html', // Adjusted to match your version's filename if it dropped .component here too
  styleUrls: ['./register.css']    // Adjusted to match your version's filename if it dropped .component here too
})
export class RegisterComponent {
  user = { username: '', email: '', password: '' };
  message = '';
  isSuccess = false;

  constructor(private authService: AuthService) {}

  onRegister() {
    this.authService.register(this.user).subscribe({
      next: (response) => {
        this.message = 'Registration successful! You can now log in.';
        this.isSuccess = true;
      },
      error: (err) => {
        this.message = err.error || 'Registration failed. Username might be taken.';
        this.isSuccess = false;
      }
    });
  }
}
