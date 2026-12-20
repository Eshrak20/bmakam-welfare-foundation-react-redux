import { HeartPulse, GraduationCap, HandHeart, Users, Leaf, Microscope, BookOpen, Heart, Stethoscope, PackageOpen, Utensils, Baby, BriefcaseBusiness, FlaskConical, Landmark, Circle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import type { DonationCategory, Initiative, Program } from "../../types";
import "./CardGrid.css";

type CardItem = Pick<Program | Initiative | DonationCategory, "id" | "titleKey" | "descriptionKey"> & {
  icon?: string;
};

interface CardGridProps {
  items?: CardItem[];
  titleKeys?: boolean;
  descriptionKeys?: boolean;
  proposed?: boolean;
}

export default function CardGrid({ items = [], titleKeys = false, descriptionKeys = false, proposed = false }: CardGridProps) {
  const { t } = useTranslation("home");
  const { lang = "en" } = useParams();
  const icons: Record<string, LucideIcon> = { HeartPulse, GraduationCap, HandHeart, Users, Leaf, Microscope, BookOpen, Heart, Stethoscope, PackageOpen, Utensils, Baby, BriefcaseBusiness, FlaskConical, Landmark };
  return (
    <div className="content-card-grid">
      {items.map((item) => {
        const Icon = icons[item.icon ?? ""] || Circle;
        const isProgram = items.some((candidate) => candidate.id === item.id && "status" in candidate && !proposed);
        const image = cardImages[item.id] || cardImages.general;
        const detailPath = isProgram ? `/${lang}/programs/${item.id}` : `/${lang}/initiatives/${item.id}`;
        return (
          <article key={item.id} className="content-card">
            <div className="content-card__media"><img src={image} alt="" loading="lazy" /><span><Icon size={23} aria-hidden="true" /></span></div>
            {proposed && <span className="content-card__status">{t("redesign.proposed")}</span>}
            <h3><Link to={detailPath}>{t(titleKeys ? item.titleKey : item.titleKey)} <span aria-hidden="true">→</span></Link></h3>
            <p>{t(descriptionKeys ? item.descriptionKey : item.descriptionKey)}</p>
          </article>
        );
      })}
    </div>
  );
}

const cardImages: Record<string, string> = {
  healthcare: "https://images.unsplash.com/photo-1655913197692-012897652d13?auto=format&fit=crop&w=1200&q=80",
  education: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1200&q=80",
  humanitarian: "https://images.unsplash.com/photo-1581579185169-3e6b5d2d8b4c?auto=format&fit=crop&w=1200&q=80",
  hr: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  environment: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1200&q=80",
  research: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  culture: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80",
  general: "https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=80",
  treatment: "https://images.unsplash.com/photo-1655913197692-012897652d13?auto=format&fit=crop&w=1200&q=80",
  hospital: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  "hr-institute": "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
  enterprise: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1200&q=80",
  "medical-city": "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1200&q=80",
  resort: "https://images.unsplash.com/photo-1658298775754-5839ffd434cc?auto=format&fit=crop&w=1200&q=80",
};
