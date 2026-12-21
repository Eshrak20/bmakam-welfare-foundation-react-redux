import type { ReactNode } from "react";
import DonationForm from "../forms/DonationForm";
import DonationPaymentMethods from "./DonationPaymentMethods";
import DonationGuide from "./DonationGuide";
import "../../pages/donation.css";

interface DonationSupportProps {
  heading: ReactNode;
  initialAmount?: string;
  initialCategory?: string;
  compact?: boolean;
}

export default function DonationSupport({ heading, initialAmount = "", initialCategory = "general", compact = false }: DonationSupportProps) {
  return (
    <section className={`donation-support ${compact ? "donation-support--compact" : ""}`} aria-labelledby="donation-support-heading">
      <div className="donation-support__left">
        <DonationPaymentMethods />
        <DonationGuide />
      </div>
      <div className="donation-support__form rounded-xl border border-border bg-card p-5 sm:p-8">
        <h2 id="donation-support-heading" className="mb-6 text-2xl font-bold">{heading}</h2>
        <DonationForm initialAmount={initialAmount} initialCategory={initialCategory} />
      </div>
    </section>
  );
}
