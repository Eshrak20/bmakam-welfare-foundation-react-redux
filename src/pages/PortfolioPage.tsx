import { motion } from "framer-motion";
import { BookOpen, ChevronDown, Globe2, Sparkles } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import "./portfolio.css";

const englishSummaries: Record<string, string> = {
  "Foundation overview": "B-MAKAM Welfare Foundation presents its identity, values, purpose and commitment to building a healthier, educated and dignified society.",
  "১. আমাদের পরিচিতি (ABOUT US)": "B-MAKAM Welfare Foundation is a nonprofit, nonpolitical, private, voluntary and charitable social-welfare organization committed to improving lives with dignity and inclusion.",
  "২. আমাদের লক্ষ্য (OUR VISION)": "Our vision is a healthy, educated, humane, inclusive and dignified global society where everyone has equal access to healthcare, education and human-resource development.",
  "৩. আমাদের মিশন (OUR MISSION)": "Our mission is to expand healthcare, education, humanitarian assistance, skills development, environmental sustainability, research and technology for underserved communities.",
  "৪. আমাদের প্রধান উন্নয়নমূলক কর্মসূচি (OUR KEY DEVELOPMENT PROGRAMS)": "Seven development programs focus on healthcare, education, humanitarian support, human-resource development, renewable energy, research and cultural heritage.",
  "৫. সাংগঠনিক বিস্তৃতি ও কার্যক্রমের আওতা": "The foundation plans to operate across Bangladesh and, subject to approvals, establish international offices and affiliated units.",
  "৬. গঠনতান্ত্রিক লক্ষ্য ও উদ্দেশ্য": "The constitutional aims cover social welfare, education, emergency relief, vocational development, knowledge centers, heritage, human rights, environmental protection and public awareness.",
  "৭. স্বাস্থ্যসেবা উন্নয়ন, প্রাকৃতিক চিকিৎসা ও চিকিৎসাবিজ্ঞান গবেষণা": "This section describes proposed healthcare development, natural medicine, preventive care, research, outreach and a specialized hospital and research institute.",
  "৮. শিক্ষাবৃত্তি ও শিক্ষার্থীদের উন্নয়ন": "The foundation plans scholarships, educational materials, mentoring, career support and research grants for talented students with financial need.",
  "৯. মানবসম্পদ উন্নয়ন ও ব্যবস্থাপনা ইনস্টিটিউট": "A proposed institute will support vocational training, employability, entrepreneurship, social inclusion and sustainable employment.",
  "১০. উদ্যোক্তা উন্নয়ন, কৃষি ও রপ্তানি উন্নয়ন": "This section covers startups, agriculture, rural products, export support, processing facilities and market expansion.",
  "১১. সমন্বিত প্রাকৃতিক চিকিৎসাব্যবস্থা ও প্রতিরোধমূলক স্বাস্থ্যসেবা": "The focus is health education, nutrition, preventive care and evidence-informed integrative healthcare.",
  "১২. সমন্বিত স্বাস্থ্যসেবা ও মেডিকেল সিটি উন্নয়ন": "The proposed concept combines specialized healthcare, research, health education, rehabilitation, professional development and agro-industry.",
  "১৩. পরিবেশগত দায়বদ্ধতা ও ভবিষ্যৎ প্রজন্ম": "Environmental protection, renewable energy and sustainable development are presented as responsibilities to health, the economy and future generations.",
  "১৪. কেন বি-মাকাম ফাউন্ডেশনকে সহযোগিতা করবেন?": "Support can help expand education, healthcare, food security, skills, self-reliance and sustainable social development.",
  "১৫. অনুদানের ক্ষেত্রসমূহ (DONATION OPPORTUNITIES)": "Donation opportunities include general welfare, healthcare, education, relief, nutrition, children, skills, research, environment and institutional development.",
  "১৬. যেভাবে আপনি সহযোগিতা করতে পারেন (HOW YOU CAN CONTRIBUTE)": "People can contribute through one-time, monthly or annual gifts, long-term support, CSR, grants, sponsorship, materials or volunteering.",
  "১৭. স্বচ্ছতা ও জবাবদিহিতা (TRANSPARENCY & ACCOUNTABILITY)": "The foundation commits to accurate accounts, designated use of donations, receipts, budgets, reporting, audits and responsible governance.",
  "১৮. আমাদের মানবিক মিশনের অংশীদার হোন": "Humanitarian development is a shared responsibility, and people can join through financial support, time, expertise and participation.",
  "১৯. তহবিল সংগ্রহ ও আর্থিক ব্যবস্থাপনা": "Funds will be raised and used in accordance with the foundation’s rules, applicable law, approvals and charitable purposes, with proper oversight.",
  "২০. প্রধান কার্যালয় ও যোগাযোগের ঠিকানা": "The head office is at 74 Sher Shah Suri Road, Mohammadpur, Dhaka, Bangladesh, with the foundation’s phone, email and website listed.",
  "২১. অনুদান ও ব্যাংকিং তথ্য": "This section provides the stated donation banking information and QR-code donation instruction.",
};

