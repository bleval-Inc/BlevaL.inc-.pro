import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared';
import {
  HeroComponent,
  StatsComponent,
  ClassesComponent,
  MembershipsComponent,
  TrainersComponent,
  TimetableComponent,
  BookingComponent,
  QuoteComponent,
  TestimonialsComponent
} from '../shared/components/index';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RevealDirective,
    HeroComponent,
    StatsComponent,
    ClassesComponent,
    MembershipsComponent,
    TrainersComponent,
    TimetableComponent,
    BookingComponent,
    QuoteComponent,
    TestimonialsComponent
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomeComponent {}

