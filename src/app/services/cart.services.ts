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

  // Estado del carrito y si el panel lateral está abierto
  readonly abierto = signal(false);
  readonly items = signal<CartItem[]>(this.cargarCarrito());

  // Cantidad total de botellas (para el contador en el Header)
  readonly totalItems = computed(() =>
    this.items().reduce((suma, item) => suma + item.cantidad, 0)
  );

  // Total en USD (Divisa o BCV según lo que eligió el cliente)
  readonly totalPrecio = computed(() =>
    this.items().reduce(
      (suma, item) => suma + this.perfumeService.obtenerPrecio(item.perfume) * item.cantidad,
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
    this.abierto.set(true); // abre el panel al agregar un perfume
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
    const modo = this.perfumeService.modoPrecio() === 'bcv' ? 'USD a tasa BCV' : 'USD Divisa';
    const lineas = this.items().map((item) => {
      const precio = this.perfumeService.obtenerPrecio(item.perfume).toFixed(2);
      return `• ${item.cantidad}x ${item.perfume.casa} ${item.perfume.nombre} ($${precio})`;
    });

    const mensaje = [
      'Hola Zafir Essence, quiero hacer este pedido:',
      '',
      ...lineas,
      '',
      `Modalidad: ${modo}`,
      `Total estimado: $${this.totalPrecio().toFixed(2)}`,
    ].join('\n');

    return `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
  }
} 