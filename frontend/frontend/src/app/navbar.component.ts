import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="nav" *ngIf="isLoggedIn()">
      <button (click)="go('/profile')">Profile</button>
      <button (click)="go('/orders')">Create Order</button>
      <button (click)="logout()">Logout</button>
    </nav>
  `,
  styles: [`
    .nav {
      display: flex;
      gap: 12px;
      padding: 10px;
      background: #f0f0f0;
      border-bottom: 1px solid #ddd;
    }
    button {
      padding: 8px 14px;
      border-radius: 6px;
      border: none;
      background: #1976d2;
      color: white;
      cursor: pointer;
    }
    button:hover {
      background: #125a9c;
    }
  `]
})
export class NavbarComponent {

  constructor(private router: Router) {}

  isLoggedIn() {
    return !!localStorage.getItem('token');
  }

  go(path: string) {
    this.router.navigate([path]);
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/auth/login']);
  }
}
