import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import DonationSupport from "../components/donations/DonationSupport";
import "./donation.css";

export default function DonationPage() {
  const { t, i18n } = useTranslation(["common", "home"]);
  const items = useAppSelector((state) => state.donations.data) || [];
  const [params] = useSearchParams();
  const fund = items.find(({ id }) => id === params.get("fund"));
  const rawAmount = params.get("amount") ?? "";
  const amount = /^[1-9]\d{0,8}$/.test(rawAmount) ? rawAmount : "";

  return (
    <>
      <section className="page-intro">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1>{t("common:nav.donate")}</h1>
          <p>{t("home:redesign.paymentIntro")}</p>
          {fund && (
            <p className="donation-intro__selection">
              {t("home:redesign.selected")} · {t(`home:${fund.titleKey}`)}
              {amount && ` · ${new Intl.NumberFormat(i18n.resolvedLanguage, { style: "currency", currency: "BDT", maximumFractionDigits: 0 }).format(Number(amount))}`}
            </p>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <DonationSupport key={`${params.toString()}-${fund?.id ?? ""}`} initialAmount={amount} initialCategory={fund?.id ?? "general"} heading={t("home:redesign.inquiry")} />
      </section>
    </>
  );
}