function isHeading(text: string) {
  return /^[০-৯]+\.\s/.test(text) && text.length < 110;
}

export default function PortfolioPage() {
  const [language, setLanguage] = useState<"bn" | "en">("bn");
  const [expanded, setExpanded] = useState<string | null>(null);
  const [paragraphs, setParagraphs] = useState<string[]>([]);
  useEffect(() => {
    fetch("/data/portfolio.json").then((response) => response.json()).then((data: { paragraphs?: string[] }) => setParagraphs(data.paragraphs || [])).catch(() => setParagraphs([]));
  }, []);
  const sections = useMemo(() => {
    const result: Array<{ title: string; paragraphs: string[] }> = [];
    let current: { title: string; paragraphs: string[] } | null = { title: "Foundation overview", paragraphs: [] };
    result.push(current);
    paragraphs.forEach((paragraph) => {
      if (isHeading(paragraph) && englishSummaries[paragraph]) {
        current = { title: paragraph, paragraphs: [] };
        result.push(current);
      } else if (current) {
        current.paragraphs.push(paragraph);
      }
    });
    return result;
  }, [paragraphs]);

  return (
    <div className="portfolio-page">
      <section className="portfolio-hero">
        <div className="portfolio-container">
          <span className="portfolio-eyebrow"><Sparkles size={15} /> B-MAKAM WELFARE FOUNDATION</span>
          <h1>Foundation Portfolio</h1>
          <p>বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশনের পূর্ণ পোর্টফোলিও</p>
          <div className="portfolio-language-toggle" role="group" aria-label="Portfolio language">
            <button type="button" className={language === "bn" ? "active" : ""} onClick={() => setLanguage("bn")}>বাংলা</button>
            <button type="button" className={language === "en" ? "active" : ""} onClick={() => setLanguage("en")}><Globe2 size={15} /> English</button>
          </div>
        </div>
      </section>
      <main className="portfolio-container portfolio-sections">
        {sections.map((section, index) => {
          const isOpen = expanded === section.title || (expanded === null && index < 3);
          return (
            <motion.section key={section.title} className="portfolio-section" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * .025 }}>
              <button className="portfolio-section__toggle" type="button" onClick={() => setExpanded(isOpen ? "" : section.title)} aria-expanded={isOpen}>
                <span><small>SECTION {String(index + 1).padStart(2, "0")}</small><strong>{language === "bn" ? section.title : section.title.replace(/^.*?\(([^)]+)\).*$/, "$1")}</strong></span>
                <ChevronDown className={isOpen ? "rotate" : ""} size={20} />
              </button>
              {isOpen && <div className={`portfolio-section__body ${language === "bn" ? "portfolio-bangla" : ""}`}>
                {language === "bn" ? section.paragraphs.map((paragraph, paragraphIndex) => <p key={`${section.title}-${paragraphIndex}`}>{paragraph}</p>) : <p className="portfolio-english-copy">{englishSummaries[section.title]}</p>}
              </div>}
            </motion.section>
          );
        })}
      </main>
      <div className="portfolio-source"><BookOpen size={17} /> Source: BWF - 1 - 3 - 20 clause - Bangla - Port Folio.docx</div>
    </div>
  );
}
