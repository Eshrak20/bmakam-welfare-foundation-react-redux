import { ArrowLeft, ArrowRight, CalendarDays, ChevronLeft, ChevronRight, FileText, HeartPulse, Image, Search, ShieldAlert, UserRound } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import type { Initiative, Program } from "../types";
import "./detail-pages.css";

const programRanges: Record<string, [string, string]> = {
  healthcare: ["A. স্বাস্থ্য ও সুস্থতা উন্নয়ন", "B. সবার জন্য শিক্ষা"],
  education: ["B. সবার জন্য শিক্ষা", "C. মানবিক ও দাতব্য সহায়তা"],
  humanitarian: ["C. মানবিক ও দাতব্য সহায়তা", "D. মানবসম্পদ উন্নয়ন"],
  hr: ["D. মানবসম্পদ উন্নয়ন", "E. পরিবেশ ও নবায়নযোগ্য জ্বালানি"],
  environment: ["E. পরিবেশ ও নবায়নযোগ্য জ্বালানি", "F. গবেষণা, বিজ্ঞান ও প্রযুক্তি"],
  research: ["F. গবেষণা, বিজ্ঞান ও প্রযুক্তি", "G. ইসলামি শিক্ষা ও সাংস্কৃতিক ঐতিহ্য"],
  culture: ["G. ইসলামি শিক্ষা ও সাংস্কৃতিক ঐতিহ্য", "৫. সাংগঠনিক বিস্তৃতি ও কার্যক্রমের আওতা"],
};

const initiativeRanges: Record<string, [string, string]> = {
  treatment: ["A. বি-মাকাম ন্যাচারাল স্পেশালাইজড ট্রিটমেন্ট সেন্টার", "B. স্বাস্থ্যসেবা ও চিকিৎসা কার্যক্রম সম্প্রসারণ"],
  hospital: ["C. বি-মাকাম ন্যাচারাল স্পেশালাইজড হসপিটাল অ্যান্ড রিসার্চ ইনস্টিটিউট", "৮. শিক্ষাবৃত্তি ও শিক্ষার্থীদের উন্নয়ন"],
  "hr-institute": ["৯. মানবসম্পদ উন্নয়ন ও ব্যবস্থাপনা ইনস্টিটিউট", "১০. উদ্যোক্তা উন্নয়ন, কৃষি ও রপ্তানি উন্নয়ন"],
  enterprise: ["১০. উদ্যোক্তা উন্নয়ন, কৃষি ও রপ্তানি উন্নয়ন", "১১. সমন্বিত প্রাকৃতিক চিকিৎসাব্যবস্থা ও প্রতিরোধমূলক স্বাস্থ্যসেবা"],
  "medical-city": ["A. বি-মাকাম মেডিকেল সিটি", "B. কর্মসংস্থান ও পেশাগত উন্নয়ন"],
  resort: ["C. বি-মাকাম রিসোর্ট অ্যান্ড এগ্রো ইন্ডাস্ট্রি", "১৩. পরিবেশগত দায়বদ্ধতা ও ভবিষ্যৎ প্রজন্ম"],
};

const detailImages: Record<string, string> = {
  healthcare: "https://images.unsplash.com/photo-1655913197692-012897652d13?auto=format&fit=crop&w=1600&q=82",
  education: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1600&q=82",
  humanitarian: "https://images.unsplash.com/photo-1581579185169-3e6b5d2d8b4c?auto=format&fit=crop&w=1600&q=82",
  hr: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=82",
  environment: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1600&q=82",
  research: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=82",
  culture: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1600&q=82",
  treatment: "https://images.unsplash.com/photo-1655913197692-012897652d13?auto=format&fit=crop&w=1600&q=82",
  hospital: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=82",
  "hr-institute": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1600&q=82",
  enterprise: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1600&q=82",
  "medical-city": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1600&q=82",
  resort: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1600&q=82",
};

