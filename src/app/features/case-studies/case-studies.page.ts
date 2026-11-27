import { Component, inject, type OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { RevealDirective } from '../../animations/reveal.directive';
import { professionalStudies } from '../../data/professional-studies.data';

@Component({
  selector: 'app-case-studies-page',
  imports: [RouterLink, RevealDirective],
  template: `
    <section class="case-studies-page section-shell" aria-labelledby="case-studies-title">
      <header class="showcase-heading" appReveal>
        <div>
          <p class="showcase-kicker">Professional work</p>
          <h1 id="case-studies-title">All Case Studies</h1>
        </div>
        <p>
          Complete portfolio of professional engineering work across public services, AI products,
          and enterprise platforms.
        </p>
      </header>

      <div class="case-studies-grid">
        @for (study of studies; track study.slug; let index = $index) {
          <a
            class="case-study-card"
            [class.case-study-card--featured]="study.featured"
            [routerLink]="['/case-studies', study.slug]"
            appReveal
          >
            @if (study.featured) {
              <p class="case-study-card__badge">Featured</p>
            }
            <div class="case-study-card__content">
              <p class="case-study-card__meta">
                <span>{{ study.category }}</span>
                <span>{{ (index + 1).toString().padStart(2, '0') }}</span>
              </p>
              <h2>{{ study.title }}</h2>
              <p class="case-study-card__summary">{{ study.summary }}</p>
              <ul class="case-study-card__tech" aria-label="Technologies">
                @for (tech of study.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>
              <span class="case-study-card__link"
                >Read case study <span aria-hidden="true">↗</span></span
              >
            </div>
          </a>
        }
      </div>

      <footer class="case-studies-footer" appReveal>
        <p>
          <a routerLink="/" class="text-link">
            <span aria-hidden="true">←</span> Back to homepage
          </a>
        </p>
      </footer>
    </section>
  `,
  styles: [
    `
      .case-studies-page {
        padding: var(--space-3xl) 0;
      }

      .case-studies-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: var(--space-xl);
        margin-top: var(--space-2xl);
      }

      @media (min-width: 768px) {
        .case-studies-grid {
          grid-template-columns: repeat(2, 1fr);
        }
      }

      .case-study-card {
        position: relative;
        display: flex;
        flex-direction: column;
        background: var(--color-surface);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        text-decoration: none;
        color: inherit;
        transition: all var(--transition-base);
      }

      .case-study-card:hover {
        border-color: var(--color-border-hover);
        transform: translateY(-2px);
        box-shadow: var(--shadow-lg);
      }

      .case-study-card--featured {
        border-color: var(--color-accent);
        border-width: 2px;
      }

      .case-study-card__badge {
        position: absolute;
        top: var(--space-md);
        right: var(--space-md);
        background: var(--color-accent);
        color: var(--color-accent-foreground);
        padding: var(--space-xs) var(--space-sm);
        border-radius: var(--radius-sm);
        font-size: var(--text-xs);
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .case-study-card__content {
        display: flex;
        flex-direction: column;
        gap: var(--space-md);
      }

      .case-study-card__meta {
        display: flex;
        justify-content: space-between;
        align-items: center;
        font-size: var(--text-sm);
        color: var(--color-text-muted);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .case-study-card h2 {
        font-size: var(--text-xl);
        font-weight: 600;
        line-height: 1.3;
        margin: 0;
      }

      .case-study-card__summary {
        font-size: var(--text-base);
        line-height: 1.6;
        color: var(--color-text-secondary);
        margin: 0;
      }

      .case-study-card__tech {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-xs);
        list-style: none;
        padding: 0;
        margin: var(--space-md) 0 0 0;
      }

      .case-study-card__tech li {
        background: var(--color-surface-muted);
        padding: var(--space-xs) var(--space-sm);
        border-radius: var(--radius-sm);
        font-size: var(--text-xs);
        font-weight: 500;
      }

      .case-study-card__link {
        margin-top: var(--space-md);
        color: var(--color-accent);
        font-weight: 500;
        font-size: var(--text-sm);
      }

      .case-studies-footer {
        margin-top: var(--space-3xl);
        text-align: center;
      }
    `,
  ],
})
export class CaseStudiesPage implements OnInit {
  private readonly seo = inject(SeoService);

  readonly studies = [...professionalStudies].sort((a, b) => {
    // Featured studies first, then by original order
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return 0;
  });

  ngOnInit(): void {
    this.seo.update({
      title: 'Case Studies — Vitalii Napastiuk',
      description:
        'Complete portfolio of professional engineering work across public services, AI products, and enterprise platforms.',
      path: '/case-studies',
    });
  }
}
