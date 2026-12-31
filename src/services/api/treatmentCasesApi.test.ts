import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildTreatmentCaseQuery,
  parseTreatmentCase,
  parseTreatmentCasePage,
  parseTreatmentDiseaseTypes,
  treatmentDiseaseTypeName,
} from "./treatmentCasesApi";

const publicCase = {
  case_id: "TC-000001",
  title: "Treatment case study",
  slug: "treatment-case-study",
  short_description: "Public summary",
  refer_id: 42,
  patient: {
    display_name: "Aquila Rowland",
    age: null,
    gender: null,
    phone: "private",
    email: "private@example.test",
    medical_history: "private",
  },
  doctors: [{
    doctor_id: "DOC-000001",
    name: "Public Doctor",
    qualifications: "MBBS",
    specialty: "Medicine",
    designation: "Consultant",
    role: "Consultant",
  }],
};

describe("treatment case API contracts", () => {
  it("requests the supported server filters and page size", () => {
    const query = new URLSearchParams(buildTreatmentCaseQuery({
      page: 2,
      search: " heart health ",
      featured: true,
      disease_type_id: 4,
      sort: "latest",
      direction: "desc",
    }));

    assert.equal(query.get("page"), "2");
    assert.equal(query.get("per_page"), "12");
    assert.equal(query.get("search"), "heart health");
    assert.equal(query.get("featured"), "1");
    assert.equal(query.get("disease_type_id"), "4");
    assert.equal(query.get("sort"), "latest");
    assert.equal(query.get("direction"), "desc");
    assert.equal(query.has("doctor_id"), false);
  });

  it("returns only approved anonymous patient fields and public doctor fields", () => {
    const result = parseTreatmentCase(publicCase);

    assert.deepEqual(result.patient, {
      display_name: "Anonymous Patient",
      age: null,
      gender: null,
      disease_types: [],
    });
    assert.equal("phone" in result.patient, false);
    assert.equal(result.doctors[0]?.doctor_id, "DOC-000001");
    assert.equal(result.doctors[0]?.role, "Consultant");
    assert.equal(result.refer_id, 42);
    assert.equal(parseTreatmentCase({ ...publicCase, refer_id: null }).refer_id, null);
  });

  it("parses only disclosed patient diseases and localized disease type options", () => {
    const diseaseTypes = [{
      id: 4,
      name: "Heart disease",
      name_bn: "হৃদরোগ",
      name_ar: "مرض القلب",
    }];
    const result = parseTreatmentCase({
      ...publicCase,
      patient: { ...publicCase.patient, disease_types: diseaseTypes },
    });

    assert.deepEqual(result.patient.disease_types, diseaseTypes);
    assert.equal(treatmentDiseaseTypeName(result.patient.disease_types[0]!, "bn"), "হৃদরোগ");
    assert.equal(treatmentDiseaseTypeName(result.patient.disease_types[0]!, "ar"), "مرض القلب");
    assert.deepEqual(parseTreatmentDiseaseTypes({ success: true, data: diseaseTypes }), diseaseTypes);
    assert.deepEqual(parseTreatmentCase(publicCase).patient.disease_types, []);
  });

  it("parses paginated Laravel data and reports malformed public records", () => {
    const page = parseTreatmentCasePage({
      success: true,
      data: [publicCase],
      meta: { current_page: 1, last_page: 3, total: 26 },
    }, 1);

    assert.equal(page.data.length, 1);
    assert.equal(page.lastPage, 3);
    assert.equal(page.total, 26);
    assert.throws(
      () => parseTreatmentCasePage({ success: false, message: "Consent was revoked." }, 1),
      /Consent was revoked/,
    );
  });
});
