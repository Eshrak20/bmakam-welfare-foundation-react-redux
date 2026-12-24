import type {
    PatientRecord,
    PatientSource,
} from "../types/patient";

export function generatePatientId(): string {
  const randomPart =
    typeof crypto !== "undefined" && "randomUUID" in crypto
      ? crypto.randomUUID().slice(0, 8).toUpperCase()
      : Math.random()
          .toString(36)
          .slice(2, 10)
          .toUpperCase();

  return `BWF-${randomPart}`;
}

export function createPatients(
  profiles: PatientSource[],
): PatientRecord[] {
  return profiles.map((profile) => ({
    ...profile,
    id: generatePatientId(),
    reportPhotos: profile.photos,
  }));
}