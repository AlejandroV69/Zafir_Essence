import { Injectable, signal } from '@angular/core';
import { Perfume } from '../models/perfume.model';
import { PERFUMES } from '../data/perfume.data';

@Injectable({
  providedIn: 'root',
})
export class PerfumeService {
  readonly perfumes = signal<Perfume[]>(PERFUMES).asReadonly();
  private readonly ajusteBcv = 1.2;

  obtenerPrecioBcv(perfume: Perfume): number {
    return perfume.precioUsd * this.ajusteBcv;
  }
}
