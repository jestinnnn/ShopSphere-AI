import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { cart, getProduct, Order, Product, RecommendedProductUI } from '../data-type';
import { Observable, switchMap, tap } from 'rxjs';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class UserProduct {
  cartData = new EventEmitter<number>();
  private yoloResult: any;

  constructor(
    public http: HttpClient,
    public routes: Router,
  ) {}

  getToken() {
    const seller = localStorage.getItem('user');

    let token = '';

    if (seller) {
      token = JSON.parse(seller).accessToken;
      return token;
    }
    return null;
  }

  setYoloResult(data: any) {
    this.yoloResult = data;
  }

  getYoloResult() {
    return this.yoloResult;
  }

  getProductById(id: string): Observable<getProduct> {
    return this.http.get<getProduct>(`http://localhost:5001/user/product/get/${id}`);
  }

  getRecomentation(id: String) {
    return this.http.get<RecommendedProductUI[]>(`http://localhost:5001/user/getRec/${id}`);
  }
  addToCart(data: cart) {
    return this.http
      .post(`http://localhost:5001/user/cart/add`, {
        ...data,
        quantity: data.quantity || 1,
      })
      .pipe(
        switchMap(() => this.http.get<cart[]>(`http://localhost:5001/user/cart/${data.userId}`)),
        tap((cartItems) => {
          this.cartData.emit(cartItems.length);
        }),
      );
  }
  getCartItems(userId: string) {
    return this.http.get<cart[]>(`http://localhost:5001/user/cart/${userId}`);
  }

  removeFromCart(cartId: string) {
    return this.http.delete(`http://localhost:5001/user/cart/${cartId}`);
  }

  checkout(orderData: any) {
    let token = this.getToken();

    this.cartData.emit(0);

    return this.http.post('http://localhost:5001/user/orders', orderData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  orderList(id: string) {
    let token = this.getToken();
    return this.http.get<Order[]>(`http://localhost:5001/user/myorders/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  yoloSearch(imageFile: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', imageFile);

    return this.http.post('http://localhost:5001/user/yolo/get', formData);
  }
}
