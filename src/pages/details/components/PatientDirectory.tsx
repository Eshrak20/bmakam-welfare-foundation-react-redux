
import { useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";

import {
    CalendarDays,
    ChevronLeft,
    ChevronRight,
    FileText,
    Image,
    Maximize2,
    Search,
    ShieldAlert,
    UserRound,
} from "lucide-react";

import StyledSelect from "../../../components/forms/StyledSelect";

import type { PatientRecord, PatientSource } from "../types/patient";

import { createPatients } from "../utils/patientHelpers";

import PatientLightbox from "./PatientLightbox";

export default function PatientDirectory() {
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const { lang = "en" } = useParams();

  const isBangla = lang === "bn";

  useEffect(() => {
    fetch("/data/patients.json")
      .then(
        (response) =>
          response.json() as Promise<PatientSource[]>,
      )
      .then((data) => {
        const records = createPatients(data);

        setPatients(records);
        setSelectedId(records[0]?.id ?? "");
      })
      .catch(() => setPatients([]))
      .finally(() => setLoading(false));
  }, []);

  const filteredPatients = useMemo(
    () =>
      patients.filter((patient) =>
        `${patient.id} ${patient.name} ${patient.nameBn} ${patient.condition} ${patient.conditionBn}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [patients, query],
  );

  const selectedPatient =
    filteredPatients.find(
      (patient) => patient.id === selectedId,
    ) ?? (query ? filteredPatients[0] : patients[0]);

  const photoCount = selectedPatient?.reportPhotos.length ?? 0;

  const activePhotoIndex =
    photoCount > 0 ? selectedPhotoIndex % photoCount : 0;

  const activePhoto =
    selectedPatient?.reportPhotos[activePhotoIndex];

  useEffect(() => {
    setSelectedPhotoIndex(0);
    setLightboxOpen(false);
  }, [selectedPatient?.id]);

  const text = isBangla
    ? {
        eyebrow: "রোগীর তথ্য ও প্রতিবেদন",
        title: "রোগীর বিবরণ",
        intro:
          "রোগীর আইডি দিয়ে অনুসন্ধান করুন অথবা চিকিৎসার সারাংশ ও প্রতিবেদন দেখতে রোগী নির্বাচন করুন।",
        search: "রোগীর আইডি, নাম বা অবস্থা দিয়ে অনুসন্ধান করুন",
        noPatients: "কোনো রোগী পাওয়া যায়নি",
        loading: "রোগীর তথ্য লোড হচ্ছে…",
        age: "বয়স",
        gender: "লিঙ্গ",
        lastVisit: "শেষ ভিজিট",
        recordType: "রেকর্ডের ধরন",
        careReport: "চিকিৎসা প্রতিবেদন",
        detailedReport: "বিস্তারিত চিকিৎসা প্রতিবেদন",
        summary: "চিকিৎসার সারাংশ",
        carePlan: "চিকিৎসা পরিকল্পনা:",
        progress: "অগ্রগতির নোট:",
        updated: "সর্বশেষ হালনাগাদ",
        gallery: "প্রতিবেদন গ্যালারি",
        photos: "টি ছবি",
        noPhotos:
          "এই রোগীর জন্য এখনো কোনো প্রতিবেদন ছবি যোগ করা হয়নি।",
        noMatch:
          "এই অনুসন্ধানের সাথে কোনো রোগী মেলেনি। অন্য আইডি চেষ্টা করুন।",
        previous: "আগের প্রতিবেদন ছবি",
        next: "পরের প্রতিবেদন ছবি",
        open: "প্রতিবেদন ছবি পূর্ণ আকারে খুলুন",
        photoOf: "এর মধ্যে",
      }
    : {
        eyebrow: "Patient information & reports",
        title: "Patient Details",
        intro:
          "Search by patient ID or choose a patient to view their care summary and report photos.",
        search: "Search by patient ID, name or condition",
        noPatients: "No patients found",
        loading: "Loading patient records…",
        age: "Age",
        gender: "Gender",
        lastVisit: "Last visit",
        recordType: "Record type",
        careReport: "Care report",
        detailedReport: "Detailed care report",
        summary: "Care summary",
        carePlan: "Care plan:",
        progress: "Progress notes:",
        updated: "Last updated",
        gallery: "Report gallery",
        photos: "photos",
        noPhotos: "No report photos have been added for this patient yet.",
        noMatch:
          "No patient matches this search. Try another patient ID.",
        previous: "Previous report photo",
        next: "Next report photo",
        open: "Open report photo in lightbox",
        photoOf: "of",
      };

  return (
    <section
      className="patient-directory"
      aria-labelledby="patient-directory-title"
    >
      <div className="patient-directory__intro">
        <div className="patient-directory__icon">
          <ShieldAlert size={21} />
        </div>

        <div>
          <span className="detail-label">{text.eyebrow}</span>

          <h2 id="patient-directory-title">{text.title}</h2>

          <p>{text.intro}</p>
        </div>
      </div>

      <div className="patient-directory__controls">
        <label className="patient-search">
          <Search size={17} aria-hidden="true" />

          <span className="sr-only">Search patient ID</span>

          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
          />
        </label>

        <div className="patient-select">
          <StyledSelect
            ariaLabel={text.title}
            value={selectedPatient?.id ?? ""}
            onChange={setSelectedId}
            disabled={filteredPatients.length === 0}
            options={filteredPatients.map((patient) => ({
              value: patient.id,
              label: `${patient.id} · ${
                isBangla ? patient.nameBn : patient.name
              }`,
            }))}
          />
        </div>
      </div>

      {loading ? (
        <div className="patient-empty">{text.loading}</div>
      ) : selectedPatient ? (
        <>
          <div className="patient-profile">
            <div className="patient-profile__heading">
              <div className="patient-avatar">
                <UserRound size={24} />
              </div>

              <div>
                <span className="patient-id">
                  {selectedPatient.id}
                </span>

                <h3>
                  {isBangla
                    ? selectedPatient.nameBn
                    : selectedPatient.name}
                </h3>

                <p>
                  {isBangla
                    ? selectedPatient.conditionBn
                    : selectedPatient.condition}
                </p>
              </div>

              <span className="patient-status">
                {isBangla
                  ? selectedPatient.statusBn
                  : selectedPatient.status}
              </span>
            </div>

            <div className="patient-metrics">
              <span>
                <strong>{text.age}</strong>
                {selectedPatient.age}{" "}
                {isBangla ? "বছর" : "years"}
              </span>

              <span>
                <strong>{text.gender}</strong>
                {isBangla
                  ? selectedPatient.genderBn
                  : selectedPatient.gender}
              </span>

              <span>
                <strong>{text.lastVisit}</strong>
                {selectedPatient.lastVisit}
              </span>

              <span>
                <strong>{text.recordType}</strong>
                {text.careReport}
              </span>
            </div>
          </div>

          <div className="patient-report">
            <div className="patient-report__copy">
              <span className="detail-label">
                <FileText size={14} />
                {text.detailedReport}
              </span>

              <h3>{text.summary}</h3>

              <p>
                <strong>{text.carePlan}</strong>{" "}
                {isBangla
                  ? selectedPatient.carePlanBn
                  : selectedPatient.carePlan}
              </p>

              <p>
                <strong>{text.progress}</strong>{" "}
                {isBangla
                  ? selectedPatient.progressBn
                  : selectedPatient.progress}
              </p>

              <p className="patient-report__note">
                <CalendarDays size={15} />
                {text.updated} {selectedPatient.lastVisit}
              </p>
            </div>

            <div className="patient-report__gallery">
              <div className="patient-report__gallery-title">
                <span>
                  <Image size={17} />
                  {text.gallery}
                </span>

                <small>
                  {selectedPatient.reportPhotos.length} {text.photos}
                </small>
              </div>

              {activePhoto ? (
                <>
                  <div className="patient-slideshow">
                    <button
                      type="button"
                      className="patient-slideshow__image"
                      onClick={() => setLightboxOpen(true)}
                      aria-label={text.open}
                    >
                      <img
                        src={`/images/patient/${selectedPatient.folder}/${activePhoto.replace(
                          /\.jpg$/i,
                          ".webp",
                        )}`}
                        alt={`${selectedPatient.id} ${text.gallery} ${
                          activePhotoIndex + 1
                        }`}
                        fetchPriority="high"
                        decoding="async"
                      />
                    </button>

                    <button
                      type="button"
                      className="patient-slideshow__control patient-slideshow__control--previous"
                      onClick={() =>
                        setSelectedPhotoIndex(
                          (index) =>
                            (index - 1 + photoCount) % photoCount,
                        )
                      }
                      aria-label={text.previous}
                    >
                      <ChevronLeft size={21} />
                    </button>

                    <button
                      type="button"
                      className="patient-slideshow__control patient-slideshow__control--next"
                      onClick={() =>
                        setSelectedPhotoIndex(
                          (index) => (index + 1) % photoCount,
                        )
                      }
                      aria-label={text.next}
                    >
                      <ChevronRight size={21} />
                    </button>

                    <span className="patient-slideshow__zoom-hint">
                      <Maximize2 size={13} />
                      Click to enlarge
                    </span>

                    <span className="patient-slideshow__counter">
                      {activePhotoIndex + 1} {text.photoOf}{" "}
                      {photoCount}
                    </span>
                  </div>

                  <div className="patient-photo-thumbnails">
                    {selectedPatient.reportPhotos.map(
                      (photo, index) => {
                        const imagePath = `/images/patient/${selectedPatient.folder}/${photo.replace(
                          /\.jpg$/i,
                          ".webp",
                        )}`;

                        return (
                          <button
                            type="button"
                            key={photo}
                            className={
                              index === activePhotoIndex ? "active" : ""
                            }
                            onClick={() =>
                              setSelectedPhotoIndex(index)
                            }
                            aria-label={`${text.gallery} ${index + 1}`}
                          >
                            <img
                              src={imagePath}
                              alt=""
                              loading={index < 4 ? "eager" : "lazy"}
                              decoding="async"
                            />
                          </button>
                        );
                      },
                    )}
                  </div>
                </>
              ) : (
                <div className="patient-gallery-empty">
                  {text.noPhotos}
                </div>
              )}
            </div>
          </div>

          {lightboxOpen && selectedPatient && (
            <PatientLightbox
              patient={selectedPatient}
              index={activePhotoIndex}
              onClose={() => setLightboxOpen(false)}
              onChange={setSelectedPhotoIndex}
            />
          )}
        </>
      ) : (
        <div className="patient-empty">{text.noMatch}</div>
      )}
    </section>
  );
}
