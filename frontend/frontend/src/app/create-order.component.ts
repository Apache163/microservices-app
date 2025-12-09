import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { OrderService } from './services/order.service';

@Component({
  selector: 'app-create-order',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="card">
      <div class="card-header">
        <div class="card-title">Create order</div>
        <div class="card-subtitle">
          Orders → Order Service → RabbitMQ → Notification Service
        </div>
      </div>

      <form class="form" (ngSubmit)="onSubmit()" #orderForm="ngForm">
        <div class="form-row">
          <label for="product">Product</label>
          <input
            id="product"
            type="text"
            name="product"
            [(ngModel)]="product"
            required
          />
        </div>

        <div class="form-row">
          <label for="price">Price</label>
          <input
            id="price"
            type="number"
            name="price"
            [(ngModel)]="price"
            required
            min="1"
          />
        </div>

        <div class="btn-row">
          <button
            class="btn btn-primary"
            type="submit"
            [disabled]="orderForm.invalid || loading"
          >
            {{ loading ? 'Sending...' : 'Send order' }}
          </button>
          <a class="btn btn-secondary" routerLink="/profile" type="button">
            Back to profile
          </a>
        </div>
      </form>

      <div *ngIf="successMessage" class="alert alert-success">
        {{ successMessage }}
      </div>
      <div *ngIf="error" class="alert alert-error">
        {{ error }}
      </div>
    </div>
  `,
})
export class CreateOrderComponent {
  product = '';
  price: number | null = null;
  loading = false;
  successMessage = '';
  error = '';

  constructor(private orderService: OrderService) {}

  onSubmit() {
    if (!this.product || this.price == null) return;

    this.loading = true;
    this.successMessage = '';
    this.error = '';

    this.orderService.createOrder(this.product, this.price).subscribe({
      next: (res) => {
        this.loading = false;
        this.successMessage = `Order sent: ${res.order.product} / ${res.order.price}`;
      },
      error: (err) => {
        this.loading = false;
        this.error = err?.error?.message || 'Failed to send order';
      },
    });
  }
}
