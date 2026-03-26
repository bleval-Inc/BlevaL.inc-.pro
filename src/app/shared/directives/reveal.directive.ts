
import { Directive, ElementRef, AfterViewInit, OnDestroy, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

@Directive({
  selector: '[appReveal]',
  standalone: true
})
export class RevealDirective implements AfterViewInit, OnDestroy {
  private io: IntersectionObserver | null = null;
  private reveals: NodeListOf<Element> | null = null;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
  this.reveals = this.el.nativeElement.querySelectorAll('.reveal') as NodeListOf<Element>;
  this.io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target!.classList.add('visible');
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    this.reveals.forEach(r => this.io?.observe(r as Element));
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}

