import { Component, inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { CartService } from '../../services/cart.services';
import { PerfumeService } from '../../services/perfume.services';

@Component({
  selector: 'app-cart-drawer',
  imports: [DecimalPipe],
  templateUrl: './cart-drawer.html',
  styleUrl: './cart-drawer.css',
})
export class CartDrawer {
  protected readonly cartService = inject(CartService);
  protected readonly perfumeService = inject(PerfumeService);


  readonly whatsappUrl = '584143156352'; 
}