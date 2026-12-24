import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { login, signUp } from '../data-type';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class Seller {
  isSellerLoggedIn = new BehaviorSubject<boolean>(false);
  isLoginError = new EventEmitter(false);
  constructor(
    private http: HttpClient,
    public routes: Router,
  ) {}

  sellerSignUp(data: signUp) {
    this.http
      .post('http://localhost:5001/seller/register', data, {
        observe: 'response',
      })
      .subscribe({
        next: (res: any) => {
          if (res && res.body.accessToken) {
            this.isSellerLoggedIn.next(true);
            localStorage.setItem('seller', JSON.stringify(res.body));

            Swal.fire({
              icon: 'success',
              title: 'Account Created!',
              text: 'Signup successful',
              timer: 1500,
              showConfirmButton: false,
            });

            this.routes.navigate(['/seller-home']);
          } else {
            Swal.fire({
              title: 'Signup Failed',
              text: 'Something went wrong',
              icon: 'error',
            });
          }
        },
        error: (err) => {
          console.warn(err);

          Swal.fire({
            title: 'Error',
            text: err.error?.message || 'Server error',
            icon: 'error',
          });
        },
      });
  }

  sellerLogin(data: login) {
    this.http
      .post('http://localhost:5001/seller/login', data, {
        headers: {
          'Content-Type': 'application/json',
        },
        observe: 'response',
      })
      .subscribe({
        next: (res: any) => {
          console.log('Response:', res);

          if (res?.body?.accessToken) {
            this.isSellerLoggedIn.next(true);

            localStorage.setItem('seller', JSON.stringify(res.body));

            Swal.fire({
              icon: 'success',
              title: 'Welcome Back!',
              text: 'Login successful',
              timer: 1500,
              showConfirmButton: false,
            });

            this.routes.navigate(['/seller-home']);
          } else {
            Swal.fire({
              title: 'Login Failed',
              text: 'Invalid email or password',
              icon: 'error',
            });
          }
        },
        error: (err) => {
          console.error('Error:', err);

          Swal.fire({
            title: 'Error',
            text: err?.error?.message || 'Server error',
            icon: 'error',
          });
        },
      });
  }
  reloadSeller() {
    if (localStorage.getItem('seller')) {
      this.isSellerLoggedIn.next(true);
      this.routes.navigate(['/seller-home']);
    }
  }
  sellerLogout() {
    localStorage.removeItem('seller');
    Swal.fire({
      icon: 'success',
      title: 'alert!',
      text: 'Logout successful',
      timer: 1500,
      showConfirmButton: false,
    });
    this.routes.navigate(['/']);
  }
}
