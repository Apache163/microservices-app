import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = 'http://localhost:3000';

  constructor(private http: HttpClient) {}

  // --- AUTH ---
  register(email: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/register`, {
      email,
      password,
    });
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`, {
      email,
      password,
    });
  }

  // --- PROFILE ---
  getProfile(): Observable<any> {
    return this.http.get(`${this.baseUrl}/profile`);
  }

  // --- ORDER ---
  createOrder(product: string, price: number): Observable<any> {
    return this.http.post(`${this.baseUrl}/orders`, { product, price });
  }
}
