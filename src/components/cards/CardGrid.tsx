import { HeartPulse, GraduationCap, HandHeart, Users, Leaf, Microscope, BookOpen, Heart, Stethoscope, PackageOpen, Utensils, Baby, BriefcaseBusiness, FlaskConical, Landmark, Circle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import type { DonationCategory, Initiative, Program } from "../../types";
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
    <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2">
      {items.map((item, index) => {
        const Icon = icons[item.icon ?? ""] || Circle;
        const cardKind = kind ?? (proposed ? "initiative" : "program");
        const image = (proposed ? initiativeImages[item.id] : programImages[item.id]) || "/images/forest.webp";
        const detailPath = cardKind === "donation"
          ? `/${lang}/donation/${item.id}`
          : cardKind === "program" ? `/${lang}/programs/${item.id}` : `/${lang}/initiatives/${item.id}`;
        return (
          <motion.div key={item.id} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: Math.min(index * .06, .3) }} whileHover={{ y: -7 }}>
          <Link
            to={detailPath}
            className="group block min-w-0 overflow-hidden rounded-2xl border border-border bg-card text-card-foreground shadow-sm transition hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            aria-label={`View ${t(item.titleKey)}`}
          >
            <div className="relative h-[210px] bg-secondary sm:h-[236px]">
              <img src={image} alt="" loading="lazy" className="size-full object-cover" />
              <span className="absolute bottom-[-20px] left-[18px] grid size-[46px] place-items-center rounded-[13px] border-[3px] border-card bg-secondary text-primary">
                <Icon size={23} aria-hidden="true" />
              </span>
            </div>
            {proposed && <span className="mb-0 ml-[22px] mt-7 inline-block text-[.68rem] font-extrabold uppercase tracking-[.12em] text-warning">{t("redesign.proposed")}</span>}
            <h3 className="m-[27px_22px_0] flex items-center justify-between gap-3 text-lg leading-[1.3] text-primary">
              {t(titleKeys ? item.titleKey : item.titleKey)}
              <span className="shrink-0 text-xl text-warning transition-transform group-hover:translate-x-1 group-focus-visible:translate-x-1" aria-hidden="true">→</span>
            </h3>
            <p className="mb-[23px] ml-[22px] mr-[22px] mt-2.5 text-[.92rem] leading-[1.65] text-muted-foreground">
              {t(descriptionKeys ? item.descriptionKey : item.descriptionKey)}
            </p>
          </Link>
          </motion.div>
        );
      })}
    </div>
  );
}
