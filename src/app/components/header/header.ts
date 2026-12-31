import { Component, inject } from "@angular/core";
import { PerfumeService } from "../../services/perfume.services";
import { CartService } from "../../services/cart.services";

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
    protected readonly perfumeService = inject(PerfumeService);
    protected readonly cartService = inject(CartService);
}

