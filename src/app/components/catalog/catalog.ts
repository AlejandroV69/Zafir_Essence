import { Component, computed, inject, signal } from '@angular/core';
import { Genero } from '../../models/perfume.model';
import { PerfumeService } from '../../services/perfume.services';
import { PerfumeCard } from '../perfume-card/perfume-card';

@Component({
  selector: 'app-catalog',
  imports: [PerfumeCard],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  protected readonly perfumeService = inject(PerfumeService);

  // Filtros seleccionados actualmente
  readonly generoActivo = signal<'todos' | Genero>('todos');
  readonly casaActiva = signal<string>('Todas');

  readonly generos: Array<'todos' | Genero> = ['todos', 'hombre', 'mujer', 'unisex'];

  // Saca las casas únicas automáticamente desde tus perfumes
  readonly casas = computed(() => {
    const lista = this.perfumeService.perfumes().map((p) => p.casa);
    return ['Todas', ...new Set(lista)];
  });

  // Se recalcula sola cada vez que cambia generoActivo() o casaActiva()
  readonly perfumesFiltrados = computed(() => {
    return this.perfumeService.perfumes().filter((perfume) => {
      const coincideGenero =
        this.generoActivo() === 'todos' || perfume.genero === this.generoActivo();
      const coincideCasa =
        this.casaActiva() === 'Todas' || perfume.casa === this.casaActiva();

      return coincideGenero && coincideCasa;
    });
  });
}