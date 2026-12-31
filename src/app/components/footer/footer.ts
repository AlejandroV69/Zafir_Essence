import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly anio = new Date().getFullYear();
  // 👇 Cambia por tu número real y tu usuario de Instagram
  readonly whatsappUrl = 'https://wa.me/584120000000';
  readonly instagramUrl = 'https://instagram.com/zafiressence';
}