
import { ArrowRight, Heart } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import { getDonationCategoryName } from "../../features/donations/donationCategoryUtils";
import StyledSelect from "../forms/StyledSelect";

export default function QuickDonation({ prefix }: { prefix: string }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(["home", "common"]);
  const language = i18n.resolvedLanguage ?? "en";
  const funds = useAppSelector((state) => state.donations.data);
  const fundsStatus = useAppSelector((state) => state.donations.status);
  const fundsError = useAppSelector((state) => state.donations.error);

  const [fund, setFund] = useState("");

  const selectedFund = funds?.some((item) => item.slug === fund)
    ? fund
    : funds?.[0]?.slug ?? "";

  const fundOptions =
    funds?.map((item) => ({
      value: item.slug,
      label: getDonationCategoryName(item, language),
    })) ?? [];

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const query = new URLSearchParams({
      fund: String(data.get("fund")),
      amount: String(Number(data.get("amount"))),
    });

    navigate(`${prefix}/donation?${query}`);
  }

  return (
    <form
      action={`${prefix}/donation`}
      onSubmit={handleSubmit}
      className="grid grid-cols-1 items-end gap-5 rounded-3xl border border-border bg-card p-5 shadow-lg sm:p-7 lg:grid-cols-[1.15fr_1fr_1fr_auto]"
    >
      {/* Intro */}
      <div className="flex items-start gap-4 lg:pb-2">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <Heart size={23} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-primary">
            {t("home:redesign.quickGive")}
          </h2>

          {/* <p className="mt-1 text-sm leading-6 text-[#66766d]">
            {t("home:redesign.quickIntro")}
          </p> */}
        </div>
      </div>

      {/* Donation category */}
      <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-secondary-foreground">
        {t("common:forms.category")}

        <input type="hidden" name="fund" value={selectedFund} />

        <StyledSelect
          ariaLabel={t("common:forms.category")}
          value={selectedFund}
          onChange={setFund}
          options={fundOptions}
          disabled={fundsStatus !== "succeeded"}
        />
        {fundsStatus === "loading" && <span role="status" className="text-xs font-normal">{t("common:status.loading")}</span>}
        {fundsStatus === "failed" && <span role="alert" className="text-xs font-normal text-destructive">{t("common:status.error")} {fundsError}</span>}
        {fundsStatus === "succeeded" && fundOptions.length === 0 && <span role="status" className="text-xs font-normal">{t("home:redesign.noFundsAvailable")}</span>}
      </label>

      {/* Donation amount */}
      <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-secondary-foreground">
        {t("common:forms.amount")}

        <div className="flex h-12 items-center overflow-hidden rounded-xl border border-border bg-background transition focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/10">
          <span className="flex h-full items-center px-4 text-sm font-bold text-muted-foreground">
            {i18n.resolvedLanguage === "bn" ? "৳" : "BDT"}
          </span>

          <input
            type="number"
            name="amount"
            min="1"
            max="999999999"
            step="1"
            placeholder="500"
            defaultValue="500"
            required
            className="h-full w-full min-w-0 bg-transparent px-4 text-base font-semibold text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground"
          />
        </div>
      </label>

      {/* Submit */}
      <button
        type="submit"
        disabled={fundsStatus !== "succeeded" || !selectedFund}
        className="inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-primary px-6 text-sm font-bold text-primary-foreground shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-primary/90 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary lg:min-w-[155px]"
      >
        {t("home:redesign.continue")}
        <ArrowRight size={17} />
      </button>
    </form>
  );
}
