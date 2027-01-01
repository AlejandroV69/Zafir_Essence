import { Component, inject } from '@angular/core';
import { CartService } from '../../services/cart.services';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly cartService = inject(CartService);
}
