import type { ReactNode } from "react";
import DonationForm from "../forms/DonationForm";
import DonationPaymentMethods from "./DonationPaymentMethods";

interface DonationSupportProps {
  heading: ReactNode;
  initialAmount?: string;
  initialCategory?: string;
  compact?: boolean;
}

export default function DonationSupport({ heading, initialAmount = "", initialCategory = "general", compact = false }: DonationSupportProps) {
  return (
    <section id="donation-support" className={`grid gap-7 min-[900px]:grid-cols-[minmax(0,.95fr)_minmax(0,1.05fr)] min-[900px]:items-stretch ${compact ? "py-10" : ""}`} aria-labelledby="donation-support-heading">
      <div className="grid min-h-full content-stretch gap-[18px]">
        <DonationPaymentMethods />
      </div>
      <div className="w-full max-w-3xl rounded-xl border border-border bg-card p-5 sm:p-8 min-[900px]:w-full">
        <h2 id="donation-support-heading" className="mb-6 text-2xl font-bold">{heading}</h2>
        <DonationForm initialAmount={initialAmount} initialCategory={initialCategory} />
      </div>
    </section>
  );
}
