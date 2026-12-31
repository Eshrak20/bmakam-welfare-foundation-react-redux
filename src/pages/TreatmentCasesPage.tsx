import { ArrowRight, Search, Stethoscope } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import RichText from "../components/rich-text/RichText";
import {
    fetchTreatmentDiseaseTypes,
    fetchTreatmentCases,
    treatmentDiseaseTypeName,
    type TreatmentCaseRecord,
    type TreatmentCaseSort,
    type TreatmentDiseaseType,
} from "../services/api/treatmentCasesApi";

const sortOptions: TreatmentCaseSort[] = ["latest", "oldest", "sort_order"];

export default function TreatmentCasesPage() {
  const { lang = "en" } = useParams();
  const isBangla = lang === "bn";
  const isArabic = lang === "ar";
  const [search, setSearch] = useState("");
  const [featured, setFeatured] = useState(false);
  const [sort, setSort] = useState<TreatmentCaseSort>("latest");
  const [diseaseTypeId, setDiseaseTypeId] = useState("");
  const [page, setPage] = useState(1);
  const [cases, setCases] = useState<TreatmentCaseRecord[]>([]);
  const [diseaseTypes, setDiseaseTypes] = useState<TreatmentDiseaseType[]>([]);
  const [lastPage, setLastPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [diseaseTypesLoading, setDiseaseTypesLoading] = useState(true);
  const [error, setError] = useState("");
  const [diseaseTypesError, setDiseaseTypesError] = useState("");
  const [reload, setReload] = useState(0);
  const [diseaseTypesReload, setDiseaseTypesReload] = useState(0);

  const labels = isBangla
    ? {
        title: "চিকিৎসা বিবরণী",
        intro: "অনুমোদিত চিকিৎসা কেস এবং সংশ্লিষ্ট চিকিৎসকদের তথ্য দেখুন। রোগীর পরিচয় গোপন রাখা হয়।",
        search: "শিরোনাম, সারাংশ বা কেস আইডি দিয়ে খুঁজুন",
        featured: "শুধু ফিচার্ড কেস",
        sort: "সাজান",
        diseaseFilter: "রোগ",
        allDiseases: "সব রোগ",
        loadingDiseaseTypes: "রোগের ধরন লোড হচ্ছে…",
        diseases: "রোগ",
        diseaseTypesError: "রোগের ধরন লোড করা যায়নি।",
        loading: "চিকিৎসা কেস লোড হচ্ছে…",
        retry: "আবার চেষ্টা করুন",
        noCases: "কোনো চিকিৎসা বিবরণী পাওয়া যায়নি।",
        error: "চিকিৎসা কেস লোড করা যায়নি।",
        caseId: "কেস আইডি",
        doctors: "চিকিৎসক",
        details: "বিস্তারিত দেখুন",
        previous: "আগের পৃষ্ঠা",
        next: "পরের পৃষ্ঠা",
        page: "পৃষ্ঠা",
      }
    : {
        title: "Published Treatment Cases",
        intro: "Explore approved treatment cases and the doctors involved. Patient identity is kept private.",
        search: "Search by title, summary or case ID",
        featured: "Featured cases only",
        sort: "Sort by",
        diseaseFilter: "Disease",
        allDiseases: "All diseases",
        loadingDiseaseTypes: "Loading diseases…",
        diseases: "Diseases",
        diseaseTypesError: "Disease filters could not be loaded.",
        loading: "Loading treatment cases…",
        retry: "Try again",
        noCases: "No published treatment cases are available.",
        error: "Treatment cases could not be loaded.",
        caseId: "Case ID",
        doctors: "doctors",
        details: "View case details",
        previous: "Previous page",
        next: "Next page",
        page: "Page",
      };
  const localizedLabels = isArabic
    ? {
        diseaseFilter: "المرض",
        allDiseases: "جميع الأمراض",
        loadingDiseaseTypes: "جارٍ تحميل الأمراض…",
        diseases: "الأمراض",
        diseaseTypesError: "تعذر تحميل خيارات الأمراض.",
      }
    : labels;

  useEffect(() => {
    let active = true;
    fetchTreatmentDiseaseTypes()
      .then((result) => {
        if (active) setDiseaseTypes(result);
      })
      .catch((requestError: unknown) => {
        if (!active) return;
        setDiseaseTypes([]);
        setDiseaseTypesError(requestError instanceof Error ? requestError.message : labels.diseaseTypesError);
      })
      .finally(() => {
        if (active) setDiseaseTypesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [diseaseTypesReload, labels.diseaseTypesError]);

  useEffect(() => {
    let active = true;
    const timer = window.setTimeout(() => {
      setLoading(true);
      setError("");
      fetchTreatmentCases({
        page,
        search,
        featured: featured ? true : undefined,
        disease_type_id: diseaseTypeId || undefined,
        sort,
        direction: sort === "latest" ? "desc" : "asc",
      })
        .then((result) => {
          if (!active) return;
          setCases(result.data);
          setLastPage(result.lastPage);
        })
        .catch((requestError: unknown) => {
          if (!active) return;
          setCases([]);
          setError(requestError instanceof Error ? requestError.message : labels.error);
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }, 250);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [diseaseTypeId, featured, labels.error, page, reload, search, sort]);

  return (
    <main className="min-h-[60vh] bg-background py-10 text-primary sm:py-14">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8 max-w-3xl">
          <span className="text-xs font-extrabold uppercase tracking-[.15em] text-warning">
            B-MAKAM Welfare Foundation
          </span>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{labels.title}</h1>
          <p className="mt-3 leading-relaxed text-muted-foreground">{labels.intro}</p>
        </header>

        <section id="treatment-case-list" aria-label={labels.title}>
          <div className="mb-5 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto] sm:items-center">
            <label className="flex min-h-11 items-center gap-2 rounded-lg border border-input px-3 text-muted-foreground">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">{labels.search}</span>
              <input
                className="min-w-0 flex-1 bg-transparent text-sm text-primary outline-none"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder={labels.search}
              />
            </label>

            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={featured}
                onChange={(event) => {
                  setFeatured(event.target.checked);
                  setPage(1);
                }}
              />
              {labels.featured}
            </label>

            <label className="flex items-center gap-2 text-sm">
              <span className="sr-only">{localizedLabels.diseaseFilter}</span>
              <select
                aria-label={localizedLabels.diseaseFilter}
                className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-primary sm:w-auto"
                value={diseaseTypeId}
                disabled={diseaseTypesLoading}
                onChange={(event) => {
                  setDiseaseTypeId(event.target.value);
                  setPage(1);
                }}
              >
                <option value="">
                  {diseaseTypesLoading ? localizedLabels.loadingDiseaseTypes : localizedLabels.allDiseases}
                </option>
                {diseaseTypes.map((diseaseType) => (
                  <option key={diseaseType.id} value={diseaseType.id}>
                    {treatmentDiseaseTypeName(diseaseType, lang)}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex items-center gap-2 text-sm">
              <span>{labels.sort}</span>
              <select
                className="min-h-11 rounded-lg border border-input bg-background px-3 text-primary"
                value={sort}
                onChange={(event) => {
                  setSort(event.target.value as TreatmentCaseSort);
                  setPage(1);
                }}
              >
                {sortOptions.map((option) => (
                  <option value={option} key={option}>
                    {option === "latest" ? (isBangla ? "সর্বশেষ" : "Latest")
                      : option === "oldest" ? (isBangla ? "পুরোনো" : "Oldest")
                        : (isBangla ? "নির্ধারিত ক্রম" : "Display order")}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {diseaseTypesError && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-900" role="alert">
              <p>{diseaseTypesError}</p>
              <button
                className="min-h-10 rounded-lg border border-red-300 bg-white px-3 font-bold"
                type="button"
                onClick={() => {
                  setDiseaseTypesLoading(true);
                  setDiseaseTypesError("");
                  setDiseaseTypesReload((value) => value + 1);
                }}
              >
                {labels.retry}
              </button>
            </div>
          )}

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
                onClick={() => setReload((value) => value + 1)}
              >
                {labels.retry}
              </button>
            </div>
          )}

          {!loading && !error && cases.length === 0 && (
            <p className="rounded-xl border border-dashed border-border p-6 text-center text-muted-foreground">
              {labels.noCases}
            </p>
          )}

          {!loading && !error && cases.length > 0 && (
            <>
              <div className="grid gap-4 md:grid-cols-2">
                {cases.map((item) => (
                  <article key={item.case_id} className="flex flex-col rounded-xl border border-border bg-card p-5">
                    <p className="font-mono text-xs font-bold tracking-wide text-warning">
                      {labels.caseId}: {item.case_id}
                    </p>
                    <h2 className="mt-2 text-xl font-bold">{item.title}</h2>
                    {(item.short_description || item.description) && (
                      <RichText
                        content={item.short_description ?? item.description ?? ""}
                        className="mt-2 flex-1 leading-relaxed text-muted-foreground [&_p]:m-0"
                      />
                    )}
                    {item.patient.disease_types.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={localizedLabels.diseases}>
                        {item.patient.disease_types.map((diseaseType) => (
                          <span
                            className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-secondary-foreground"
                            key={diseaseType.id}
                          >
                            {treatmentDiseaseTypeName(diseaseType, lang)}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                      <Stethoscope size={16} aria-hidden="true" />
                      {item.doctors.length} {labels.doctors}
                    </div>
                    <Link
                      className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 font-bold text-primary-foreground hover:bg-primary/90"
                      to={`/${lang}/treatment-cases/${encodeURIComponent(item.slug)}`}
                    >
                      {labels.details}
                      <ArrowRight size={17} aria-hidden="true" />
                    </Link>
                  </article>
                ))}
              </div>

              {lastPage > 1 && (
                <nav className="mt-7 flex items-center justify-center gap-4" aria-label="Pagination">
                  <button
                    className="min-h-11 rounded-lg border border-border px-4 disabled:opacity-50"
                    type="button"
                    disabled={page <= 1 || loading}
                    onClick={() => setPage((value) => value - 1)}
                  >
                    {labels.previous}
                  </button>
                  <span className="text-sm text-muted-foreground">
                    {labels.page} {page} / {lastPage}
                  </span>
                  <button
                    className="min-h-11 rounded-lg border border-border px-4 disabled:opacity-50"
                    type="button"
                    disabled={page >= lastPage || loading}
                    onClick={() => setPage((value) => value + 1)}
                  >
                    {labels.next}
                  </button>
                </nav>
              )}
            </>
          )}
        </section>
      </div>
    </main>
  );
}
