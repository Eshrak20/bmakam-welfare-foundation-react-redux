export interface EnglishDetail {
  title: string;
  overview: string;
}

export const englishDetails: Record<
  string,
  EnglishDetail
> = {
  healthcare: {
    title: "Healthcare & Wellness",
    overview:
      "Expanding access to preventive, community-based and professionally guided healthcare, wellness education and health research.",
  },
  education: {
    title: "Education for All",
    overview:
      "Creating inclusive learning opportunities through scholarships, materials, mentoring, libraries, research and career guidance.",
  },
  humanitarian: {
    title: "Humanitarian & Charitable Support",
    overview:
      "Supporting people and families facing hardship through relief, food, essential supplies and community-led poverty reduction.",
  },
  hr: {
    title: "Human Resource Development",
    overview:
      "Building skills, employability, entrepreneurship and economic self-reliance through vocational and professional development.",
  },
  environment: {
    title: "Environment & Renewable Energy",
    overview:
      "Advancing conservation, climate awareness, renewable energy, low-carbon development and sustainable lifestyles.",
  },
  research: {
    title: "Research, Science & Technology",
    overview:
      "Supporting research institutions, scientific learning, innovation, laboratories, scholarships and knowledge exchange.",
  },
  culture: {
    title: "Islamic Education & Cultural Heritage",
    overview:
      "Preserving religious learning, historical documents, literature and cultural heritage through education and research.",
  },
  treatment: {
    title: "B-MAKAM Natural Specialized Treatment Centre",
    overview:
      "A proposed specialized healthcare initiative covering integrative care, prevention, nutrition, lifestyle management and supportive services.",
  },
  hospital: {
    title: "B-MAKAM Natural Specialized Hospital & Research Institute",
    overview:
      "A proposed healthcare and research institution focused on cancer, cardiovascular health, kidney health, prevention, nutrition and public-health research.",
  },
  "hr-institute": {
    title: "Human Resource Development & Management Institute",
    overview:
      "A proposed institute for vocational training, employability, entrepreneurship, social inclusion and sustainable employment.",
  },
  enterprise: {
    title: "Entrepreneurship, Agriculture & Export Development",
    overview:
      "Supporting startups, agriculture, rural products, processing, export infrastructure and market access.",
  },
  "medical-city": {
    title: "B-MAKAM Medical City",
    overview:
      "A proposed integrated healthcare development concept combining specialized care, research, health education, prevention and rehabilitation.",
  },
  resort: {
    title: "B-MAKAM Resort & Agro Industry",
    overview:
      "A proposed resort and agro-industry initiative combining wellness tourism, sustainable agriculture, natural food, research and rural employment.",
  },
};