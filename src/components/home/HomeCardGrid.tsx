import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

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
    <div className="home-card-grid">
      {cards.map(({ id, to, image, Icon, title, description, action }) => (
        <motion.article
          className="campaign-card"
          key={id}
          whileHover={{ y: -9, scale: 1.015 }}
          whileTap={{ scale: .985 }}
          transition={{ type: "spring", stiffness: 320, damping: 24 }}
        >
          <div className="campaign-card__media">
            <img src={image} alt="" loading="lazy" />
            <span aria-hidden="true"><Icon size={42} strokeWidth={1.5} /></span>
          </div>
          <div className="campaign-card__body">
            <span className="campaign-card__icon"><Icon size={20} aria-hidden="true" /></span>
            <h3 className="line-clamp-2">{title}</h3>

            <p className="line-clamp-3">{description}</p>
            <span className="campaign-card__link">{action} <ArrowRight size={16} aria-hidden="true" /></span>
          </div>
          <Link className="campaign-card__overlay-link" to={to} aria-label={`${action}: ${title}`} />
        </motion.article>
      ))}
    </div>
  );
}
