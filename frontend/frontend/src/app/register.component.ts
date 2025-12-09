import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from './services/api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss'],
})
export class RegisterComponent {
  email = '';
  password = '';
  message = '';

  constructor(private api: ApiService, private router: Router) {}

  register() {
    this.api.register(this.email, this.password).subscribe({
      next: () => {
        this.router.navigate(['/auth/login']); // редирект на форму логина
      },
      error: () => (this.message = 'Registration failed'),
    });
  }
}
