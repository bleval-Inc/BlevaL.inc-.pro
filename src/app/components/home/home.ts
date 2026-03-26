import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {
  openChat() {
    // Open chat widget or WhatsApp
    window.open('https://wa.me/27210000000', '_blank');
  }
}

