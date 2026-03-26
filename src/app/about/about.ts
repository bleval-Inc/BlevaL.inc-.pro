import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealDirective } from '../shared/directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RevealDirective],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: `
    <section appReveal style="padding: 8rem 5vw; background: var(--black);">
      <div style="max-width: 800px; margin: 0 auto;">
        <div style="display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.8rem;">
          <div style="width: 28px; height: 2px; background: var(--orange);"></div>
          <span style="font-size: 0.68rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange);">About PeakFit</span>
        </div>
        <h2 style="font-family: var(--display); font-size: clamp(2.8rem, 5vw, 5rem); line-height: 1; margin-bottom: 1rem;">
          Cape Town's Premier Performance Gym
        </h2>
        <p style="font-size: 0.95rem; color: var(--text-body); line-height: 1.8;">
          PeakFit is more than a gym—it's a high-performance training facility where serious athletes and driven individuals come to transform their bodies and achieve real results. 
          With expert coaching, premium equipment, and a community that demands excellence, your limits are here to be broken.
        </p>
        <div style="margin-top: 3rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
          <div style="background: var(--black-card); padding: 2rem; border: 1px solid var(--border-dim);">
            <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">🏋️</span>
            <h3 style="font-family: var(--display); font-size: 1.5rem; margin-bottom: 0.5rem;">Expert Coaching</h3>
            <p style="color: var(--text-muted); line-height: 1.7;">Our trainers are former athletes and certified specialists who live what they teach.</p>
          </div>
          <div style="background: var(--black-card); padding: 2rem; border: 1px solid var(--border-dim);">
            <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">⚙️</span>
            <h3 style="font-family: var(--display); font-size: 1.5rem; margin-bottom: 0.5rem;">Premium Equipment</h3>
            <p style="color: var(--text-muted); line-height: 1.7;">Commercial-grade machines, free weights, and functional training tools you won't find elsewhere.</p>
          </div>
          <div style="background: var(--black-card); padding: 2rem; border: 1px solid var(--border-dim);">
            <span style="font-size: 2rem; display: block; margin-bottom: 1rem;">👥</span>
            <h3 style="font-family: var(--display); font-size: 1.5rem; margin-bottom: 0.5rem;">Results Community</h3>
            <p style="color: var(--text-muted); line-height: 1.7;">Surround yourself with people as serious about their fitness as you are.</p>
          </div>
        </div>
      </div>
    </section>
  `,
  styles: [`
    section { padding: 8rem 5vw; background: var(--black); }
    .eyebrow { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 0.8rem; }
    .eyebrow-line { width: 28px; height: 2px; background: var(--orange); flex-shrink: 0; }
    .eyebrow span { font-size: 0.68rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--orange); }
    .section-title { font-family: var(--display); font-size: clamp(2.8rem, 5vw, 5rem); letter-spacing: 0.03em; color: var(--white); line-height: 1; margin-bottom: 1rem; }
    .section-sub { font-size: 0.95rem; color: var(--text-body); line-height: 1.8; }
    .feature-grid { margin-top: 3rem; display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem; }
    .feature-card { background: var(--black-card); padding: 2rem; border: 1px solid var(--border-dim); border-radius: 8px; }
    .feature-icon { font-size: 2rem; display: block; margin-bottom: 1rem; }
    .feature-title { font-family: var(--display); font-size: 1.5rem; margin-bottom: 0.5rem; color: var(--white); }
    .feature-desc { color: var(--text-muted); line-height: 1.7; }
  `]
})
export class AboutComponent {}
