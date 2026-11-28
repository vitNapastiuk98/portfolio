import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SeoService } from '../../core/seo.service';
import { professionalStudies } from '../../data/professional-studies.data';

@Component({
  selector: 'app-case-studies-page',
  imports: [RouterLink],
  template: `
    <section class="professional-work section-shell" aria-labelledby="case-studies-title">
      <header class="showcase-heading">
        <div>
          <a class="article-back" routerLink="/" fragment="work">← Portfolio</a>
          <p class="showcase-kicker">All case studies</p>
          <h1 id="case-studies-title">Engineering Work</h1>
        </div>
        <p>
          Complete portfolio of case studies spanning public services, AI products, and enterprise
          platforms. Each study documents the problem, solution, and technical reasoning.
        </p>
      </header>

      <div class="professional-work__grid">
        @for (study of studies; track study.slug; let first = $first) {
          <a
            class="professional-card"
            [class.professional-card--featured]="study.featured"
            [routerLink]="['/case-studies', study.slug]"
          >
            <div class="professional-card__copy">
              <p class="professional-card__meta">{{ study.category }}</p>
              <h3>{{ study.title }}</h3>
              <p>{{ study.summary }}</p>
              <ul class="study-metadata" aria-label="Technologies">
                @for (tech of study.technologies; track tech) {
                  <li>{{ tech }}</li>
                }
              </ul>
              <span class="professional-card__link"
                >Read case study <span aria-hidden="true">↗</span></span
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
})
export class CaseStudiesPage {
  private readonly seo = inject(SeoService);
  readonly studies = professionalStudies;

  constructor() {
    this.seo.update({
      title: 'Case Studies - Vitalii Napastiuk',
      description:
        'Complete portfolio of engineering case studies spanning public services, AI products, and enterprise platforms.',
      path: '/case-studies',
    });
  }
}
