import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { cart } from '../data-type';
import Swal from 'sweetalert2';
import { forkJoin } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { UserProduct } from '../sevices/user-product';

@Component({
  selector: 'app-cart',
  imports: [FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  cartItems: cart[] = [];
  showCheckout = false;
  total: number = 0;
  constructor(
    private productService: UserProduct,
    private routes: Router,
    private cd: ChangeDetectorRef,
  ) {}
  ngOnInit(): void {
    let user = localStorage.getItem('user');
    if (user) {
      this.productService.getCartItems(JSON.parse(user).id).subscribe((e) => {
        this.cartItems = e;
        this.productService.cartData.emit(this.cartItems.length);
        this.cd.detectChanges();
      });
    } else {
      let local = localStorage.getItem('localCart');
      if (local) {
        this.cartItems = JSON.parse(local);
        this.cd.detectChanges();
      }
    }
  }

  openCheckout() {
    this.showCheckout = true;
  }

  closeCheckout() {
    this.showCheckout = false;
  }
  getTotal(): number {
    let total = 0;
    for (let i = 0; i < this.cartItems.length; i++) {
      const qty = this.cartItems[i].quantity;
      total += this.cartItems[i].price * qty!;
    }
    return total;
  }
  remove(id: string, uid: string) {
    this.productService.removeFromCart(id).subscribe((e) => {
      Swal.fire({
        icon: 'success',
        title: 'Removed!',
        timer: 1500,
        showConfirmButton: false,
      }).then((e) => {
        this.ngOnInit();
      });
    });
  }

  placeOrder(form: any) {

  const orderItems = this.cartItems.map((item) => ({
    productId: item.productId,
    name: item.name,
    price: item.price,
    quantity: item.quantity || 1,
    image: item.image,
  }));

  const orderData = {
    orderItems,
    address: form.address,
    phone: form.phone,
    delivery: form.delivery,
    totalAmount: this.cartItems.reduce(
      (sum, item) => sum + item.price * (item.quantity || 1),
      0
    ),
    date: new Date(),
  };

  this.productService.checkout(orderData).subscribe(() => {

    const deleteRequests = this.cartItems.map(item =>
      this.productService.removeFromCart(item._id!)
    );

    forkJoin(deleteRequests).subscribe(() => {

      this.closeCheckout();

      Swal.fire({
        icon: 'success',
        title: 'Order Placed',
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        this.routes.navigate(['/']);
      });

    });

  });
}
}
