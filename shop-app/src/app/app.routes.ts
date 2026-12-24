import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Sellers } from './seller-auth/seller';
import { SellerHome } from './seller-home/seller-home';
import { authGuard } from './auth-guard';
import { SellerAddProduct } from './seller-add-product/seller-add-product';
import { ProductDetails } from './product-details/product-details';
import { UserAuth } from './user-auth/user-auth';
import { Cart } from './cart/cart';
import { Orders } from './orders/orders';
import { Search } from './search/search';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'seller',
    component: Sellers,
  },
  {
    path: 'seller-home',
    component: SellerHome,
    canActivate: [authGuard],
  },
  {
    path: 'seller-add-product',
    component: SellerAddProduct,
    canActivate: [authGuard],
  },
  {
    path: 'product-detail/:productId',
    component: ProductDetails,
  },
  {
    path: 'user-auth',
    component: UserAuth,
  },
  {
    path: 'cart',
    component: Cart,
  },
  {
    path: 'orders',
    component: Orders,
  },
  {
    path: 'search',
    component: Search,
  },
];
