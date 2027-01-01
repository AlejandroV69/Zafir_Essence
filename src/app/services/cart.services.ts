import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Perfume } from '../models/perfume.model';
import { PerfumeService } from './perfume.services';

export interface CartItem {
  perfume: Perfume;
  cantidad: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly perfumeService = inject(PerfumeService);
  private readonly storageKey = 'zafir-cart';

  readonly abierto = signal(false);
  readonly items = signal<CartItem[]>(this.cargarCarrito());

  readonly totalItems = computed(() =>
    this.items().reduce((suma, item) => suma + item.cantidad, 0)
  );

  readonly totalDivisa = computed(() =>
    this.items().reduce((suma, item) => suma + item.perfume.precioUsd * item.cantidad, 0)
  );

  readonly totalBcv = computed(() =>
    this.items().reduce(
      (suma, item) => suma + this.perfumeService.obtenerPrecioBcv(item.perfume) * item.cantidad,
      0
    )
  );

  constructor() {
    effect(() => {
      localStorage.setItem(this.storageKey, JSON.stringify(this.items()));
    });
  }

  private cargarCarrito(): CartItem[] {
    try {
      const guardado = localStorage.getItem(this.storageKey);
      return guardado ? JSON.parse(guardado) : [];
    } catch {
      return [];
    }
  }

  agregar(perfume: Perfume): void {
    this.items.update((lista) => {
      const existe = lista.find((i) => i.perfume.id === perfume.id);
      if (existe) {
        return lista.map((i) =>
          i.perfume.id === perfume.id ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [...lista, { perfume, cantidad: 1 }];
    });
    this.abierto.set(true);
  }

  cambiarCantidad(id: string, delta: number): void {
    this.items.update((lista) =>
      lista
        .map((i) => (i.perfume.id === id ? { ...i, cantidad: i.cantidad + delta } : i))
        .filter((i) => i.cantidad > 0)
    );
  }

  quitar(id: string): void {
    this.items.update((lista) => lista.filter((i) => i.perfume.id !== id));
  }

  vaciar(): void {
    this.items.set([]);
  }

  togglePanel(): void {
    this.abierto.update((estado) => !estado);
  }

  generarUrlWhatsApp(telefono: string): string {
    const lineas = this.items().map((item) => {
      const divisa = (item.perfume.precioUsd * item.cantidad).toFixed(2);
      const bcv = (this.perfumeService.obtenerPrecioBcv(item.perfume) * item.cantidad).toFixed(2);
      return `• ${item.cantidad}x ${item.perfume.casa} ${item.perfume.nombre} ($${divisa} Divisa / $${bcv} BCV)`;
    });

    const mensaje = [
      'Hola Zafir Essence, quiero hacer este pedido:',
      '',
      ...lineas,
      '',
      `Total Divisa: $${this.totalDivisa().toFixed(2)}`,
      `Total BCV: $${this.totalBcv().toFixed(2)}`,
    ].join('\n');

    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  }
}
