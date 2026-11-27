import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { professionalPreviews } from '../../data/professional-previews.data';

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
        <div class="professional-work__view-all">
          <a class="text-link" routerLink="/case-studies"
            >View all case studies <span aria-hidden="true">↗</span></a
          >
        </div>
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
  styles: [
    `
      .professional-work__view-all {
        margin-top: var(--space-xl);
        text-align: center;
        padding: var(--space-lg) 0;
      }
    `,
  ],
})
export class WorkPreviewComponent {
  readonly studies = professionalPreviews;
}
