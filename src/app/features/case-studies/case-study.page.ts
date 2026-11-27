import { Component, computed, DestroyRef, effect, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { SeoService } from '../../core/seo.service';
import { professionalStudies } from '../../data/professional-studies.data';
import { profile } from '../../data/profile.data';
import { generatedSiteConfig } from '../../../generated/site-config.generated';
import { StudyBodyComponent } from '../../shared/study-body.component';

@Component({
  selector: 'app-case-study-page',
  imports: [RouterLink, StudyBodyComponent],
  template: `
    @if (study(); as item) {
      <article class="project-study engineering-study professional-study">
        <header class="project-study__header">
          <a class="article-back" routerLink="/" fragment="work">← Selected Engineering Work</a>
          <p class="eyebrow">{{ item.category }}</p>
          <h1>{{ item.title }}</h1>
          <p class="project-study__summary">{{ item.summary }}</p>
          <ul class="study-metadata" aria-label="Technologies">
            @for (technology of item.technologies; track technology) {
              <li>{{ technology }}</li>
            }
          </ul>
        </header>
        <aside class="study-brief professional-study__context" aria-label="Product at a glance">
          <p class="eyebrow">At a glance</p>
          <ul>
            @for (context of item.contexts; track context) {
              <li>{{ context }}</li>
            }
          </ul>
        </aside>
        @if (item.image; as photo) {
          <figure class="professional-study__image">
            <img
              [src]="photo.src"
              [alt]="photo.alt"
              [width]="photo.width"
              [height]="photo.height"
              decoding="async"
            />
            <figcaption>{{ photo.caption }}</figcaption>
          </figure>
        }
        <app-study-body [study]="item" [path]="'/case-studies/' + item.slug" />

        <nav class="study-related" aria-label="Related engineering material">
          <p class="eyebrow">Continue exploring</p>
          @for (related of item.related; track related.path) {
            <a [routerLink]="related.path"
              ><strong>{{ related.label }}</strong
              ><i aria-hidden="true">↗</i></a
            >
          }
          <a routerLink="/projects"
            ><strong>Independent projects</strong><i aria-hidden="true">↗</i></a
          >
        </nav>
      </article>
    } @else {
      <section class="not-found">
        <h1>Case study not found</h1>
        <a routerLink="/" fragment="work">Selected Engineering Work</a>
      </section>
    }
  `,
})
export class CaseStudyPage {
  private readonly route = inject(ActivatedRoute);
  private readonly seo = inject(SeoService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly slug = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('slug') ?? '')),
    { initialValue: '' },
  );
  readonly study = computed(
    () => professionalStudies.find((study) => study.slug === this.slug()) ?? null,
  );
  constructor() {
    effect(() => {
      const study = this.study();
      this.seo.update({
        title: `${study?.title ?? 'Case study not found'} — ${profile.name}`,
        description: study?.summary ?? 'The requested case study is unavailable.',
        path: `/case-studies/${this.slug()}`,
        type: study ? 'article' : 'website',
        noIndex: !study,
      });
      if (study)
        this.seo.setJsonLd('professional-study-schema', {
          '@context': 'https://schema.org',
          '@type': 'TechArticle',
          headline: study.title,
          description: study.summary,
          author: { '@type': 'Person', name: profile.name, url: generatedSiteConfig.productionUrl },
          mainEntityOfPage: `${generatedSiteConfig.productionUrl}/case-studies/${study.slug}`,
        });
      else this.seo.removeJsonLd('professional-study-schema');
    });
    this.destroyRef.onDestroy(() => this.seo.removeJsonLd('professional-study-schema'));
  }
}
