
import { useTranslation } from "react-i18next";

import DonationSupport from "../../donations/DonationSupport";

export default function DonationSupportSection() {
  const { t } = useTranslation("common");

  return (
    <section className="home-container home-donation-support">
      <DonationSupport
        compact
        heading={t("nav.donate")}
      />
    </section>
  );
}
