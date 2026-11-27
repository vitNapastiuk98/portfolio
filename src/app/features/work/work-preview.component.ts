import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  additionalProfessionalPreviews,
  professionalPreviews,
} from '../../data/professional-previews.data';

@Component({
  selector: 'app-work-preview',
  imports: [RouterLink],
  template: `
    <section class="professional-work" aria-labelledby="work-preview-title">
      <div class="section-shell">
        <header class="showcase-heading">
          <div>
            <p class="showcase-kicker">03 / Professional experience</p>
            <h2 id="work-preview-title">Selected work</h2>
          </div>
          <div class="professional-work__intro">
            <p>
              Platforms for public services, business websites and field teams. Each project starts
              with the people using it and the work they need to complete.
            </p>
            <p>
              Explore what each product does, the problems behind it, the solution and the reasoning
              that shaped it.
            </p>
          </div>
        </header>
        <div class="professional-work__grid">
          @for (study of studies; track study.slug; let first = $first) {
            <a
              class="professional-card"
              [class.professional-card--featured]="first"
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
                  >Read the case study <span aria-hidden="true">↗</span></span
                >
              </div>
            </a>
          }
        </div>
        <section class="professional-work__additional" aria-labelledby="additional-work-title">
          <h3 id="additional-work-title">More engineering work</h3>
          <div class="professional-work__list">
            @for (study of additionalStudies; track study.slug) {
              <a [routerLink]="['/case-studies', study.slug]">
                <span class="professional-work__list-category">{{ study.category }}</span>
                <strong>{{ study.title }}</strong>
                <span class="professional-work__list-summary">{{ study.summary }}</span>
                <span class="professional-work__list-arrow" aria-hidden="true">↗</span>
              </a>
            }
          </div>
        </section>
        <aside class="professional-work__independent">
          <div>
            <h3>Independent projects</h3>
            <p>
              Products, experiments and open-source work built outside these professional
              engagements.
            </p>
          </div>
          <a class="text-link" routerLink="/projects"
            >Explore independent projects <span aria-hidden="true">↗</span></a
          >
        </aside>
      </div>
    </section>
  `,
})
export class WorkPreviewComponent {
  readonly studies = professionalPreviews;
  readonly additionalStudies = additionalProfessionalPreviews;
}
