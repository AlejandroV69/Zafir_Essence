import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { inject } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { PerfumeService } from './services/perfume.services';
import { Header } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { Catalog } from './components/catalog/catalog';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, DecimalPipe, Header, HeroComponent, Catalog],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('zafir-essence');
  protected readonly perfumeService = inject(PerfumeService);
}
