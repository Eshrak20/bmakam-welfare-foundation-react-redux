import { HeartPulse, GraduationCap, HandHeart, Users, Leaf, Microscope, BookOpen, Heart, Stethoscope, PackageOpen, Utensils, Baby, BriefcaseBusiness, FlaskConical, Landmark, Circle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { DonationCategory, Initiative, Program } from "../../types";
import "./CardGrid.css";
import { initiativeImages, programImages } from "../../data/visuals";

type CardItem = Pick<Program | Initiative | DonationCategory, "id" | "titleKey" | "descriptionKey"> & {
  icon?: string;
};

interface CardGridProps {
  items?: CardItem[];
  titleKeys?: boolean;
  descriptionKeys?: boolean;
  proposed?: boolean;
  kind?: "program" | "initiative" | "donation";
}
export default function CardGrid({ items = [], titleKeys = false, descriptionKeys = false, proposed = false, kind }: CardGridProps) {
  const { t } = useTranslation("home");
  const { lang = "en" } = useParams();
  const icons: Record<string, LucideIcon> = { HeartPulse, GraduationCap, HandHeart, Users, Leaf, Microscope, BookOpen, Heart, Stethoscope, PackageOpen, Utensils, Baby, BriefcaseBusiness, FlaskConical, Landmark };
  return (
    <div className="content-card-grid">
      {items.map((item, index) => {
        const Icon = icons[item.icon ?? ""] || Circle;
        const cardKind = kind ?? (proposed ? "initiative" : "program");
        const image = (proposed ? initiativeImages[item.id] : programImages[item.id]) || "/images/forest.webp";
        const detailPath = cardKind === "donation"
          ? `/${lang}/donation/${item.id}`
          : cardKind === "program" ? `/${lang}/programs/${item.id}` : `/${lang}/initiatives/${item.id}`;
        return (
          <motion.div key={item.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: Math.min(index * .06, .3) }} whileHover={{ y: -7 }}>
          <Link to={detailPath} className="content-card" aria-label={`View ${t(item.titleKey)}`}>
            <div className="content-card__media"><img src={image} alt="" loading="lazy" /><span><Icon size={23} aria-hidden="true" /></span></div>
            {proposed && <span className="content-card__status">{t("redesign.proposed")}</span>}
            <h3>{t(titleKeys ? item.titleKey : item.titleKey)} <span aria-hidden="true">→</span></h3>
            <p>{t(descriptionKeys ? item.descriptionKey : item.descriptionKey)}</p>
          </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
