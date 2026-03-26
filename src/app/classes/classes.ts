import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared/directives/reveal.directive';
import { ClassesComponent } from '../shared/components/classes/classes.component';

@Component({
  selector: 'app-classes',
  standalone: true,
  imports: [CommonModule, RevealDirective, ClassesComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <app-classes appReveal />
  `,
  styleUrl: './classes.scss'
})
export class ClassesPageComponent {}

