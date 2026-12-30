import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import RichText from "../rich-text/RichText";

export interface HomeCardItem {
  id: string;
  to: string;
  image: string;
  Icon: LucideIcon;
  title: string;
  description: string;
  action: string;
}

export default function HomeCardGrid({ cards }: { cards: HomeCardItem[] }) {
  return (
    <div className="grid grid-cols-1 gap-[22px] min-[551px]:grid-cols-2 min-[781px]:grid-cols-3">
      {cards.map(({ id, to, image, Icon, title, description, action }) => (
        <motion.article
          className="group relative flex h-[460px] min-h-0 flex-col overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,background,box-shadow] duration-300 hover:border-primary/40 hover:bg-secondary/40 hover:shadow-xl max-[550px]:h-auto max-[550px]:min-h-[430px]"
          key={id}
          whileHover={{ y: -9, scale: 1.015 }}
          whileTap={{ scale: .985 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <div className="relative min-h-0 flex-[1_1_50%] overflow-hidden bg-primary-dark max-[550px]:min-h-[220px]">
            <img className="block h-full w-full object-cover transition-[transform,filter] duration-[650ms] ease-out group-hover:scale-[1.07] group-hover:saturate-110" src={image} alt="" loading="lazy" />
            <span className="absolute left-[18px] top-[18px] z-[1] grid size-[68px] place-items-center rounded-[17px] border border-white/50 bg-white/15 text-white shadow-lg backdrop-blur-md" aria-hidden="true"><Icon size={42} strokeWidth={1.5} /></span>
          </div>
          <div className="flex min-h-0 flex-[1_1_50%] flex-col items-start px-[21px] pb-6">
            <span className="relative mt-[-25px] grid size-[50px] place-items-center rounded-[14px] border-[3px] border-card bg-secondary text-secondary-foreground"><Icon size={20} aria-hidden="true" /></span>
            <h3 className="mt-3 line-clamp-2 text-[1.2rem] font-bold leading-[1.3] text-primary">{title}</h3>

            <RichText
              content={description}
              className="my-2 mb-[18px] line-clamp-3 min-h-[52px] text-[.95rem] leading-[1.65] text-muted-foreground [&_p]:m-0"
            />
            <span className="mt-auto inline-flex min-h-11 items-center gap-2 text-[.86rem] font-extrabold text-primary group-hover:[&_svg]:translate-x-1 [&_svg]:transition-transform">{action} <ArrowRight size={16} aria-hidden="true" /></span>
          </div>
          <Link className="absolute inset-0 z-[2] rounded-[inherit] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent" to={to} aria-label={`${action}: ${title}`} />
        </motion.article>
      ))}
    </div>
  );
}
