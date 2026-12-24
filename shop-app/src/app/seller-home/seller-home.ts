import { ChangeDetectorRef, Component, OnInit } from '@angular/core';

import { Products } from '../sevices/products';
import { getProduct, Product } from '../data-type';
import Swal from 'sweetalert2';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-seller-home',
  templateUrl: './seller-home.html',
  styleUrls: ['./seller-home.css'],
})
export class SellerHome implements OnInit {
  public productt: getProduct[] = [];
  selectedProduct: getProduct | null = null;

  constructor(
    public service: Products,
    private cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.productList();
  }

  productList() {
    this.service.getProducts().subscribe({
      next: (data) => {
        this.productt = data;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error('Error fetching products:', err);
      },
    });
  }
  openUpdate(product: getProduct) {
    this.selectedProduct = { ...product };
  }

  closeModal() {
    this.selectedProduct = null;
  }

  deleteProduct(id: string) {
    this.service.deleteProduct(id).subscribe({
      next: (data) => {
        Swal.fire({
          title: 'Deleted Sucessfully',

          icon: 'success',
        }).then((e) => {
          this.productList();
        });
      },
      error: (e) => {
        console.warn(e);
      },
    });
  }

  saveUpdate() {
    if (!this.selectedProduct) {
      return;
    }
    this.service.productUpdate(this.selectedProduct._id, this.selectedProduct).subscribe({
      next: (e) => {
        Swal.fire({
          title: 'updated Sucessfully',
          icon: 'success',
        }).then((e) => {
          this.productList();
          this.closeModal();
        });
      },
      error: (e) => {
        console.log(e);
      },
    });
  }
}
