import type { DetailInformationBlock } from "../types/healthcare";

export const detailInformation: Record<
  string,
  DetailInformationBlock[]
> = {
  healthcare: [
    {
      titleKey: "portfolio.developmentPrograms.healthcare.title",
      subtitleKey: "portfolio.developmentPrograms.healthcare.subtitle",
      descriptionKey: "portfolio.developmentPrograms.healthcare.description",
      itemsKey: "portfolio.developmentPrograms.healthcare.activities",
      itemsHeading: "Program activities",
    },
    {
      titleKey: "portfolio.healthcareDevelopment.treatmentCentre.title",
      descriptionKey:
        "portfolio.healthcareDevelopment.treatmentCentre.description",
      itemsKey: "portfolio.healthcareDevelopment.treatmentCentre.areas",
      itemsHeading: "Potential areas of focus",
      noteKey: "portfolio.healthcareDevelopment.serviceCaveat",
    },
  ],

  education: [
    {
      titleKey: "portfolio.developmentPrograms.education.title",
      subtitleKey: "portfolio.developmentPrograms.education.subtitle",
      descriptionKey: "portfolio.developmentPrograms.education.description",
      itemsKey: "portfolio.developmentPrograms.education.activities",
      itemsHeading: "Program activities",
    },
    {
      titleKey: "portfolio.educationScholarships.title",
      itemsKey: "portfolio.educationScholarships.activities",
      itemsHeading: "Scholarship support",
      noteKey: "portfolio.educationScholarships.priority",
    },
  ],

  humanitarian: [
    {
      titleKey: "portfolio.developmentPrograms.humanitarian.title",
      subtitleKey: "portfolio.developmentPrograms.humanitarian.subtitle",
      descriptionKey:
        "portfolio.developmentPrograms.humanitarian.description",
      itemsKey: "portfolio.developmentPrograms.humanitarian.activities",
      itemsHeading: "Forms of support",
    },
  ],

  hr: [
    {
      titleKey: "portfolio.developmentPrograms.humanResources.title",
      subtitleKey: "portfolio.developmentPrograms.humanResources.subtitle",
      descriptionKey:
        "portfolio.developmentPrograms.humanResources.description",
      itemsKey: "portfolio.developmentPrograms.humanResources.activities",
      itemsHeading: "Program activities",
    },
  ],

  environment: [
    {
      titleKey: "portfolio.developmentPrograms.environment.title",
      subtitleKey: "portfolio.developmentPrograms.environment.subtitle",
      descriptionKey:
        "portfolio.developmentPrograms.environment.description",
      itemsKey: "portfolio.developmentPrograms.environment.activities",
      itemsHeading: "Program activities",
    },
    {
      titleKey: "portfolio.environmentalResponsibility.title",
      descriptionKey:
        "portfolio.environmentalResponsibility.description",
      principleKey:
        "portfolio.environmentalResponsibility.principle",
    },
  ],

  research: [
    {
      titleKey: "portfolio.developmentPrograms.research.title",
      subtitleKey: "portfolio.developmentPrograms.research.subtitle",
      descriptionKey:
        "portfolio.developmentPrograms.research.description",
      itemsKey: "portfolio.developmentPrograms.research.activities",
      itemsHeading: "Program activities",
    },
  ],

  culture: [
    {
      titleKey: "portfolio.developmentPrograms.islamicEducation.title",
      subtitleKey:
        "portfolio.developmentPrograms.islamicEducation.subtitle",
      descriptionKey:
        "portfolio.developmentPrograms.islamicEducation.description",
      itemsKey:
        "portfolio.developmentPrograms.islamicEducation.activities",
      itemsHeading: "Program activities",
    },
  ],

  treatment: [
    {
      titleKey: "portfolio.healthcareDevelopment.treatmentCentre.title",
      descriptionKey:
        "portfolio.healthcareDevelopment.treatmentCentre.description",
      itemsKey: "portfolio.healthcareDevelopment.treatmentCentre.areas",
      itemsHeading: "Potential areas of focus",
      noteKey: "portfolio.healthcareDevelopment.serviceCaveat",
    },
  ],

  hospital: [
    {
      titleKey: "portfolio.hospitalResearchInstitute.title",
      descriptionKey:
        "portfolio.hospitalResearchInstitute.description",
    },
  ],

  "hr-institute": [
    {
      titleKey: "portfolio.humanResourceInstitute.title",
      descriptionKey:
        "portfolio.humanResourceInstitute.description",
      itemsKey: "portfolio.humanResourceInstitute.priorityGroups",
      itemsHeading: "Priority groups",
      noteKey: "portfolio.humanResourceInstitute.objective",
    },
  ],

  enterprise: [
    {
      titleKey: "portfolio.entrepreneurshipAgricultureExport.title",
      descriptionKey:
        "portfolio.entrepreneurshipAgricultureExport.description",
      itemsKey:
        "portfolio.entrepreneurshipAgricultureExport.initiatives",
      itemsHeading: "Proposed areas of work",
    },
  ],

  "medical-city": [
    {
      titleKey: "portfolio.medicalCity.title",
      descriptionKey: "portfolio.medicalCity.description",
      itemsKey: "portfolio.medicalCity.proposals",
      itemsHeading: "Proposed components",
      noteKey: "portfolio.medicalCity.projectNote",
    },
  ],

  resort: [
    {
      titleKey: "portfolio.resortAgroIndustry.title",
      descriptionKey: "portfolio.resortAgroIndustry.description",
    },
  ],
};