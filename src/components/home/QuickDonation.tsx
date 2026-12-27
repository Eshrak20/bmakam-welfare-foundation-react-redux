
import { ArrowRight, Heart } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";
import StyledSelect from "../forms/StyledSelect";

export default function QuickDonation({ prefix }: { prefix: string }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(["home", "common"]);
  const funds = useAppSelector((state) => state.donations.data);

  const [fund, setFund] = useState("general");

  const selectedFund = funds?.some((item) => item.id === fund)
    ? fund
    : funds?.[0]?.id ?? "general";

  const fundOptions =
    funds?.map((item) => ({
      value: item.id,
      label: t(`home:${item.titleKey}`),
    })) ?? [
      {
        value: "general",
        label: t("home:donations.general.title"),
      },
    ];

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
      className="grid grid-cols-1 items-end gap-5 rounded-3xl border border-[#e3e9e1] bg-white p-5 shadow-[0_20px_60px_rgba(16,62,48,0.12)] sm:p-7 lg:grid-cols-[1.15fr_1fr_1fr_auto]"
    >
      {/* Intro */}
      <div className="flex items-start gap-4 lg:pb-2">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#103e30]/10 text-[#103e30]">
          <Heart size={23} />
        </div>

        <div>
          <h2 className="text-xl font-bold text-[#103e30]">
            {t("home:redesign.quickGive")}
          </h2>

          {/* <p className="mt-1 text-sm leading-6 text-[#66766d]">
            {t("home:redesign.quickIntro")}
          </p> */}
        </div>
      </div>

      {/* Donation category */}
      <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-[#244b3b]">
        {t("common:forms.category")}

        <input type="hidden" name="fund" value={selectedFund} />

        <StyledSelect
          ariaLabel={t("common:forms.category")}
          value={selectedFund}
          onChange={setFund}
          options={fundOptions}
        />
      </label>

      {/* Donation amount */}
      <label className="flex min-w-0 flex-col gap-2 text-sm font-semibold text-[#244b3b]">
        {t("common:forms.amount")}

        <div className="flex h-12 items-center overflow-hidden rounded-xl border border-[#dce5dc] bg-[#fafcf9] transition focus-within:border-[#103e30] focus-within:ring-2 focus-within:ring-[#103e30]/10">
          <span className="flex h-full items-center  px-4 text-sm font-bold text-[#52715e]">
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
            className="h-full w-full min-w-0 bg-transparent px-4 text-base font-semibold text-[#103e30] outline-none placeholder:font-normal placeholder:text-[#a4afa7]"
          />
        </div>
      </label>

      {/* Submit */}
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-3 rounded-xl bg-[#103e30] px-6 text-sm font-bold text-white shadow-lg shadow-[#103e30]/15 transition duration-300 hover:-translate-y-0.5 hover:bg-[#185640] hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#103e30] lg:min-w-[155px]"
      >
        {t("home:redesign.continue")}
        <ArrowRight size={17} />
      </button>
    </form>
  );
}
