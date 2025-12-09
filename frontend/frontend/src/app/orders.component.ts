import { Component } from '@angular/core';
import { ApiService } from './services/api.service';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss'],
})
export class OrdersComponent {
  product = '';
  price: number | null = null;
  message = '';

  constructor(private api: ApiService) {}

  create() {
    if (!this.isLoggedIn()) return;

    this.api.createOrder(this.product, this.price || 0).subscribe({
      next: (res) => (this.message = 'Заказ создан'),
      error: () => (this.message = 'Ошибка при создании заказа'),
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
