import { useEffect, useMemo, useState } from "react";
import { ArrowRight, ZoomIn } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import MediaLightbox from "../components/media-showcase/MediaLightbox";
import { getMediaLightboxLabels } from "../components/media-showcase/mediaLightboxLabels";
import DetailBackButton from "../components/navigation/DetailBackButton";
import MediaPagination from "../components/media-showcase/MediaPagination";
import RichText from "../components/rich-text/RichText";
import {
  fetchSpeechesThunk,
  fetchSpeechThunk,
} from "../features/aboutSpeeches/aboutSpeechesSlice";
import type {
  SpeechSortOption,
  SpeechSpeakerType,
} from "../services/api/aboutSpeechesApi";
import type { MediaLanguage } from "../features/media/mediaTypes";

const labels = {
  en: {
    title: "Leadership Speeches",
    intro: "Read messages from the foundation's leadership.",
    speaker: "Filter by speaker",
    allSpeakers: "All leaders",
    chairman: "Chairman",
    president: "President",
    sort: "Sort speeches",
    manualOrder: "Featured order",
    latest: "Newest first",
    oldest: "Oldest first",
    loading: "Loading speeches…",
    failed: "Speeches could not be loaded.",
    empty: "There are no published speeches to display.",
    retry: "Try again",
    read: "Read speech",
    back: "Back",
    speechError: "This speech could not be loaded.",
    noImage: "No speaker photograph",
  },
  bn: {
    title: "নেতৃবৃন্দের বক্তব্য",
    intro: "ফাউন্ডেশনের নেতৃবৃন্দের বক্তব্য পড়ুন।",
    speaker: "বক্তা নির্বাচন",
    allSpeakers: "সকল নেতা",
    chairman: "চেয়ারম্যান",
    president: "সভাপতি",
    sort: "বক্তব্য সাজান",
    manualOrder: "নির্ধারিত ক্রম",
    latest: "নতুন আগে",
    oldest: "পুরোনো আগে",
    loading: "বক্তব্য লোড হচ্ছে…",
    failed: "বক্তব্যগুলো লোড করা যায়নি।",
    empty: "প্রকাশিত কোনো বক্তব্য নেই।",
    retry: "আবার চেষ্টা করুন",
    read: "বক্তব্য পড়ুন",
    back: "ফিরে যান",
    speechError: "এই বক্তব্যটি লোড করা যায়নি।",
    noImage: "বক্তার কোনো ছবি নেই",
  },
  ar: {
    title: "كلمات القيادة",
    intro: "اقرأوا رسائل قيادة المؤسسة.",
    speaker: "تصفية حسب المتحدث",
    allSpeakers: "جميع القادة",
    chairman: "رئيس مجلس الإدارة",
    president: "الرئيس",
    sort: "ترتيب الكلمات",
    manualOrder: "الترتيب المحدد",
    latest: "الأحدث أولًا",
    oldest: "الأقدم أولًا",
    loading: "جارٍ تحميل الكلمات…",
    failed: "تعذر تحميل الكلمات.",
    empty: "لا توجد كلمات منشورة للعرض.",
    retry: "إعادة المحاولة",
    read: "اقرأ الكلمة",
    back: "العودة",
    speechError: "تعذر تحميل هذه الكلمة.",
    noImage: "لا توجد صورة للمتحدث",
  },
} satisfies Record<MediaLanguage, Record<string, string>>;

function useContentLanguage(): { language: MediaLanguage; prefix: string } {
  const { lang = "en" } = useParams<{ lang: string }>();
  const language = lang === "bn" || lang === "ar" ? lang : "en";
  return { language, prefix: `/${lang}` };
}

