import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { BookingPopupService } from '../services/booking-popup.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class HeaderComponent implements OnInit, OnDestroy {
  private scrollListener: (() => void) | null = null;
  private readonly bookingService = inject(BookingPopupService);

  openBookingPopup() {
    this.bookingService.open();
  }

  ngOnInit() {
    if (typeof window === 'undefined') return;
    this.scrollListener = () => {
      const nav = document.getElementById('mainNav');
      if (nav) {
        nav.classList.toggle('scrolled', window.scrollY > 60);
      }
    };
    window.addEventListener('scroll', this.scrollListener);
  }

  ngOnDestroy() {
    if (this.scrollListener) {
      window.removeEventListener('scroll', this.scrollListener);
    }
  }
}
