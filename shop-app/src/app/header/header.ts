import { ChangeDetectorRef, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Seller } from '../sevices/seller';
import { User } from '../sevices/user';
import { UserProduct } from '../sevices/user-product';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuTyppe: string = 'default';
  sellerName = '';
  userName = '';
  cartItems = 0;
  selectedImage: File | null = null;
  selectedImageName: string = '';

  constructor(
    public router: Router,
    public sellerService: Seller,
    public userService: User,
    public productService: UserProduct,
    public cd: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.router.events.subscribe((e: any) => {
      if (e.url) {
        if (localStorage.getItem('seller') && e.url.includes('seller')) {
          this.menuTyppe = 'seller';
          let store = localStorage.getItem('seller');
          let data = store && JSON.parse(store);
          this.sellerName = data.email;
        } else if (localStorage.getItem('user')) {
          let store = localStorage.getItem('user');
          let data = store && JSON.parse(store);

          this.userName = data.email;
          this.menuTyppe = 'user';
        } else {
          this.menuTyppe = 'default';
        }
      }
    });

    let cartData = localStorage.getItem('localCart');

    if (cartData) {
      this.cartItems = JSON.parse(cartData).length;
    }

    this.productService.cartData.subscribe((items) => {
      this.cartItems = items;
      this.cd.detectChanges();
    });
  }

  logoutSeller() {
    this.sellerService.sellerLogout();
  }

  logoutUser() {
    this.userService.userLogout();
    this.productService.cartData.emit(0);
  }

  onImageSelect(event: any) {
    const file = event.target.files[0];

    if (file) {
      this.selectedImage = file;
      this.selectedImageName = file.name;
    }
  }

  uploadSearch() {
    if (!this.selectedImage) return;

    this.productService.yoloSearch(this.selectedImage).subscribe({
      next: (res: any) => {
        this.productService.setYoloResult(res);

        this.router.navigate(['/search'], {
          state: { result: res },
        });
      },
      error: (err) => {
        console.error('Search error:', err);
      },
    });
  }
}
