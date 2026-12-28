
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
      className="mt-[34px] rounded-[18px] border border-border bg-secondary p-[clamp(20px,3vw,38px)] max-[760px]:rounded-none"
      aria-labelledby="patient-directory-title"
    >
      <div className="flex gap-[14px]">
        <div className="grid size-[42px] flex-none place-items-center rounded-xl bg-card text-warning">
          <ShieldAlert size={21} />
        </div>

        <div>
          <span className="mt-[18px] block text-[.72rem] font-extrabold uppercase tracking-[.12em] text-warning">{text.eyebrow}</span>

          <h2 className="mt-[5px] text-primary" id="patient-directory-title">{text.title}</h2>

          <p className="mt-1.5 text-muted-foreground">{text.intro}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-[minmax(0,1.25fr)_minmax(220px,.75fr)] gap-2.5 max-[760px]:grid-cols-1">
        <label className="box-border flex min-h-[46px] items-center gap-[9px] rounded-[10px] border border-input bg-card px-[13px] text-muted-foreground max-[760px]:rounded">
          <Search size={17} aria-hidden="true" />

          <span className="sr-only">Search patient ID</span>

          <input
            className="w-full min-w-0 border-0 bg-transparent text-[.86rem] text-primary outline-none"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={text.search}
          />
        </label>

        <div className="min-w-0 [&_button]:min-h-11 [&_button]:rounded-[10px] [&_button]:border-input [&_button]:bg-card max-[760px]:[&_button]:rounded">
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
        <div className="mt-4 rounded-[10px] border border-dashed border-border bg-card p-[22px] text-center text-muted-foreground max-[760px]:rounded-none">{text.loading}</div>
      ) : selectedPatient ? (
        <>
          <div className="mt-4 rounded-[13px] border border-border bg-card p-[18px] max-[760px]:rounded-none">
            <div className="flex items-center gap-3">
              <div className="grid size-11 flex-none place-items-center rounded-full bg-secondary text-primary max-[760px]:rounded">
                <UserRound size={24} />
              </div>

              <div>
                <span className="font-mono text-[.72rem] font-bold tracking-[.08em] text-warning">
                  {selectedPatient.id}
                </span>

                <h3 className="my-[3px] text-[1.12rem] text-primary">
                  {isBangla
                    ? selectedPatient.nameBn
                    : selectedPatient.name}
                </h3>

                <p className="text-[.82rem] text-muted-foreground">
                  {isBangla
                    ? selectedPatient.conditionBn
                    : selectedPatient.condition}
                </p>
              </div>

              <span className="ml-auto rounded-full bg-secondary px-[9px] py-[5px] text-[.72rem] font-extrabold text-secondary-foreground max-[760px]:rounded">
                {isBangla
                  ? selectedPatient.statusBn
                  : selectedPatient.status}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2 max-[760px]:grid-cols-2">
              <span className="rounded-lg bg-background p-2.5 text-[.77rem] text-muted-foreground max-[760px]:rounded">
                <strong className="mb-[3px] block text-[.68rem] uppercase text-primary">{text.age}</strong>
                {selectedPatient.age}{" "}
                {isBangla ? "বছর" : "years"}
              </span>

              <span className="rounded-lg bg-background p-2.5 text-[.77rem] text-muted-foreground max-[760px]:rounded">
                <strong className="mb-[3px] block text-[.68rem] uppercase text-primary">{text.gender}</strong>
                {isBangla
                  ? selectedPatient.genderBn
                  : selectedPatient.gender}
              </span>

              <span className="rounded-lg bg-background p-2.5 text-[.77rem] text-muted-foreground max-[760px]:rounded">
                <strong className="mb-[3px] block text-[.68rem] uppercase text-primary">{text.lastVisit}</strong>
                {selectedPatient.lastVisit}
              </span>

              <span className="rounded-lg bg-background p-2.5 text-[.77rem] text-muted-foreground max-[760px]:rounded">
                <strong className="mb-[3px] block text-[.68rem] uppercase text-primary">{text.recordType}</strong>
                {text.careReport}
              </span>
            </div>
          </div>

          <div className="mt-[22px] grid grid-cols-[minmax(280px,.72fr)_minmax(0,1.28fr)] items-stretch gap-[22px] max-[760px]:grid-cols-1">
            <div className="flex min-w-0 flex-col rounded-[13px] border border-border bg-gradient-to-br from-card to-background p-[clamp(22px,2.4vw,32px)] max-[760px]:rounded-none [&_h3]:mb-1 [&_h3]:mt-2.5 [&_h3]:text-[clamp(1.35rem,2vw,1.65rem)] [&_h3]:tracking-tight [&_h3]:text-primary [&_p]:mt-[17px] [&_p]:text-[clamp(.98rem,1.15vw,1.08rem)] [&_p]:leading-[1.78] [&_p]:text-primary/85 [&_strong]:font-extrabold [&_strong]:text-primary">
              <span className="flex items-center gap-1.5 text-[.8rem] font-extrabold uppercase tracking-[.1em] text-warning">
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

              <p className="mt-auto flex items-center gap-[7px] pt-6 text-[.88rem] font-bold text-warning">
                <CalendarDays size={15} />
                {text.updated} {selectedPatient.lastVisit}
              </p>
            </div>

            <div className="min-w-0 rounded-[13px] border border-border bg-card p-[clamp(22px,2.4vw,32px)] max-[760px]:rounded-none">
              <div className="mb-2.5 flex items-center justify-between text-[.88rem] font-extrabold text-primary">
                <span className="flex items-center gap-1.5">
                  <Image size={17} />
                  {text.gallery}
                </span>

                <small className="text-[.72rem] font-medium text-muted-foreground">
                  {selectedPatient.reportPhotos.length} {text.photos}
                </small>
              </div>

              {activePhoto ? (
                <>
                  <div className="relative min-h-[360px] overflow-hidden rounded-xl bg-primary-dark max-[760px]:min-h-[240px] max-[760px]:rounded-none">
                    <button
                      type="button"
                      className="block h-[420px] w-full cursor-zoom-in border-0 p-0 max-[760px]:h-[280px]"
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
                        className="block size-full object-contain"
                      />
                    </button>

                    <button
                      type="button"
                      className="absolute left-[14px] top-1/2 grid size-[38px] -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-primary/85 text-white hover:bg-primary max-[760px]:left-2.5 max-[760px]:rounded"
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
                      className="absolute right-[14px] top-1/2 grid size-[38px] -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-primary/85 text-white hover:bg-primary max-[760px]:right-2.5 max-[760px]:rounded"
                      onClick={() =>
                        setSelectedPhotoIndex(
                          (index) => (index + 1) % photoCount,
                        )
                      }
                      aria-label={text.next}
                    >
                      <ChevronRight size={21} />
                    </button>

                    <span className="pointer-events-none absolute bottom-3.5 left-3.5 inline-flex items-center gap-[5px] rounded-full bg-primary/85 px-[9px] py-1 text-[.72rem] text-white">
                      <Maximize2 size={13} />
                      Click to enlarge
                    </span>

                    <span className="absolute bottom-3.5 right-3.5 rounded-full bg-primary/85 px-[9px] py-1 text-[.72rem] text-white">
                      {activePhotoIndex + 1} {text.photoOf}{" "}
                      {photoCount}
                    </span>
                  </div>

                  <div className="flex gap-2 overflow-x-auto px-0.5 pb-0.5 pt-2.5 [scrollbar-width:thin]">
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
                            className={`h-14 w-[70px] flex-none overflow-hidden rounded-[7px] border-2 bg-secondary p-0 transition-opacity max-[760px]:rounded ${index === activePhotoIndex ? "border-warning opacity-100" : "border-transparent opacity-70 hover:opacity-100"}`}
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
                              className="block size-full object-cover"
                            />
                          </button>
                        );
                      },
                    )}
                  </div>
                </>
              ) : (
                <div className="rounded-lg border border-dashed border-border p-[22px_10px] text-center text-[.78rem] text-muted-foreground">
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
        <div className="mt-4 rounded-[10px] border border-dashed border-border bg-card p-[22px] text-center text-muted-foreground max-[760px]:rounded-none">{text.noMatch}</div>
      )}
    </section>
  );
}
