
import { useTranslation } from "react-i18next";

import DonationSupport from "../../donations/DonationSupport";

export default function DonationSupportSection() {
  const { t } = useTranslation("common");

  return (
    <section className="mx-auto w-[calc(100%-32px)] pb-8 sm:w-[calc(100%-48px)] lg:max-w-[1160px]">
      <DonationSupport
        compact
        heading={t("nav.donate")}
      />
    </section>
  );
}