const englishDetails: Record<string, { title: string; overview: string }> = {
  healthcare: { title: "Healthcare & Wellness", overview: "Expanding access to preventive, community-based and professionally guided healthcare, wellness education and health research." },
  education: { title: "Education for All", overview: "Creating inclusive learning opportunities through scholarships, materials, mentoring, libraries, research and career guidance." },
  humanitarian: { title: "Humanitarian & Charitable Support", overview: "Supporting people and families facing hardship through relief, food, essential supplies and community-led poverty reduction." },
  hr: { title: "Human Resource Development", overview: "Building skills, employability, entrepreneurship and economic self-reliance through vocational and professional development." },
  environment: { title: "Environment & Renewable Energy", overview: "Advancing conservation, climate awareness, renewable energy, low-carbon development and sustainable lifestyles." },
  research: { title: "Research, Science & Technology", overview: "Supporting research institutions, scientific learning, innovation, laboratories, scholarships and knowledge exchange." },
  culture: { title: "Islamic Education & Cultural Heritage", overview: "Preserving religious learning, historical documents, literature and cultural heritage through education and research." },
  treatment: { title: "B-MAKAM Natural Specialized Treatment Centre", overview: "A proposed specialized healthcare initiative covering integrative care, prevention, nutrition, lifestyle management and supportive services." },
  hospital: { title: "B-MAKAM Natural Specialized Hospital & Research Institute", overview: "A proposed healthcare and research institution focused on cancer, cardiovascular health, kidney health, prevention, nutrition and public-health research." },
  "hr-institute": { title: "Human Resource Development & Management Institute", overview: "A proposed institute for vocational training, employability, entrepreneurship, social inclusion and sustainable employment." },
  enterprise: { title: "Entrepreneurship, Agriculture & Export Development", overview: "Supporting startups, agriculture, rural products, processing, export infrastructure and market access." },
  "medical-city": { title: "B-MAKAM Medical City", overview: "A proposed integrated healthcare development concept combining specialized care, research, health education, prevention and rehabilitation." },
  resort: { title: "B-MAKAM Resort & Agro Industry", overview: "A proposed resort and agro-industry initiative combining wellness tourism, sustainable agriculture, natural food, research and rural employment." },
};

type PatientRecord = {
  id: string;
  name: string;
  nameBn: string;
  age: number;
  gender: string;
  genderBn: string;
  condition: string;
  conditionBn: string;
  status: string;
  statusBn: string;
  lastVisit: string;
  carePlan: string;
  carePlanBn: string;
  progress: string;
  progressBn: string;
  folder: string;
  reportPhotos: string[];
};

function generatePatientId() {
  const randomPart = typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID().slice(0, 8).toUpperCase()
    : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `BWF-${randomPart}`;
}

type PatientSource = Omit<PatientRecord, "id" | "reportPhotos"> & { photos: string[] };

function createPatients(profiles: PatientSource[]): PatientRecord[] {
  return profiles.map((profile) => ({
    ...profile,
    id: generatePatientId(),
    reportPhotos: profile.photos,
  }));
}

