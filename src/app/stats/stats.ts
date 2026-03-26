import { Component, AfterViewInit, OnDestroy } from '@angular/core';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.scss'
})
export class StatsComponent implements AfterViewInit, OnDestroy {
  private io: IntersectionObserver | null = null;

  ngAfterViewInit() {
    const reveals = document.querySelectorAll('.reveal');
    this.io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) e.target.classList.add('visible');
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    reveals.forEach(r => this.io?.observe(r));
  }

  ngOnDestroy() {
    this.io?.disconnect();
  }
}
