import { ArrowRight, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  fetchTreatmentCases,
  type TreatmentCaseRecord,
} from "../../../services/api/treatmentCasesApi";
import RichText from "../../rich-text/RichText";
import HomeSectionHeading from "../HomeSectionHeading";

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

  const text = isBangla
    ? {
        title: "প্রকাশিত চিকিৎসা কেস",
        intro: "অনুমোদিত চিকিৎসা কেস দেখুন। রোগীর পরিচয় গোপন রেখে সংশ্লিষ্ট চিকিৎসকদের তথ্য প্রকাশ করা হয়।",
        viewAll: "সব কেস দেখুন",
        details: "কেসের বিস্তারিত",
        doctors: "চিকিৎসক",
        loading: "চিকিৎসা কেস লোড হচ্ছে…",
        error: "চিকিৎসা কেস লোড করা যায়নি।",
        empty: "এখনো কোনো প্রকাশিত চিকিৎসা কেস নেই।",
        retry: "আবার চেষ্টা করুন",
      }
    : {
        title: "Successful Treatments",
        intro: "Explore approved treatment cases with patient identity kept private and associated doctors acknowledged.",
        viewAll: "View all cases",
        details: "Case details",
        doctors: "doctors",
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
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((item) => (
            <article key={item.case_id} className="flex min-w-0 flex-col rounded-xl border border-border bg-card p-5 shadow-sm">
              <p className="font-mono text-xs font-bold tracking-wide text-warning">{item.case_id}</p>
              <h3 className="mt-2 text-lg font-bold text-primary">{item.title}</h3>
              {(item.short_description || item.description) && (
                <RichText
                  content={item.short_description ?? item.description ?? ""}
                  className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground [&_p]:m-0"
                />
              )}
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                <Stethoscope size={16} aria-hidden="true" />
                {item.doctors.length} {text.doctors}
              </div>
              <Link
                className="mt-4 inline-flex min-h-10 items-center gap-2 font-bold text-primary hover:text-warning hover:underline"
                to={`${prefix}/treatment-cases/${encodeURIComponent(item.slug)}`}
              >
                {text.details}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