function PatientDirectory() {
  const [patients, setPatients] = useState<PatientRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const { lang = "en" } = useParams();
  const isBangla = lang === "bn";
  useEffect(() => {
    fetch("/data/patients.json")
      .then((response) => response.json() as Promise<PatientSource[]>)
      .then((data) => {
        const records = createPatients(data);
        setPatients(records);
        setSelectedId(records[0]?.id ?? "");
      })
      .catch(() => setPatients([]))
      .finally(() => setLoading(false));
  }, []);
  const filteredPatients = useMemo(() => patients.filter((patient) => `${patient.id} ${patient.name} ${patient.nameBn} ${patient.condition} ${patient.conditionBn}`.toLowerCase().includes(query.toLowerCase())), [patients, query]);
  const selectedPatient = filteredPatients.find((patient) => patient.id === selectedId) ?? (query ? filteredPatients[0] : patients[0]);
  const photoCount = selectedPatient?.reportPhotos.length ?? 0;
  const activePhotoIndex = photoCount > 0 ? selectedPhotoIndex % photoCount : 0;
  const activePhoto = selectedPatient?.reportPhotos[activePhotoIndex];
  useEffect(() => setSelectedPhotoIndex(0), [selectedPatient?.id]);
  const text = isBangla ? {
    eyebrow: "রোগীর তথ্য ও প্রতিবেদন",
    title: "রোগীর বিবরণ",
    intro: "রোগীর আইডি দিয়ে অনুসন্ধান করুন অথবা চিকিৎসার সারাংশ ও প্রতিবেদন দেখতে রোগী নির্বাচন করুন।",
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
    noPhotos: "এই রোগীর জন্য এখনো কোনো প্রতিবেদন ছবি যোগ করা হয়নি।",
    noMatch: "এই অনুসন্ধানের সাথে কোনো রোগী মেলেনি। অন্য আইডি চেষ্টা করুন।",
    previous: "আগের প্রতিবেদন ছবি",
    next: "পরের প্রতিবেদন ছবি",
    open: "প্রতিবেদন ছবি পূর্ণ আকারে খুলুন",
    photoOf: "এর মধ্যে",
  } : {
    eyebrow: "Patient information & reports",
    title: "Patient Details",
    intro: "Search by patient ID or choose a patient to view their care summary and report photos.",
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
    noMatch: "No patient matches this search. Try another patient ID.",
    previous: "Previous report photo",
    next: "Next report photo",
    open: "Open full-size report photo",
    photoOf: "of",
  };

  return <section className="patient-directory" aria-labelledby="patient-directory-title">
    <div className="patient-directory__intro">
      <div className="patient-directory__icon"><ShieldAlert size={21} /></div>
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
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={text.search} />
      </label>
      <label className="patient-select">
        <span className="sr-only">Select patient ID</span>
        <select value={selectedPatient?.id ?? ""} onChange={(event) => setSelectedId(event.target.value)} disabled={filteredPatients.length === 0}>
          {filteredPatients.length === 0 ? <option>{text.noPatients}</option> : filteredPatients.map((patient) => <option key={patient.id} value={patient.id}>{patient.id} · {isBangla ? patient.nameBn : patient.name}</option>)}
        </select>
      </label>
    </div>

    {loading ? <div className="patient-empty">{text.loading}</div> : selectedPatient ? <>
      <div className="patient-profile">
        <div className="patient-profile__heading"><div className="patient-avatar"><UserRound size={24} /></div><div><span className="patient-id">{selectedPatient.id}</span><h3>{isBangla ? selectedPatient.nameBn : selectedPatient.name}</h3><p>{isBangla ? selectedPatient.conditionBn : selectedPatient.condition}</p></div><span className="patient-status">{isBangla ? selectedPatient.statusBn : selectedPatient.status}</span></div>
        <div className="patient-metrics">
          <span><strong>{text.age}</strong>{selectedPatient.age} {isBangla ? "বছর" : "years"}</span>
          <span><strong>{text.gender}</strong>{isBangla ? selectedPatient.genderBn : selectedPatient.gender}</span>
          <span><strong>{text.lastVisit}</strong>{selectedPatient.lastVisit}</span>
          <span><strong>{text.recordType}</strong>{text.careReport}</span>
        </div>
      </div>
      <div className="patient-report">
        <div className="patient-report__copy"><span className="detail-label"><FileText size={14} /> {text.detailedReport}</span><h3>{text.summary}</h3><p><strong>{text.carePlan}</strong> {isBangla ? selectedPatient.carePlanBn : selectedPatient.carePlan}</p><p><strong>{text.progress}</strong> {isBangla ? selectedPatient.progressBn : selectedPatient.progress}</p><p className="patient-report__note"><CalendarDays size={15} /> {text.updated} {selectedPatient.lastVisit}</p></div>
        <div className="patient-report__gallery"><div className="patient-report__gallery-title"><span><Image size={17} /> {text.gallery}</span><small>{selectedPatient.reportPhotos.length} {text.photos}</small></div>{activePhoto ? <><div className="patient-slideshow"><a className="patient-slideshow__image" href={`/images/patient/${selectedPatient.folder}/${activePhoto}`} target="_blank" rel="noreferrer" aria-label={text.open}><img src={`/images/patient/${selectedPatient.folder}/${activePhoto}`} alt={`${selectedPatient.id} ${text.gallery} ${activePhotoIndex + 1}`} /></a><button type="button" className="patient-slideshow__control patient-slideshow__control--previous" onClick={() => setSelectedPhotoIndex((index) => (index - 1 + photoCount) % photoCount)} aria-label={text.previous}><ChevronLeft size={21} /></button><button type="button" className="patient-slideshow__control patient-slideshow__control--next" onClick={() => setSelectedPhotoIndex((index) => (index + 1) % photoCount)} aria-label={text.next}><ChevronRight size={21} /></button><span className="patient-slideshow__counter">{activePhotoIndex + 1} {text.photoOf} {photoCount}</span></div><div className="patient-photo-thumbnails">{selectedPatient.reportPhotos.map((photo, index) => { const imagePath = `/images/patient/${selectedPatient.folder}/${photo}`; return <button type="button" key={photo} className={index === activePhotoIndex ? "active" : ""} onClick={() => setSelectedPhotoIndex(index)} aria-label={`${text.gallery} ${index + 1}`}><img src={imagePath} alt="" loading="lazy" /></button>; })}</div></> : <div className="patient-gallery-empty">{text.noPhotos}</div>}</div>
      </div>
    </> : <div className="patient-empty">{text.noMatch}</div>}
  </section>;
}