export function SpeechesPage() {
  const { language, prefix } = useContentLanguage();
  const text = labels[language];
  const dispatch = useAppDispatch();
  const speeches = useAppSelector((state) => state.aboutSpeeches.speeches);
  const [speakerType, setSpeakerType] = useState<SpeechSpeakerType | "">("");
  const [sort, setSort] = useState<SpeechSortOption>("sort_order");
  const [page, setPage] = useState(1);
  const filters = useMemo(() => ({
    language,
    ...(speakerType ? { speakerType } : {}),
    sort,
    page,
  }), [language, speakerType, sort, page]);
  const requestKey = JSON.stringify(filters);
  const isCurrentRequest = speeches.requestKey === requestKey;

  useEffect(() => {
    dispatch(fetchSpeechesThunk(filters));
  }, [dispatch, filters]);

  const changeSpeaker = (value: SpeechSpeakerType | "") => {
    setSpeakerType(value);
    setPage(1);
  };
  const changeSort = (value: SpeechSortOption) => {
    setSort(value);
    setPage(1);
  };

  return (
    <main className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <span className="text-[.68rem] font-extrabold uppercase tracking-[.15em] text-[#b47720]">B-MAKAM</span>
          <h1 className="mb-3 mt-2 font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl">{text.title}</h1>
          <p className="max-w-3xl text-[#52635a]">{text.intro}</p>
        </header>

        <div className="mb-6 flex flex-col gap-4 rounded-xl border border-[#dfe7dd] bg-white p-4 sm:flex-row">
          <label className="grid flex-1 gap-1 text-sm font-bold text-[#103e30]">
            {text.speaker}
            <select
              value={speakerType}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "" || value === "chairman" || value === "president") changeSpeaker(value);
              }}
              className="min-h-11 appearance-auto rounded-lg border border-border bg-card px-3 font-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <option value="">{text.allSpeakers}</option>
              <option value="chairman">{text.chairman}</option>
              <option value="president">{text.president}</option>
            </select>
          </label>
          <label className="grid flex-1 gap-1 text-sm font-bold text-[#103e30]">
            {text.sort}
            <select
              value={sort}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "sort_order" || value === "latest" || value === "oldest") changeSort(value);
              }}
              className="min-h-11 appearance-auto rounded-lg border border-border bg-card px-3 font-normal text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <option value="sort_order">{text.manualOrder}</option>
              <option value="latest">{text.latest}</option>
              <option value="oldest">{text.oldest}</option>
            </select>
          </label>
        </div>

        {isCurrentRequest && speeches.status === "loading" && (
          <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>
        )}
        {isCurrentRequest && speeches.status === "failed" && (
          <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
            <p>{text.failed} {speeches.error}</p>
            <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100" onClick={() => dispatch(fetchSpeechesThunk(filters))}>{text.retry}</button>
          </div>
        )}
        {isCurrentRequest && speeches.status === "succeeded" && speeches.data.length === 0 && (
          <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.empty}</p>
        )}
        {isCurrentRequest && speeches.status === "succeeded" && speeches.data.length > 0 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {speeches.data.map((speech) => (
                <article key={speech.id} className="overflow-hidden rounded-2xl border border-[#dfe7dd] bg-white shadow-sm">
                  {speech.speaker_image
                    ? <img src={speech.speaker_image} alt={speech.speaker_name} loading="lazy" className="h-56 w-full object-cover" />
                    : <div className="grid h-56 place-items-center bg-[#e8eee8] px-4 text-center text-sm text-[#52635a]">{text.noImage}</div>}
                  <div className="grid gap-3 p-5">
                    <p className="m-0 text-sm font-bold text-[#8a6b3b]">{speech.designation}</p>
                    <p className="m-0 font-semibold text-[#183427]">{speech.speaker_name}</p>
                    <RichText content={speech.title} className="font-serif text-xl font-bold text-[#103e30] [&_p]:m-0" />
                    {speech.description && (
                      <RichText content={speech.description} className="text-sm leading-6 text-[#52635a] [&_p]:m-0" />
                    )}
                    <Link
                      to={`${prefix}/speeches/${speech.id}`}
                      className="inline-flex min-h-10 items-center gap-2 font-bold text-[#14513c] underline-offset-4 hover:text-[#b47720] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b47720]"
                    >
                      {text.read}<ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
            {speeches.meta && speeches.links && (
              <MediaPagination
                meta={speeches.meta}
                links={speeches.links}
                language={language}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}

export function SpeechDetailPage() {
  const { speechId = "" } = useParams<{ speechId: string }>();
  const { language, prefix } = useContentLanguage();
  const text = labels[language];
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const dispatch = useAppDispatch();
  const speechState = useAppSelector((state) => state.aboutSpeeches.speech);
  const requestKey = `${language}:${speechId}`;
  const isCurrentSpeech = speechState.key === requestKey;

  useEffect(() => {
    if (speechId) dispatch(fetchSpeechThunk({ id: speechId, language }));
  }, [dispatch, speechId, language]);

  const retry = () => {
    if (speechId) dispatch(fetchSpeechThunk({ id: speechId, language }));
  };

  return (
    <main className="min-h-[60vh] bg-[#faf9f5] py-7 text-[#183427] sm:py-12 lg:py-14" lang={language} dir={language === "ar" ? "rtl" : "ltr"}>
      <article className="mx-auto w-full max-w-4xl px-4 sm:px-6 lg:px-8">
        <DetailBackButton
          className="mb-6 rounded-md text-[#14513c] hover:text-[#b47720] focus-visible:outline-[#b47720]"
          fallbackPath={`${prefix}/speeches`}
        >
          {text.back}
        </DetailBackButton>
        {isCurrentSpeech && speechState.status === "loading" && (
          <p className="my-4 rounded-xl border border-[#dfe7dd] bg-white p-4 text-sm text-[#52635a]" role="status">{text.loading}</p>
        )}
        {isCurrentSpeech && speechState.status === "failed" && (
          <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-relaxed text-red-900" role="alert">
            <p>{text.speechError} {speechState.error}</p>
            <button type="button" className="mt-2 rounded-lg border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100" onClick={retry}>{text.retry}</button>
          </div>
        )}
        {isCurrentSpeech && speechState.data && (
          <>
            {speechState.data.speaker_image && (
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={speechState.data.speaker_name}
                className="group relative mb-7 block max-h-[34rem] w-full overflow-hidden rounded-2xl bg-[#e8eee8] text-start shadow-[0_20px_50px_#103e3018] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b47720]"
              >
                <img
                  src={speechState.data.speaker_image}
                  alt={speechState.data.speaker_name}
                  className="max-h-[34rem] w-full object-cover transition duration-700 group-hover:scale-[1.02]"
                />
                <span className="absolute bottom-4 end-4 grid size-11 place-items-center rounded-full bg-black/60 text-white shadow-lg">
                  <ZoomIn size={20} aria-hidden="true" />
                </span>
              </button>
            )}
            <header className="mb-8">
              <p className="mb-1 font-bold text-[#8a6b3b]">{speechState.data.designation}</p>
              <p className="mb-3 text-[#52635a]">{speechState.data.speaker_name}</p>
              <RichText content={speechState.data.title} className="font-serif text-3xl font-bold leading-tight text-[#103e30] sm:text-4xl [&_p]:m-0" />
              {speechState.data.description && (
                <RichText content={speechState.data.description} className="mt-4 text-lg leading-8 text-[#52635a] [&_p]:m-0" />
              )}
            </header>
            <RichText content={speechState.data.speech_content} className="text-base leading-8 text-[#263b30] [&_p]:mb-5 [&_p:last-child]:mb-0" />
            {speechState.data.speaker_image && (
              <MediaLightbox
                images={[{
                  id: speechState.data.id,
                  src: speechState.data.speaker_image,
                  alt: speechState.data.speaker_name,
                  caption: speechState.data.speaker_name,
                }]}
                activeIndex={lightboxIndex}
                onIndexChange={setLightboxIndex}
                onClose={() => setLightboxIndex(null)}
                labels={getMediaLightboxLabels(language)}
              />
            )}
          </>
        )}
      </article>
    </main>
  );
}
