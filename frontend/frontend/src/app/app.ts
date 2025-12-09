import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,   // для *ngIf
    RouterOutlet    // для <router-outlet>
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.scss'],
})
export class AppComponent {
  notice = '';

  constructor(private router: Router) {}

  setNotice(message: string) {
    this.notice = message;
    setTimeout(() => (this.notice = ''), 3000);
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
    window.location.href = '/auth/login';
  }

  // 🔥 ВОТ ЭТОЙ ФУНКЦИИ НЕ ХВАТАЛО
  goTo(path: string) {
    this.router.navigate([path]);
  }
}
