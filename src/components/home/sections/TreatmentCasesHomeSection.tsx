import { ArrowRight, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchTreatmentCases,
  treatmentDiseaseTypeName,
  type TreatmentCaseRecord,
} from "../../../services/api/treatmentCasesApi";
import RichText from "../../rich-text/RichText";
import HomeSectionHeading from "../HomeSectionHeading";

function safeImageUrl(value: string | null): string | null {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.origin);
    return url.protocol === "https:" || url.protocol === "http:" ? url.href : null;
  } catch {
    return null;
  }
}

export default function TreatmentCasesHomeSection({
  prefix,
  language,
}: {
  prefix: string;
  language: "en" | "bn" | "ar";
}) {
  const [result, setResult] = useState<{
    request: number;
    status: "succeeded" | "failed";
    cases: TreatmentCaseRecord[];
    error: string;
  } | null>(null);
  const [reload, setReload] = useState(0);
  const isBangla = language === "bn";
  const diseasesLabel = language === "ar" ? "الأمراض" : isBangla ? "রোগ" : "Diseases";

  const text = isBangla
    ? {
        title: "চিকিৎসা বিবরণী",
        intro: "অনুমোদিত চিকিৎসা কেস দেখুন। রোগীর পরিচয় গোপন রেখে সংশ্লিষ্ট চিকিৎসকদের তথ্য প্রকাশ করা হয়।",
        viewAll: "সব কেস দেখুন",
        details: "কেসের বিস্তারিত",
        doctors: "চিকিৎসক",
        diseases: "রোগ",
        featured: "বিশেষ কেস",
        loading: "চিকিৎসা কেস লোড হচ্ছে…",
        error: "চিকিৎসা কেস লোড করা যায়নি।",
        empty: "এখনো কোনো চিকিৎসা বিবরণী নেই।",
        retry: "আবার চেষ্টা করুন",
      }
    : {
        title: "Successful Treatments",
        intro: "Explore approved treatment cases with patient identity kept private and associated doctors acknowledged.",
        viewAll: "View all cases",
        details: "Case details",
        doctors: "doctors",
        diseases: "Diseases",
        featured: "Featured case",
        loading: "Loading treatment cases…",
        error: "Treatment cases could not be loaded.",
        empty: "There are no published treatment cases yet.",
        retry: "Try again",
      };

  useEffect(() => {
    let active = true;
    fetchTreatmentCases({ page: 1, sort: "latest", direction: "desc" })
      .then((result) => {
        if (active) {
          setResult({
            request: reload,
            status: "succeeded",
            cases: result.data.slice(0, 3),
            error: "",
          });
        }
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setResult({
          request: reload,
          status: "failed",
          cases: [],
          error: requestError instanceof Error ? requestError.message : text.error,
        });
      });

    return () => {
      active = false;
    };
  }, [reload, text.error]);

  const currentResult = result?.request === reload ? result : null;
  const loading = currentResult === null;
  const error = currentResult?.status === "failed" ? currentResult.error : "";
  const cases = currentResult?.status === "succeeded" ? currentResult.cases : [];

  return (
    <section
      id="treatment-cases"
      className="mx-auto w-[calc(100%-32px)] py-11 sm:w-[calc(100%-48px)] sm:py-16 lg:max-w-[1160px] lg:py-[74px]"
      aria-labelledby="treatment-cases-heading"
      aria-busy={loading}
      lang={language}
    >
      <HomeSectionHeading
        id="treatment-cases-heading"
        title={text.title}
        subtitle={text.intro}
        action={
          <Link
            className="inline-flex min-h-11 items-center gap-2 rounded-md border border-primary/40 px-4 py-2 font-bold text-primary hover:bg-secondary"
            to={`${prefix}/treatment-cases`}
          >
            {text.viewAll}
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        }
      />

      {loading && <p className="text-sm text-muted-foreground" role="status">{text.loading}</p>}

      {!loading && error && (
        <div className="rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900" role="alert">
          <p>{text.error} {error}</p>
          <button
            className="mt-3 min-h-10 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100"
            type="button"
            onClick={() => setReload((value) => value + 1)}
          >
            {text.retry}
          </button>
        </div>
      )}

      {!loading && !error && cases.length === 0 && (
        <p className="text-sm text-muted-foreground">{text.empty}</p>
      )}

      {!loading && !error && cases.length > 0 && (
        <div className="relative isolate overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-secondary/50 via-card to-card p-4 shadow-sm sm:p-6">
          <div aria-hidden="true" className="pointer-events-none absolute -end-20 -top-24 -z-10 size-72 rounded-full bg-warning/10 blur-3xl" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((item) => {
              const coverUrl = safeImageUrl(item.images[0]?.url ?? null);
              return (
                <article
                  key={item.case_id}
                  className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-primary/10 via-secondary to-warning/10">
                    {coverUrl ? (
                      <img
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                        src={coverUrl}
                        alt=""
                        loading="lazy"
                      />
                    ) : (
                      <div aria-hidden="true" className="grid size-full place-items-center text-primary/50">
                        <Stethoscope size={44} strokeWidth={1.4} />
                      </div>
                    )}
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/10 to-transparent" />
                    <span className="absolute bottom-3 start-3 rounded-full border border-white/30 bg-black/45 px-3 py-1 font-mono text-xs font-bold tracking-wide text-white backdrop-blur-sm">
                      {item.case_id}
                    </span>
                    {item.is_featured && (
                      <span className="absolute end-3 top-3 rounded-full bg-warning px-3 py-1 text-xs font-bold text-primary shadow-sm">
                        {text.featured}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg font-bold leading-snug text-primary">{item.title}</h3>
                    {(item.short_description || item.description) && (
                      <RichText
                        content={item.short_description ?? item.description ?? ""}
                        className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground [&_p]:m-0"
                      />
                    )}
                    {item.patient.disease_types.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={diseasesLabel}>
                        {item.patient.disease_types.map((diseaseType) => (
                          <span
                            className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
                            key={diseaseType.id}
                          >
                            {treatmentDiseaseTypeName(diseaseType, language)}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
                        <Stethoscope size={16} aria-hidden="true" />
                        {item.doctors.length} {text.doctors}
                      </span>
                      <Link
                        className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-bold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                        to={`${prefix}/treatment-cases/${encodeURIComponent(item.slug)}`}
                      >
                        {text.details}
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
