export type HealthcareServicesData = {
  eyebrow: string;
  title: string;
  englishTitle: string;
  intro: string;
  areasTitle: string;
  items: string[];
};

export interface DetailInformationBlock {
  titleKey: string;
  subtitleKey?: string;
  descriptionKey?: string;
  principleKey?: string;
  itemsKey?: string;
  itemsHeading?: string;
  noteKey?: string;
}