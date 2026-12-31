import { Injectable, signal } from "@angular/core";
import { Perfume } from "../models/perfume.model";
import { PERFUMES } from "../data/perfume.data";

@Injectable({
    providedIn: 'root',
})

export class PerfumeService {
    
    readonly perfumes = signal < Perfume [] > (PERFUMES).asReadonly();
    readonly modoPrecio = signal <'divisa' | 'bcv' > ('divisa');
    private readonly ajusteBcv = 1.20;

    cambiarModoPrecio(): void {
         if(this.modoPrecio()=== 'divisa'){
            this.modoPrecio.set('bcv');
         }
         else {
            this.modoPrecio.set('divisa');
         }
    }

    obtenerPrecio(perfume:Perfume): number {
        if(this.modoPrecio()=== 'bcv'){
            return perfume.precioUsd * this.ajusteBcv;
        }
        return perfume.precioUsd;
    }
}