function usePortfolioParagraphs() {
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  useEffect(() => { fetch("/data/portfolio.json").then((response) => response.json()).then((data: { paragraphs?: string[] }) => setParagraphs(data.paragraphs || [])).catch(() => setParagraphs([])); }, []);
  return paragraphs;
}

function sliceContent(paragraphs: string[], range?: [string, string]) {
  if (!range) return [];
  const start = paragraphs.findIndex((paragraph) => paragraph === range[0]);
  const end = paragraphs.findIndex((paragraph, index) => index > start && paragraph === range[1]);
  return paragraphs.slice(start < 0 ? 0 : start, end < 0 ? undefined : end);
}

function DetailLayout({ item, content, isHealthcare, kind }: { item: Program | Initiative; content: string[]; isHealthcare: boolean; kind: "program" | "initiative" }) {
  const id = item.id;
  const detail = englishDetails[id];
  const { lang = "en" } = useParams();
  const prefix = `/${lang}`;
  const isBangla = lang === "bn";
  return <div className="detail-page"><div className="detail-container">
    <Link className="detail-back" to={prefix}><ArrowLeft size={16} /> Back to home</Link>
    <motion.header className="detail-header" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}>
      <div className="detail-cover" style={{ backgroundImage: `url(${detailImages[id]})` }} aria-hidden="true" />
      <div className="detail-header__icon"><HeartPulse size={34} /></div>
      <span className="detail-eyebrow">{kind === "program" ? "B-MAKAM PROGRAM" : "B-MAKAM INITIATIVE"}</span>
      <h1>{detail?.title ?? item.titleKey}</h1>
      <p>{detail?.overview ?? "A detailed B-MAKAM Welfare Foundation initiative."}</p>
    </motion.header>
    <article className={`detail-card ${isBangla ? "detail-card--bangla" : "detail-card--english"}`}>
      <span className="detail-label">{isBangla ? "বাংলা • মূল নথির কনটেন্ট" : "English details"}</span>
      {isBangla ? content.map((paragraph, index) => <p key={`${id}-${index}`}>{paragraph}</p>) : <><h2>{detail?.title ?? "B-MAKAM Welfare Foundation"}</h2><p>{detail?.overview}</p><p>Implementation is subject to qualified professionals, applicable law, evidence-based standards and relevant regulatory approvals.</p></>}
    </article>
    {isHealthcare && <PatientDirectory />}
    <Link className="detail-donate" to={`${prefix}/donation`}>Support this work <ArrowRight size={17} /></Link>
  </div></div>;
}

export function ProgramDetailPage() {
  const { programId } = useParams();
  const item = (useAppSelector((state) => state.programs.data) || []).find((program) => program.id === programId);
  const paragraphs = usePortfolioParagraphs();
  if (!item) return <DetailFallback />;
  return <DetailLayout item={item} content={sliceContent(paragraphs, programRanges[item.id])} isHealthcare={item.id === "healthcare"} kind="program" />;
}

export function InitiativeDetailPage() {
  const { initiativeId } = useParams();
  const item = (useAppSelector((state) => state.initiatives.data) || []).find((initiative) => initiative.id === initiativeId);
  const paragraphs = usePortfolioParagraphs();
  if (!item) return <DetailFallback />;
  return <DetailLayout item={item} content={sliceContent(paragraphs, initiativeRanges[item.id])} isHealthcare={false} kind="initiative" />;
}

function DetailFallback() { return <div className="detail-container detail-fallback"><h1>Details not found</h1><Link to="/en">Return home</Link></div>; }
