import { Component } from '@angular/core';
import { Header } from './components/header/header';
import { HeroComponent } from './components/hero/hero';
import { Catalog } from './components/catalog/catalog';
import { CartDrawer } from './components/cart-drawer/cart-drawer';
import { Entregas } from './components/entregas/entregas';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Header, HeroComponent, Catalog, CartDrawer, Entregas, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
