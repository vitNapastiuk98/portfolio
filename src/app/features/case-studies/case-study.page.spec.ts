import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { professionalStudies } from '../../data/professional-studies.data';
import { CaseStudyPage } from './case-study.page';

describe('professional case-study pages', () => {
  it.each(professionalStudies)(
    'renders $slug with its contribution, tradeoffs and canonical metadata',
    async (study) => {
      await TestBed.configureTestingModule({
        imports: [CaseStudyPage],
        providers: [
          provideRouter([]),
          {
            provide: ActivatedRoute,
            useValue: { paramMap: of(convertToParamMap({ slug: study.slug })) },
          },
        ],
      }).compileComponents();
      const fixture = TestBed.createComponent(CaseStudyPage);
      fixture.detectChanges();
      const root = fixture.nativeElement as HTMLElement;
      expect(root.querySelector('h1')?.textContent).toBe(study.title);
      expect(root.querySelectorAll('.study-section').length).toBeGreaterThanOrEqual(5);
      expect(root.textContent).not.toMatch(
        /INPS|Sirio|HeyVista|Brochesia|Minsait|Indra|CSI Works|Clover|Patronati/i,
      );
      if (study.image) {
        expect(root.querySelector('.professional-study__image img')?.getAttribute('src')).toBe(
          study.image.src,
        );
        expect(root.querySelector('.professional-study__image figcaption')?.textContent).toBe(
          study.image.caption,
        );
      }
      expect(root.querySelectorAll('.study-code')).toHaveLength(0);
      expect(root.querySelector('.study-scope-note')).toBeNull();
      expect(
        TestBed.inject(DOCUMENT).querySelector('link[rel="canonical"]')?.getAttribute('href'),
      ).toContain('/case-studies/' + study.slug);
      expect(TestBed.inject(DOCUMENT).getElementById('professional-study-schema')).toBeTruthy();
    },
  );
});
