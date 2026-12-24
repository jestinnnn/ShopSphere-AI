import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Seller } from '../sevices/seller';
import { Router } from '@angular/router';
import { login, signUp } from '../data-type';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-seller',
  imports: [FormsModule],
  templateUrl: './seller.html',
  styleUrl: './seller.css',
})
export class Sellers {
  constructor(
    public seller: Seller,
    public router: Router,
  ) {}
  flag = true;

  ngOnInit(): void {
    this.seller.reloadSeller();
  }
  signup(data: signUp) {
    if (!data.email || !data.password) {
      Swal.fire('Error', 'All fields are required', 'error');
      return;
    }
    this.seller.sellerSignUp(data);
  }
  login(data: login) {
    if (!data.email || !data.password) {
      Swal.fire('Error', 'All fields are required', 'error');
      return;
    }
    this.seller.sellerLogin(data);
  }
}
