import { professionalStudies } from './professional-studies.data';
import { additionalProfessionalPreviews, professionalPreviews } from './professional-previews.data';

describe('professional study registry', () => {
  it('contains ten anonymous, source-grounded project studies', () => {
    expect(professionalStudies).toHaveLength(10);
    expect(new Set(professionalStudies.map((study) => study.slug)).size).toBe(10);
    expect(JSON.stringify(professionalStudies)).not.toMatch(
      /INPS|Sirio|HeyVista|Brochesia|Minsait|Indra|CSI Works|Clover|Patronati|Welfare in Cloud/i,
    );
    for (const study of professionalStudies) {
      expect(study.references.length).toBeGreaterThanOrEqual(3);
      expect(
        study.references.every((reference) => new URL(reference.url).protocol === 'https:'),
      ).toBe(true);
      expect(study.sections.map((section) => section.id)).toEqual(
        expect.arrayContaining(['product', 'solution']),
      );
      expect(study.summary).not.toMatch(/^I |what I|my contribution/i);
      expect(study.sections.some((section) => section.label === 'My contribution')).toBe(false);
      expect(study.sections.every((section) => section.paragraphs.length >= 2)).toBe(true);
      expect(new Set(study.sections.map((section) => section.id)).size).toBe(study.sections.length);
      for (const related of study.related) {
        expect(
          professionalStudies.some((other) => related.path === '/case-studies/' + other.slug),
        ).toBe(true);
      }
    }
  });

  it('uses the matching detail records for all six featured and four additional previews', () => {
    expect(professionalPreviews).toHaveLength(6);
    expect(additionalProfessionalPreviews).toHaveLength(4);
    const previews = [...professionalPreviews, ...additionalProfessionalPreviews];
    expect(new Set(previews.map((study) => study.slug)).size).toBe(10);
    for (const preview of previews) expect(professionalStudies).toContain(preview);
    expect(
      professionalPreviews.every((study) => study.image?.src.startsWith('/images/work/products/')),
    ).toBe(true);
  });

  it('keeps contribution-statement work within the authenticated portal', () => {
    const portal = professionalStudies.find(
      (study) => study.slug === 'angular-enterprise-architecture',
    );
    expect(portal?.sections.some((section) => section.id === 'contribution-statement')).toBe(true);
    expect(professionalStudies.some((study) => /contribution-statement/.test(study.slug))).toBe(
      false,
    );
  });
});
