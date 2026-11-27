import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { professionalStudies } from '../../data/professional-studies.data';

@Component({
  selector: 'app-case-studies-page',
  imports: [RouterLink],
  template: `
    <section class="case-studies-page section-shell" aria-labelledby="case-studies-title">
      <header class="page-header">
        <p class="showcase-kicker">All case studies</p>
        <h1 id="case-studies-title">Engineering Work</h1>
        <p class="page-description">
          Complete portfolio of case studies spanning public services, AI products, and enterprise
          platforms. Each study documents the problem, solution, and technical reasoning.
        </p>
      </header>

      <div class="case-studies-grid">
        @for (study of featuredStudies; track study.slug) {
          <a
            class="case-study-card case-study-card--featured"
            [routerLink]="['/case-studies', study.slug]"
          >
            <div class="case-study-card__badge">Featured</div>
            <div class="case-study-card__content">
              <p class="case-study-card__meta">{{ study.category }}</p>
              <h2 class="case-study-card__title">{{ study.title }}</h2>
              <p class="case-study-card__summary">{{ study.summary }}</p>
              <ul class="case-study-card__tech" aria-label="Technologies">
                @for (tech of study.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>
              <span class="case-study-card__link"
                >Read case study <span aria-hidden="true">→</span></span
              >
            </div>
          </a>
        }

        @for (study of otherStudies; track study.slug) {
          <a class="case-study-card" [routerLink]="['/case-studies', study.slug]">
            <div class="case-study-card__content">
              <p class="case-study-card__meta">{{ study.category }}</p>
              <h2 class="case-study-card__title">{{ study.title }}</h2>
              <p class="case-study-card__summary">{{ study.summary }}</p>
              <ul class="case-study-card__tech" aria-label="Technologies">
                @for (tech of study.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>
              <span class="case-study-card__link"
                >Read case study <span aria-hidden="true">→</span></span
              >
            </div>
          </a>
        }
      </div>

      <div class="page-footer">
        <a class="text-link" routerLink="/"> <span aria-hidden="true">←</span> Back to homepage </a>
      </div>
    </section>
  `,
  styles: [
    `
      .case-studies-page {
        padding: var(--space-3xl) 0;
      }

      .page-header {
        margin-bottom: var(--space-3xl);
        max-width: 700px;
      }

      .page-header h1 {
        font-size: var(--text-4xl);
        margin: var(--space-sm) 0 var(--space-md);
      }

      .page-description {
        font-size: var(--text-lg);
        color: var(--color-text-secondary);
        line-height: 1.6;
      }

      .case-studies-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
        gap: var(--space-xl);
        margin-bottom: var(--space-3xl);
      }

      @media (max-width: 768px) {
        .case-studies-grid {
          grid-template-columns: 1fr;
        }
      }

      .case-study-card {
        display: flex;
        flex-direction: column;
        background: var(--color-bg-secondary);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        padding: var(--space-xl);
        text-decoration: none;
        color: inherit;
        transition: all 0.2s ease;
        position: relative;
      }

      .case-study-card:hover {
        border-color: var(--color-accent);
        transform: translateY(-2px);
        box-shadow: var(--shadow-md);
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
        color: var(--color-accent-text);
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
        font-size: var(--text-sm);
        color: var(--color-text-tertiary);
        text-transform: uppercase;
        letter-spacing: 0.05em;
      }

      .case-study-card__title {
        font-size: var(--text-2xl);
        margin: 0;
        line-height: 1.3;
      }

      .case-study-card__summary {
        color: var(--color-text-secondary);
        line-height: 1.6;
      }

      .case-study-card__tech {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-sm);
        list-style: none;
        padding: 0;
        margin: 0;
      }

      .case-study-card__tech li {
        font-size: var(--text-sm);
        color: var(--color-text-tertiary);
        padding: var(--space-xs) var(--space-sm);
        background: var(--color-bg-tertiary);
        border-radius: var(--radius-sm);
      }

      .case-study-card__link {
        font-weight: 600;
        color: var(--color-accent);
        margin-top: var(--space-sm);
      }

      .page-footer {
        text-align: center;
        padding-top: var(--space-xl);
        border-top: 1px solid var(--color-border);
      }
    `,
  ],
})
export class CaseStudiesPage {
  readonly featuredStudies = professionalStudies.filter((s) => s.featured);
  readonly otherStudies = professionalStudies.filter((s) => !s.featured);

  constructor(private seo: SeoService) {
    this.seo.update({
      title: 'Case Studies - Vitalii Napastiuk',
      description:
        'Complete portfolio of engineering case studies spanning public services, AI products, and enterprise platforms.',
      path: '/case-studies',
    });
  }
}
