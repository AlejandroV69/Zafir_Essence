import { Component, inject, input, signal } from "@angular/core";
import { DecimalPipe } from "@angular/common";
import { Perfume } from '../../models/perfume.model';
import { PerfumeService } from "../../services/perfume.services";
import { CartService } from '../../services/cart.services';

@Component({
    selector: 'app-perfume-card',
    templateUrl: './perfume-card.html',
    styleUrl: './perfume-card.css',
    imports: [DecimalPipe],
})
export class PerfumeCard {

    readonly perfume = input.required<Perfume>();
    protected readonly perfumeService = inject(PerfumeService);
    protected readonly cartService = inject(CartService); 
    readonly verNotas = signal(false);
}