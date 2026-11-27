import { professionalStudies } from './professional-studies.data';

// Featured studies: strongest work with clear metrics and senior-level impact
export const professionalPreviews = professionalStudies.filter((study) => study.featured);

// Additional studies: remaining work for dedicated case studies page
export const additionalProfessionalPreviews = professionalStudies.filter(
  (study) => !study.featured,
);
