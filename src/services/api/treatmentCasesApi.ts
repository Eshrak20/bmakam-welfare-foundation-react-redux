import { apiRequest } from "./apiClient";

export interface TreatmentCaseDoctor {
  doctor_id: string;
  name: string;
  qualifications: string | null;
  specialty: string | null;
  designation: string | null;
  professional_biography: string | null;
  official_phone: string | null;
  official_email: string | null;
  chamber_address: string | null;
  workplace: string | null;
  profile_image: string | null;
  role: string | null;
}

export interface TreatmentCaseImage {
  id: number | string;
  url: string;
  caption: string | null;
  description: string | null;
  type: string | null;
  sort_order: number | null;
}

export interface TreatmentCaseDocument {
  id: number | string;
  title: string;
  description: string | null;
  type: string | null;
  download_url: string;
}

export interface TreatmentDiseaseType {
  id: number | string;
  name: string;
  name_bn: string | null;
  name_ar: string | null;
}

export interface TreatmentCaseRecord {
  case_id: string;
  title: string;
  slug: string;
  short_description: string | null;
  description: string | null;
  refer_id: string | number | null;
  diagnosis: string | null;
  treatment_details: string | null;
  procedures_performed: string | null;
  treatment_outcome: string | null;
  treatment_start_date: string | null;
  treatment_end_date: string | null;
  patient: {
    display_name: string;
    age: number | null;
    gender: string | null;
    disease_types: TreatmentDiseaseType[];
  };
  doctors: TreatmentCaseDoctor[];
  images: TreatmentCaseImage[];
  documents: TreatmentCaseDocument[];
  pdf: {
    available: boolean;
    download_url: string | null;
  };
  published_at: string | null;
  is_featured: boolean;
  seo: {
    title: string | null;
    description: string | null;
  };
}

export interface TreatmentCasePage {
  data: TreatmentCaseRecord[];
  currentPage: number;
  lastPage: number;
  total: number | null;
}

export type TreatmentCaseSort = "sort_order" | "latest" | "oldest";

export interface TreatmentCaseFilters {
  page: number;
  search?: string;
  featured?: boolean;
  disease_type_id?: string | number;
  sort?: TreatmentCaseSort;
  direction?: "asc" | "desc";
}

const TREATMENT_CASE_PAGE_SIZE = 12;

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function nullableString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function requiredString(value: unknown, field: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new Error(`The treatment case service returned an invalid ${field}.`);
  }
  return value;
}

function parseTreatmentDiseaseType(value: unknown): TreatmentDiseaseType {
  if (
    !isRecord(value)
    || (typeof value.id !== "number" && typeof value.id !== "string")
    || typeof value.name !== "string"
  ) {
    throw new Error("The treatment case service returned an invalid disease type.");
  }
  return {
    id: value.id,
    name: requiredString(value.name, "disease type"),
    name_bn: nullableString(value.name_bn),
    name_ar: nullableString(value.name_ar),
  };
}

function parseDoctor(value: unknown): TreatmentCaseDoctor {
  if (!isRecord(value)) throw new Error("The treatment case service returned an invalid doctor.");
  return {
    doctor_id: requiredString(value.doctor_id, "doctor"),
    name: requiredString(value.name, "doctor"),
    qualifications: nullableString(value.qualifications),
    specialty: nullableString(value.specialty),
    designation: nullableString(value.designation),
    professional_biography: nullableString(value.professional_biography),
    official_phone: nullableString(value.official_phone),
    official_email: nullableString(value.official_email),
    chamber_address: nullableString(value.chamber_address),
    workplace: nullableString(value.workplace),
    profile_image: nullableString(value.profile_image),
    role: nullableString(value.role),
  };
}

function parseImage(value: unknown): TreatmentCaseImage {
  if (!isRecord(value) || (typeof value.id !== "number" && typeof value.id !== "string")) {
    throw new Error("The treatment case service returned an invalid image.");
  }
  return {
    id: value.id,
    url: requiredString(value.url, "image URL"),
    caption: nullableString(value.caption),
    description: nullableString(value.description),
    type: nullableString(value.type),
    sort_order: typeof value.sort_order === "number" ? value.sort_order : null,
  };
}

function parseDocument(value: unknown): TreatmentCaseDocument {
  if (!isRecord(value) || (typeof value.id !== "number" && typeof value.id !== "string")) {
    throw new Error("The treatment case service returned an invalid document.");
  }
  return {
    id: value.id,
    title: requiredString(value.title, "document"),
    description: nullableString(value.description),
    type: nullableString(value.type),
    download_url: requiredString(value.download_url, "document URL"),
  };
}

