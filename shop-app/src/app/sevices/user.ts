import { Injectable } from '@angular/core';
import { login, signUp } from '../data-type';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';

@Injectable({
  providedIn: 'root',
})
export class User {
  constructor(
    public http: HttpClient,
    private router: Router,
  ) {}
  userLogin(data: login) {
    this.http
      .post('http://localhost:5001/user/login', data, {
        headers: {
          'Content-Type': 'application/json',
        },
        observe: 'response',
      })
      .subscribe({
        next: (res: any) => {
          if (res && res.body.accessToken) {
            localStorage.setItem('user', JSON.stringify(res.body));
            Swal.fire({
              icon: 'success',
              title: 'login Sucess!',
              text: 'Login successful',
              timer: 1500,
              showConfirmButton: false,
            }).then((e) => {
              this.router.navigate(['/']);
            });
          }
        },
        error: (e) => {
          Swal.fire({
            icon: 'error',
            title: 'error',
            text: e.message,
            timer: 1500,
            showConfirmButton: false,
          });
        },
      });
  }
  userSignUp(data: signUp) {
    this.http
      .post('http://localhost:5001/user/register', data, {
        observe: 'response',
      })
      .subscribe({
        next: (res: any) => {
          if (res && res.body.accessToken) {
            localStorage.setItem('user', JSON.stringify(res.body));
            Swal.fire({
              icon: 'success',
              title: 'Registration Sucess!',
              text: 'Login successful',
              timer: 1500,
              showConfirmButton: false,
            }).then((e) => {
              this.router.navigate(['/']);
            });
          }
        },
        error: (e) => {
          console.warn(e);
        },
      });
  }
  userLogout() {
    localStorage.removeItem('user');
    Swal.fire({
      icon: 'success',
      title: 'Logout Sucessful!',
      text: 'Logout successful',
      timer: 1500,
      showConfirmButton: false,
    }).then((e) => {
      this.router.navigate(['/']);
    });

    this.router.navigate(['/']);
  }
}
