import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Products } from '../sevices/products';
import { getProduct, Product } from '../data-type';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  loading = true;
  productt: getProduct[] = [];
  constructor(
    public route: Router,
    private service: Products,
    private cd: ChangeDetectorRef,
  ) {}
  ngOnInit() {
    this.loading = true;

    this.service.getProducts().subscribe({
      next: (e) => {
        console.log(e);
        const shuffledProducts = [...e].sort(() => Math.random() - 0.5);
        this.productt = shuffledProducts;
        this.loading = false;
        this.cd.detectChanges();
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      },
    });
  }
  nav(id: string) {
    this.route.navigate(['/product-detail', id]);
  }
}