export function parseTreatmentCase(value: unknown): TreatmentCaseRecord {
  if (!isRecord(value) || !isRecord(value.patient)) {
    throw new Error("The treatment case service returned an invalid case.");
  }

  const patientAge = value.patient.age;
  if (patientAge !== null && patientAge !== undefined && typeof patientAge !== "number") {
    throw new Error("The treatment case service returned invalid anonymous patient information.");
  }
  const patientDiseaseTypes = value.patient.disease_types ?? [];
  const doctors = value.doctors ?? [];
  const images = value.images ?? [];
  const documents = value.documents ?? [];
  const pdf = value.pdf;

  if (!Array.isArray(patientDiseaseTypes) || !Array.isArray(doctors) || !Array.isArray(images) || !Array.isArray(documents)) {
    throw new Error("The treatment case service returned invalid related case information.");
  }
  if (pdf !== undefined && (!isRecord(pdf) || typeof pdf.available !== "boolean")) {
    throw new Error("The treatment case service returned an invalid PDF status.");
  }

  return {
    case_id: requiredString(value.case_id, "case ID"),
    title: requiredString(value.title, "title"),
    slug: requiredString(value.slug, "slug"),
    short_description: nullableString(value.short_description),
    description: nullableString(value.description),
    refer_id: typeof value.refer_id === "string" || typeof value.refer_id === "number"
      ? value.refer_id
      : null,
    diagnosis: nullableString(value.diagnosis),
    treatment_details: nullableString(value.treatment_details),
    procedures_performed: nullableString(value.procedures_performed),
    treatment_outcome: nullableString(value.treatment_outcome),
    treatment_start_date: nullableString(value.treatment_start_date),
    treatment_end_date: nullableString(value.treatment_end_date),
    patient: {
      display_name: "Anonymous Patient",
      age: typeof patientAge === "number" ? patientAge : null,
      gender: nullableString(value.patient.gender),
      disease_types: patientDiseaseTypes.map(parseTreatmentDiseaseType),
    },
    doctors: doctors.map(parseDoctor),
    images: images.map(parseImage),
    documents: documents.map(parseDocument),
    pdf: {
      available: isRecord(pdf) && pdf.available === true,
      download_url: isRecord(pdf) ? nullableString(pdf.download_url) : null,
    },
    published_at: nullableString(value.published_at),
    is_featured: value.is_featured === true,
    seo: {
      title: isRecord(value.seo) ? nullableString(value.seo.title) : null,
      description: isRecord(value.seo) ? nullableString(value.seo.description) : null,
    },
  };
}

function unwrapData(value: unknown): { data: unknown; meta: UnknownRecord | null } {
  if (!isRecord(value)) return { data: value, meta: null };
  if (value.success === false) {
    throw new Error(typeof value.message === "string" ? value.message : "The treatment case request failed.");
  }
  const payload = value.data;
  if (isRecord(payload) && Array.isArray(payload.data)) {
    return { data: payload.data, meta: isRecord(payload.meta) ? payload.meta : null };
  }
  return {
    data: payload ?? value,
    meta: isRecord(value.meta) ? value.meta : null,
  };
}

export function parseTreatmentDiseaseTypes(value: unknown): TreatmentDiseaseType[] {
  const { data } = unwrapData(value);
  if (!Array.isArray(data)) {
    throw new Error("The treatment case service returned an invalid disease type list.");
  }
  return data.map(parseTreatmentDiseaseType);
}

export function treatmentDiseaseTypeName(diseaseType: TreatmentDiseaseType, language: string): string {
  if (language === "bn" && diseaseType.name_bn) return diseaseType.name_bn;
  if (language === "ar" && diseaseType.name_ar) return diseaseType.name_ar;
  return diseaseType.name;
}

export function parseTreatmentCasePage(value: unknown, requestedPage: number): TreatmentCasePage {
  const { data, meta } = unwrapData(value);
  if (!Array.isArray(data)) {
    throw new Error("The treatment case service returned an invalid list response.");
  }
  const currentPage = meta && Number.isInteger(meta.current_page)
    ? Number(meta.current_page)
    : requestedPage;
  const lastPage = meta && Number.isInteger(meta.last_page)
    ? Number(meta.last_page)
    : currentPage;
  const total = meta && Number.isInteger(meta.total) ? Number(meta.total) : null;
  return {
    data: data.map(parseTreatmentCase),
    currentPage,
    lastPage: Math.max(currentPage, lastPage),
    total,
  };
}

export function parseTreatmentCaseRecord(value: unknown): TreatmentCaseRecord {
  const { data } = unwrapData(value);
  return parseTreatmentCase(data);
}

export function buildTreatmentCaseQuery(filters: TreatmentCaseFilters): string {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(TREATMENT_CASE_PAGE_SIZE),
  });
  if (filters.search?.trim()) params.set("search", filters.search.trim());
  if (filters.featured !== undefined) params.set("featured", filters.featured ? "1" : "0");
  if (filters.disease_type_id !== undefined && filters.disease_type_id !== "") {
    params.set("disease_type_id", String(filters.disease_type_id));
  }
  if (filters.sort) params.set("sort", filters.sort);
  if (filters.direction) params.set("direction", filters.direction);
  return params.toString();
}

export async function fetchTreatmentCases(
  filters: TreatmentCaseFilters,
  signal?: AbortSignal,
): Promise<TreatmentCasePage> {
  const response = await apiRequest(`/v1/treatment-cases?${buildTreatmentCaseQuery(filters)}`, { signal });
  return parseTreatmentCasePage(response, filters.page);
}

export async function fetchTreatmentDiseaseTypes(
  signal?: AbortSignal,
): Promise<TreatmentDiseaseType[]> {
  const response = await apiRequest("/v1/disease-types", { signal });
  return parseTreatmentDiseaseTypes(response);
}

export async function fetchTreatmentCase(
  slug: string,
  signal?: AbortSignal,
): Promise<TreatmentCaseRecord> {
  const response = await apiRequest(`/v1/treatment-cases/${encodeURIComponent(slug)}`, { signal });
  return parseTreatmentCaseRecord(response);
}
