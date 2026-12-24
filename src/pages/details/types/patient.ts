export type PatientRecord = {
  id: string;
  name: string;
  nameBn: string;
  age: number;
  gender: string;
  genderBn: string;
  condition: string;
  conditionBn: string;
  status: string;
  statusBn: string;
  lastVisit: string;
  carePlan: string;
  carePlanBn: string;
  progress: string;
  progressBn: string;
  folder: string;
  reportPhotos: string[];
};

export type PatientSource = Omit<
  PatientRecord,
  "id" | "reportPhotos"
> & {
  photos: string[];
};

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