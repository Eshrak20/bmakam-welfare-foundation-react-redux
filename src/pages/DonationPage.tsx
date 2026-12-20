import { Landmark, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router-dom";
import { useAppSelector } from "../app/hooks";
import CardGrid from "../components/cards/CardGrid";
import InquiryForm from "../components/forms/InquiryForm";
import "./donation.css";

const paymentMethods = [
  { id: "bank", name: "home:redesign.bank", asset: "bank-qr.png", size: 330, number: "01700809624", Icon: Landmark },
  { id: "bkash", name: "bKash", asset: "bkash-qr.png", size: 585, number: "01700809621", Icon: Smartphone },
];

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
        <div className="donation-methods">
          {paymentMethods.map(({ id, name, asset, size, number, Icon }) => (
            <article className="donation-method" key={id}>
              <Icon size={23} aria-hidden="true" />
              <h2>{id === "bank" ? t(name) : name}</h2>
              <div className="donation-qr">
                <img src={`/images/${asset}`} width={size} height={size} alt={`${id === "bank" ? t(name) : name} QR`} decoding="async" />
              </div>
              <p>{number}</p>
            </article>
          ))}
        </div>
        <h2 className="mt-12 mb-5 text-2xl font-bold">{t("home:sections.donations")}</h2>
        <CardGrid items={items} />
        <div className="mt-10 max-w-3xl rounded-xl border border-border bg-card p-5 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold">{t("home:redesign.inquiry")}</h2>
          <InquiryForm key={`${params.toString()}-${fund?.id ?? ""}`} formType="donation" showAmount
            initialAmount={amount} initialCategory={fund?.id} categories={items} />
        </div>
      </section>
    </>
  );
}
