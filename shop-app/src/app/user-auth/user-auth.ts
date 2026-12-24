import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';
import { cart, login, Product, signUp } from '../data-type';
import { User } from '../sevices/user';
import { Router } from '@angular/router';
import { Products } from '../sevices/products';

@Component({
  selector: 'app-user-auth',
  imports: [FormsModule],
  templateUrl: './user-auth.html',
  styleUrl: './user-auth.css',
})
export class UserAuth {
  flag = true;
  constructor(
    private service: User,
    public router: Router,
    private productService: Products,
  ) {}

  signup(data: signUp) {
    if (!data.email || !data.password) {
      Swal.fire('Error', 'All fields are required', 'error');
      return;
    }
    this.service.userSignUp(data);
  }
  login(data: login) {
    if (!data.email || !data.password) {
      Swal.fire('Error', 'All fields are required', 'error');
      return;
    }
    this.service.userLogin(data);
  }

  // localCartToRemoteCart() {
  //   let data = localStorage.getItem('localCart');
  //   if (data) {
  //     let cartDataList: Product[] = JSON.parse(data);
  //     let user = localStorage.getItem('user');
  //     if (user) {
  //       let userId = JSON.parse(user).id;
  //       cartDataList.forEach((product: Product, index) => {
  //         let cartData: cart = { ...product, productId: product.id, userId };
  //         delete cartData.id;
  //         setTimeout(() => {
  //           this.productService.addToCart(cartData).subscribe((e) => {
  //             if (e) {
  //               console.log('stred in db');
  //             }
  //           });
  //           if (cartDataList.length === index + 1) {
  //             localStorage.removeItem('localCart');
  //           }
  //         }, 500);
  //       });
  //     }
  //   }
  // }
}
