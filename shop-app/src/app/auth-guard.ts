import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { Seller } from './sevices/seller';

export const authGuard: CanActivateFn = (route, state) => {
  const sellerService = inject(Seller);
  const router = inject(Router);

  let isLoggedIn = false;

  sellerService.isSellerLoggedIn.subscribe((value) => {
    isLoggedIn = value;
  });

  if (localStorage.getItem('seller')) {
    return true;
  }

  return isLoggedIn;
};
