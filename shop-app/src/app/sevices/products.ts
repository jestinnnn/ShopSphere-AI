import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { cart, getProduct, Order, Product } from '../data-type';
import { Observable, switchMap, tap } from 'rxjs';
import Swal from 'sweetalert2';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Products {
  cartData = new EventEmitter<number>();
  constructor(
    public http: HttpClient,
    public routes: Router,
  ) {}
  getToken() {
    const seller = localStorage.getItem('seller');

    let token = '';

    if (seller) {
      token = JSON.parse(seller).accessToken;
      return token;
    }
    return null;
  }
  addProduct(data: FormData) {
    let token = this.getToken();

    return this.http.post<Product>(`http://localhost:5001/seller/product/add`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  getProducts(): Observable<getProduct[]> {
    let token = this.getToken();

    return this.http.get<getProduct[]>('http://localhost:5001/seller/product/get');
  }

  deleteProduct(id: string) {
    let token = this.getToken();
    return this.http.delete<void>(`http://localhost:5001/seller/product/delete/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }
  productUpdate(id: string, data: getProduct) {
    let token = this.getToken();
    return this.http.put<void>(`http://localhost:5001/seller/product/update/${id}`, data, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  // localAddToCart(data: Product) {
  //   let cartData: Product[] = [];
  //   const localCart = localStorage.getItem('localCart');

  //   if (localCart) {
  //     try {
  //       const parsed = JSON.parse(localCart);
  //       cartData = Array.isArray(parsed) ? parsed : [];

  //       const existingIndex = cartData.findIndex((item) => item.id === data.id);

  //       if (existingIndex !== -1) {
  //         cartData[existingIndex].quantity =
  //           (cartData[existingIndex].quantity || 1) + (data.quantity || 1);
  //       } else {
  //         cartData.push({ ...data, quantity: data.quantity || 1 });
  //       }
  //     } catch (error) {
  //       console.error('Corrupted cart data');
  //       cartData = [{ ...data, quantity: data.quantity || 1 }];
  //     }
  //   } else {
  //     cartData.push({ ...data, quantity: data.quantity || 1 });
  //   }

  //   localStorage.setItem('localCart', JSON.stringify(cartData));

  //   this.cartData.emit(cartData.length);
  // }
}
