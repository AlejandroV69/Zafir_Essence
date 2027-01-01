import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  readonly anio = new Date().getFullYear();
  
 readonly whatsappUrl = 'https://wa.me/584143156352';
  readonly instagramUrl = 'https://www.instagram.com/zafiressence.ve/';
}