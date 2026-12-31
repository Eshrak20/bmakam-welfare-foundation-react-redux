import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { CalendarDays, Download, FileText, Stethoscope, ZoomIn } from "lucide-react";
import MediaLightbox, { type MediaLightboxImage } from "../components/media-showcase/MediaLightbox";
import { getMediaLightboxLabels } from "../components/media-showcase/mediaLightboxLabels";
import RichText from "../components/rich-text/RichText";
import DetailBackButton from "../components/navigation/DetailBackButton";
import {
  fetchTreatmentCase,
  treatmentDiseaseTypeName,
  type TreatmentCaseRecord,
} from "../services/api/treatmentCasesApi";

function safeFileUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

function hasVisibleRichText(content: string): boolean {
  return content
    .replace(/<[^>]*>/g, "")
    .replace(/#{1,6}/g, "")
    .trim().length > 0;
}

function plainText(content: string | null): string {
  return (content ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function TreatmentCaseDetailPage() {
  const { lang = "en", slug = "" } = useParams();
  const isBangla = lang === "bn";
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [result, setResult] = useState<{
    slug: string;
    status: "loading" | "succeeded" | "failed";
    caseRecord: TreatmentCaseRecord | null;
    error: string;
  } | null>(null);
  const [reload, setReload] = useState(0);

  const labels = isBangla
    ? {
        back: "ফিরে যান",
        loading: "কেসের বিস্তারিত লোড হচ্ছে…",
        error: "এই কেসটি পাওয়া যাচ্ছে না বা আর প্রকাশিত নয়।",
        retry: "আবার চেষ্টা করুন",
        diagnosis: "রোগ নির্ণয়",
        treatment: "চিকিৎসার বিবরণ",
        procedures: "সম্পন্ন পদ্ধতি",
        outcome: "চিকিৎসার ফলাফল",
        patient: "রোগীর তথ্য",
        doctors: "সংশ্লিষ্ট চিকিৎসক",
        anonymous: "বেনামী রোগী",
        age: "বয়স",
        gender: "লিঙ্গ",
        diseases: "রোগ",
        referrerId: "রেফারকারীর আইডি",
        role: "ভূমিকা",
        documents: "সহায়ক নথি",
        images: "চিকিৎসার ছবি",
        downloadPdf: "কেসের PDF ডাউনলোড করুন",
        noDoctors: "কোনো চিকিৎসকের তথ্য প্রকাশ করা হয়নি।",
        noDocuments: "কোনো অনুমোদিত নথি নেই।",
      }
    : {
        back: "Back",
        loading: "Loading case details…",
        error: "This case is unavailable or is no longer published.",
        retry: "Try again",
        diagnosis: "Diagnosis",
        treatment: "Treatment details",
        procedures: "Procedures performed",
        outcome: "Treatment outcome",
        patient: "Patient information",
        doctors: "Doctors involved",
        anonymous: "Anonymous Patient",
        age: "Age",
        gender: "Gender",
        diseases: lang === "ar" ? "الأمراض" : "Diseases",
        referrerId: "Referrer ID",
        role: "Role",
        documents: "Supporting documents",
        images: "Treatment images",
        downloadPdf: "Download case PDF",
        noDoctors: "No doctor details have been published.",
        noDocuments: "No approved supporting documents are available.",
      };

  useEffect(() => {
    let active = true;
    fetchTreatmentCase(slug)
      .then((item) => {
        if (active) setResult({ slug, status: "succeeded", caseRecord: item, error: "" });
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setResult({
          slug,
          status: "failed",
          caseRecord: null,
          error: requestError instanceof Error ? requestError.message : labels.error,
        });
      });
    return () => {
      active = false;
    };
  }, [labels.error, reload, slug]);

  const currentResult = result?.slug === slug ? result : null;
  const loading = currentResult === null || currentResult.status === "loading";
  const error = currentResult?.status === "failed" ? currentResult.error : "";
  const caseRecord = currentResult?.caseRecord ?? null;
  const lightboxImages: MediaLightboxImage[] = [
    ...(caseRecord?.images ?? []).flatMap((image, index) => {
      const src = safeFileUrl(image.url);
      if (!src) return [];
      const caption = plainText(image.caption ?? image.description);
      return [{
        id: `case-${image.id}`,
        src,
        alt: caption || `${labels.images} ${index + 1}`,
        ...(caption ? { caption } : {}),
      }];
    }),
    ...(caseRecord?.doctors ?? []).flatMap((doctor) => {
      const src = safeFileUrl(doctor.profile_image);
      return src
        ? [{ id: `doctor-${doctor.doctor_id}`, src, alt: doctor.name }]
        : [];
    }),
  ];

  const textSection = (title: string, content: string | null) => (
    content && hasVisibleRichText(content) ? (
      <section className="rounded-xl border border-border bg-card p-5">
        {!/<h[1-6]\b/i.test(content) && !/(?:^|\s)#{1,6}\s/.test(content) && (
          <h2 className="text-lg font-bold">{title}</h2>
        )}
        <RichText
          content={content}
          className="leading-relaxed text-muted-foreground [&_h2]:mt-4 [&_h2]:font-bold [&_h3]:mt-3 [&_h3]:font-bold"
        />
      </section>
    ) : null
  );

  return (
    <main className="min-h-[60vh] bg-background py-10 text-primary sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <DetailBackButton
          className="mb-6 text-primary hover:text-warning"
          fallbackPath={`/${lang}/treatment-cases`}
        >
          {labels.back}
        </DetailBackButton>

        {loading && (
          <p className="rounded-xl border border-border bg-card p-5 text-muted-foreground" role="status">
            {labels.loading}
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-900" role="alert">
            <p>{labels.error} {error}</p>
            <button
              className="mt-3 rounded-lg border border-red-300 bg-white px-4 py-2 font-bold"
              type="button"
              onClick={() => {
                setResult({ slug, status: "loading", caseRecord: null, error: "" });
                setReload((value) => value + 1);
              }}
            >
              {labels.retry}
            </button>
          </div>
        )}

        {!loading && caseRecord && (
          <article>
            <header className="relative mb-8 overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-secondary/40 px-5 py-7 shadow-sm sm:px-8 sm:py-9">
              <div aria-hidden="true" className="pointer-events-none absolute -end-12 -top-16 size-48 rounded-full bg-warning/10 blur-3xl" />
              <div className="relative">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex min-h-8 items-center rounded-full bg-primary/10 px-3 text-xs font-bold tracking-wide text-primary">
                    {caseRecord.case_id}
                  </span>
                  {(caseRecord.treatment_start_date || caseRecord.treatment_end_date) && (
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground">
                      <CalendarDays size={15} aria-hidden="true" />
                      {caseRecord.treatment_start_date && <time dateTime={caseRecord.treatment_start_date}>{caseRecord.treatment_start_date}</time>}
                      {caseRecord.treatment_start_date && caseRecord.treatment_end_date ? " – " : ""}
                      {caseRecord.treatment_end_date && <time dateTime={caseRecord.treatment_end_date}>{caseRecord.treatment_end_date}</time>}
                    </span>
                  )}
                </div>
                <h1 className="mt-4 max-w-4xl text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">{caseRecord.title}</h1>
                {caseRecord.short_description && (
                  <RichText
                    content={caseRecord.short_description}
                    className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg [&_p]:m-0"
                  />
                )}
                {caseRecord.pdf.available && safeFileUrl(caseRecord.pdf.download_url) && (
                  <a
                    className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-md"
                    href={safeFileUrl(caseRecord.pdf.download_url) ?? undefined}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Download size={17} aria-hidden="true" />
                    {labels.downloadPdf}
                  </a>
                )}
              </div>
            </header>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(280px,.65fr)]">
              <div className="grid content-start gap-4">
                {textSection(labels.diagnosis, caseRecord.diagnosis)}
                {textSection(labels.treatment, caseRecord.treatment_details)}
                {textSection(labels.procedures, caseRecord.procedures_performed)}
                {textSection(labels.outcome, caseRecord.treatment_outcome)}
                {textSection(isBangla ? "বিবরণ" : "Case description", caseRecord.description)}
              </div>

              <aside className="grid content-start gap-5">
                <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                  <h2 className="text-lg font-bold text-primary">{labels.patient}</h2>
                  <p className="mt-4 text-lg font-bold">{caseRecord.patient.display_name || labels.anonymous}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {caseRecord.patient.age !== null && (
                      <span className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{labels.age}: {caseRecord.patient.age}</span>
                    )}
                    {caseRecord.patient.gender && (
                      <span className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{labels.gender}: {caseRecord.patient.gender}</span>
                    )}
                    {caseRecord.refer_id !== null && (
                      <span className="rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground">{labels.referrerId}: {caseRecord.refer_id}</span>
                    )}
                  </div>
                  {caseRecord.patient.disease_types.length > 0 && (
                    <div className="mt-4 border-t border-border pt-4">
                      <h3 className="text-sm font-bold text-muted-foreground">{labels.diseases}</h3>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {caseRecord.patient.disease_types.map((diseaseType) => (
                          <span
                            className="rounded-full bg-secondary px-3 py-1.5 text-sm font-medium text-secondary-foreground"
                            key={diseaseType.id}
                          >
                            {treatmentDiseaseTypeName(diseaseType, lang)}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </section>

                <section className="rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
                  <h2 className="flex items-center gap-2 text-lg font-bold">
                    <Stethoscope size={19} aria-hidden="true" />
                    {labels.doctors}
                  </h2>
                  {caseRecord.doctors.length === 0 ? (
                    <p className="mt-3 text-sm text-muted-foreground">{labels.noDoctors}</p>
                  ) : (
                    <ul className="mt-4 grid gap-4">
                      {caseRecord.doctors.map((doctor) => {
                        const profileImage = safeFileUrl(doctor.profile_image);
                        const imageIndex = lightboxImages.findIndex((image) => image.id === `doctor-${doctor.doctor_id}`);
                        return (
                          <li className="border-t border-border pt-4 first:border-0 first:pt-0" key={doctor.doctor_id}>
                            {profileImage && (
                              <button
                                type="button"
                                onClick={() => imageIndex >= 0 && setLightboxIndex(imageIndex)}
                                aria-label={doctor.name}
                                className="group relative mb-3 block size-16 overflow-hidden rounded-full border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                              >
                                <img
                                  className="size-full object-cover transition duration-300 group-hover:scale-110"
                                  src={profileImage}
                                  alt={doctor.name}
                                  loading="lazy"
                                />
                                <span className="absolute inset-0 grid place-items-center bg-black/45 text-white opacity-0 transition group-hover:opacity-100">
                                  <ZoomIn size={17} aria-hidden="true" />
                                </span>
                              </button>
                            )}
                            <h3 className="font-bold">{doctor.name}</h3>
                            {(doctor.designation || doctor.specialty) && (
                              <p className="mt-1 text-sm text-muted-foreground">
                                {[doctor.designation, doctor.specialty].filter(Boolean).join(" · ")}
                              </p>
                            )}
                            {doctor.qualifications && <p className="mt-1 text-sm">{doctor.qualifications}</p>}
                            {doctor.role && <p className="mt-1 text-sm">{labels.role}: {doctor.role}</p>}
                            {doctor.professional_biography && (
                              <RichText
                                content={doctor.professional_biography}
                                className="mt-2 text-sm leading-relaxed text-muted-foreground [&_p]:m-0"
                              />
                            )}
                            {doctor.workplace && <p className="mt-2 text-sm">{doctor.workplace}</p>}
                            {doctor.chamber_address && <p className="mt-1 text-sm text-muted-foreground">{doctor.chamber_address}</p>}
                            {doctor.official_phone && (
                              <a className="mt-2 block text-sm text-primary underline" href={`tel:${doctor.official_phone}`}>
                                {doctor.official_phone}
                              </a>
                            )}
                            {doctor.official_email && (
                              <a className="mt-1 block text-sm text-primary underline" href={`mailto:${doctor.official_email}`}>
                                {doctor.official_email}
                              </a>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </section>
              </aside>
            </div>

            {caseRecord.images.length > 0 && (
              <section className="mt-10" aria-labelledby="treatment-images-heading">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="mb-1 text-xs font-bold uppercase tracking-[.14em] text-warning">{caseRecord.case_id}</p>
                    <h2 className="text-2xl font-bold text-primary sm:text-3xl" id="treatment-images-heading">{labels.images}</h2>
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {caseRecord.images.map((image) => {
                    const url = safeFileUrl(image.url);
                    const imageIndex = lightboxImages.findIndex((item) => item.id === `case-${image.id}`);
                    return url ? (
                      <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-lg" key={image.id}>
                        <button
                          type="button"
                          onClick={() => imageIndex >= 0 && setLightboxIndex(imageIndex)}
                          aria-label={plainText(image.caption ?? image.description) || labels.images}
                          className="relative block w-full overflow-hidden bg-muted text-start focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                        >
                          <img className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" src={url} alt={plainText(image.caption ?? image.description) || labels.images} loading="lazy" />
                          <span className="absolute bottom-3 end-3 grid size-10 place-items-center rounded-full bg-black/60 text-white shadow-lg">
                            <ZoomIn size={18} aria-hidden="true" />
                          </span>
                        </button>
                        {(image.caption || image.description) && (
                          <figcaption className="p-3 text-sm text-muted-foreground">
                            <RichText content={image.caption ?? image.description ?? ""} className="[&_p]:m-0" />
                          </figcaption>
                        )}
                      </figure>
                    ) : null;
                  })}
                </div>
              </section>
            )}
            <MediaLightbox
              images={lightboxImages}
              activeIndex={lightboxIndex}
              onIndexChange={setLightboxIndex}
              onClose={() => setLightboxIndex(null)}
              labels={getMediaLightboxLabels(lang === "bn" || lang === "ar" ? lang : "en")}
            />

            <section className="mt-8" aria-labelledby="treatment-documents-heading">
              <h2 className="mb-4 text-2xl font-bold" id="treatment-documents-heading">{labels.documents}</h2>
              {caseRecord.documents.length === 0 ? (
                <p className="text-sm text-muted-foreground">{labels.noDocuments}</p>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {caseRecord.documents.map((document) => {
                    const url = safeFileUrl(document.download_url);
                    return (
                      <li className="rounded-xl border border-border bg-card p-4" key={document.id}>
                        <FileText className="mb-2 text-warning" size={20} aria-hidden="true" />
                        <h3 className="font-bold">{document.title}</h3>
                        {document.description && (
                          <RichText
                            content={document.description}
                            className="mt-1 text-sm text-muted-foreground [&_p]:m-0"
                          />
                        )}
                        {url && (
                          <a className="mt-3 inline-flex min-h-10 items-center gap-2 font-bold text-primary underline" href={url} target="_blank" rel="noreferrer">
                            <Download size={16} aria-hidden="true" />
                            {document.type ?? (isBangla ? "ডাউনলোড" : "Download")}
                          </a>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </article>
        )}
      </div>
    </main>
  );
}
