import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared/directives/reveal.directive';
import { MembershipsComponent } from '../shared/components/memberships/memberships.component';

@Component({
  selector: 'app-memberships',
  standalone: true,
  imports: [CommonModule, RevealDirective, MembershipsComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <app-memberships appReveal />
  `,
  styleUrl: './memberships.scss'
})
export class MembershipsPageComponent {}

