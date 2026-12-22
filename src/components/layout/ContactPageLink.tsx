import { MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

export default function ContactPageLink({ className = "" }: { className?: string }) {
  const { lang = "en" } = useParams();
  const { t } = useTranslation("common");
  return <Link to={`/${lang}/#contact`} className={className}><MessageCircle size={16} aria-hidden="true" />{t("nav.contact")}</Link>;
}
