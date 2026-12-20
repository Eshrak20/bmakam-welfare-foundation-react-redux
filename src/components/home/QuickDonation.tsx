import { ArrowRight, Heart } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../app/hooks";

export default function QuickDonation({ prefix }: { prefix: string }) {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation(["home", "common"]);
  const funds = useAppSelector((state) => state.donations.data);

  return (
    <form action={`${prefix}/donation`} className="quick-donation" onSubmit={(event) => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      const query = new URLSearchParams({
        fund: String(data.get("fund")),
        amount: String(Number(data.get("amount"))),
      });
      navigate(`${prefix}/donation?${query}`);
    }}>
      <div className="quick-donation__intro">
        <Heart aria-hidden="true" size={21} />
        <div>
          <h2>{t("home:redesign.quickGive")}</h2>
          <p>{t("home:redesign.quickIntro")}</p>
        </div>
      </div>
      <label>
        {t("common:forms.category")}
        <select name="fund" defaultValue="general" required>
          {funds ? funds.map((fund) => (
            <option key={fund.id} value={fund.id}>{t(`home:${fund.titleKey}`)}</option>
          )) : <option value="general">{t("home:donations.general.title")}</option>}
        </select>
      </label>
      <label>
        {t("common:forms.amount")}
        <div className="quick-donation__amount">
          <span aria-hidden="true">{i18n.resolvedLanguage === "bn" ? "৳" : "BDT"}</span>
          <input type="number" name="amount" min="1" max="999999999" step="1" placeholder="500" required />
        </div>
      </label>
      <button className="home-button home-button--green">
        {t("home:redesign.continue")} <ArrowRight size={17} aria-hidden="true" />
      </button>
    </form>
  );
}
