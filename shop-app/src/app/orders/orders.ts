import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Order } from '../data-type';
import { Products } from '../sevices/products';
import { UserProduct } from '../sevices/user-product';

@Component({
  selector: 'app-orders',
  imports: [],
  templateUrl: './orders.html',
  styleUrl: './orders.css',
})
export class Orders implements OnInit {
  constructor(
    private productService: UserProduct,
    public cd: ChangeDetectorRef,
  ) {}
  id: string = '';
  orders: Order[] = [];
  ngOnInit(): void {
    let data = localStorage.getItem('user');
    if (data) {
      this.id = JSON.parse(data).id;

      this.productService.orderList(this.id).subscribe((e) => {
        this.orders = e;
        

        this.cd.detectChanges();
      });
    }
  }
}
