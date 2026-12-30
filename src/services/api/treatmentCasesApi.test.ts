import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  buildTreatmentCaseQuery,
  parseTreatmentCase,
  parseTreatmentCasePage,
} from "./treatmentCasesApi";

const publicCase = {
  case_id: "TC-000001",
  title: "Treatment case study",
  slug: "treatment-case-study",
  short_description: "Public summary",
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
      sort: "latest",
      direction: "desc",
    }));

    assert.equal(query.get("page"), "2");
    assert.equal(query.get("per_page"), "12");
    assert.equal(query.get("search"), "heart health");
    assert.equal(query.get("featured"), "1");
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
    });
    assert.equal("phone" in result.patient, false);
    assert.equal(result.doctors[0]?.doctor_id, "DOC-000001");
    assert.equal(result.doctors[0]?.role, "Consultant");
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
