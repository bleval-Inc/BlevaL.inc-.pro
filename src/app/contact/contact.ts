import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared/directives/index';
import { BookingComponent } from '../shared/components/booking/index';
import { QuoteComponent } from '../shared/components/quote/index';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, RevealDirective, BookingComponent, QuoteComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div appReveal>
      <app-booking />
      <app-quote />
    </div>
  `
})
export class ContactComponent {}
