import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { cart, getProduct, Product, RecommendedProductUI } from '../data-type';
import { UserProduct } from '../sevices/user-product';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink, CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  public productt: getProduct | undefined;
  quantity: number = 1;
  recProduct: RecommendedProductUI[] = [];
  loading = false;

  constructor(
    public route: Router,
    public cd: ChangeDetectorRef,
    public data: ActivatedRoute,
    private productService: UserProduct,
  ) {}
  ngOnInit(): void {
    let id = this.data.snapshot.paramMap.get('productId');

    if (id) {
      this.loading = true;
      this.productService.getProductById(id).subscribe({
        next: (res) => {
          this.productt = res;
        },
        error: (err) => {
          console.warn(err);
        },
      });
      this.productService.getRecomentation(id).subscribe({
        next: (res) => {
          this.recProduct = res;
          this.cd.detectChanges();
        },
        error: (err) => {
          console.warn(err);
        },
      });
      this.loading = false;
    }
    let user = localStorage.getItem('user');
    // if (user) {
    //   this.productService.getCartItems(JSON.parse(user).id).subscribe((e) => {
    //     this.productService.cartData.emit(e.length);
    //   });
    // }
  }

  increase() {
    this.quantity++;
  }

  decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }
  nav(id: string) {
    this.route.navigate(['/product-detail', id]);
  }
  addCart() {
    if (this.productt) {
      let quantity = this.quantity;
      // if (!localStorage.getItem('user')) {
      //   this.productService.localAddToCart(this.productt);
      // } else {
      let user = localStorage.getItem('user');
      let userId = user && JSON.parse(user).id;
      let cartData: cart = {
        userId: userId,
        productId: this.productt._id,
        name: this.productt.name,
        price: this.productt.price,
        image: this.productt.image,
        color: this.productt.color,
        category: this.productt.category,
        description: this.productt.description,
        quantity: quantity,
      };
      this.productService.addToCart(cartData).subscribe(() => {
        Swal.fire({
          icon: 'success',
          title: 'Added to Cart',
          timer: 1500,
          showConfirmButton: false,
        }).then(() => {
          this.route.navigate(['/cart']);
        });

        this.cd.detectChanges();
      });
      // }
    }
  }
  
}
