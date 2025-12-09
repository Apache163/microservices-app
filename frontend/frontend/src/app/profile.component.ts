import { Component, OnInit } from '@angular/core';
import { ApiService } from './services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss'],
})
export class ProfileComponent implements OnInit {
  profile: any = null;
  loading = true;

  constructor(private api: ApiService) {}

  ngOnInit(): void {
    if (!this.isLoggedIn()) {
      this.loading = false;
      return;
    }

    this.api.getProfile().subscribe({
      next: (res) => {
        this.profile = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
