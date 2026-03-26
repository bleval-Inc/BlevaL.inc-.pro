import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BookingPopupService } from '../services/booking-popup.service';

@Component({
  selector: 'app-booking-popup',
  standalone: true,
  imports: [CommonModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <div class="booking-popup-overlay" *ngIf="bookingService.isOpen()" (click)="bookingService.close()">
      <div class="booking-popup" (click)="$event.stopPropagation()">
        <div class="booking-popup-header">
          <h3>Book Your Free Trial</h3>
          <button class="close-btn" (click)="bookingService.close()">&times;</button>
        </div>
        <div class="booking-form-wrap">
          <form>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">First Name</label>
                <input type="text" class="form-input" placeholder="Kyle">
              </div>
              <div class="form-group">
                <label class="form-label">Last Name</label>
                <input type="text" class="form-input" placeholder="Mokoena">
              </div>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">Email</label>
                <input type="email" class="form-input" placeholder="kyle@email.com">
              </div>
              <div class="form-group">
                <label class="form-label">Phone</label>
                <input type="tel" class="form-input" placeholder="+27 82 000 0000">
              </div>
            </div>
            <div class="form-group">
              <label class="form-label">Preferred Class</label>
              <select class="form-input">
                <option>HIIT Training</option>
                <option>Boxing Fit</option>
                <option>Power Yoga</option>
                <option>Free Weights</option>
              </select>
            </div>
            <button type="submit" class="btn-submit">Confirm Free Trial →</button>
          </form>
        </div>
      </div>
    </div>

    <style>
      .booking-popup-overlay {
        position: fixed;
        inset: 0;
        background: rgba(10,10,10,0.95);
        backdrop-filter: blur(10px);
        z-index: 1000;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        padding: 2rem;
        animation: slideInLeft 0.4s ease-out;
      }
      
      @keyframes slideInLeft {
        from { transform: translateX(-100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }

      .booking-popup {
        background: var(--black-card);
        border: 1px solid var(--border);
        border-radius: 12px;
        max-width: 500px;
        width: 100%;
        max-height: 90vh;
        overflow-y: auto;
        animation: popupSlide 0.4s ease-out;
      }

      @keyframes popupSlide {
        from { transform: translateX(-30px); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }

      .booking-popup-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 2rem 2rem 0;
        border-bottom: 1px solid var(--border-dim);
      }

      .booking-popup-header h3 {
        font-family: var(--display);
        font-size: 1.8rem;
        margin: 0;
      }

      .close-btn {
        background: none;
        border: none;
        font-size: 2rem;
        color: var(--text-muted);
        cursor: pointer;
        padding: 0.5rem;
        width: 40px;
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 50%;
        transition: all 0.2s;
      }

      .close-btn:hover {
        background: var(--black-light);
        color: var(--orange);
      }

      .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-bottom: 1rem; }
      .form-group { margin-bottom: 1rem; }
      .form-label { display: block; font-size: 0.68rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem; }
      .form-input { width: 100%; padding: 1rem 1.2rem; background: var(--black-light); border: 1px solid var(--border-dim); color: var(--white); font-size: 0.9rem; border-radius: 4px; }
      .form-input:focus { border-color: var(--orange); outline: none; }
      .btn-submit { width: 100%; padding: 1.2rem; background: var(--orange); border: none; color: var(--black); font-weight: 500; letter-spacing: 0.12em; text-transform: uppercase; cursor: pointer; border-radius: 4px; font-size: 0.85rem; transition: all 0.22s; margin-top: 0.5rem; }
      .btn-submit:hover { background: #ff8555; transform: translateY(-1px); }
    </style>
  `
})
export class BookingPopupComponent {
  readonly bookingService = inject(BookingPopupService);
}
