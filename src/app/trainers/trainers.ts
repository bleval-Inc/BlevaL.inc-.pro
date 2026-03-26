import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared/directives/reveal.directive';
import { TrainersComponent } from '../shared/components/trainers/trainers.component';

@Component({
  selector: 'app-trainers',
  standalone: true,
  imports: [CommonModule, RevealDirective, TrainersComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <app-trainers appReveal />
  `,
  styleUrl: './trainers.scss'
})
export class TrainersPageComponent {}

