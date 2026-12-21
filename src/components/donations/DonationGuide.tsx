import { CheckCircle2, ScanQrCode, Send } from "lucide-react";
import { useTranslation } from "react-i18next";

const steps = [
  { Icon: ScanQrCode, title: "guideScanTitle", text: "guideScanText" },
  { Icon: Send, title: "guideSendTitle", text: "guideSendText" },
  { Icon: CheckCircle2, title: "guideConfirmTitle", text: "guideConfirmText" },
] as const;

export default function DonationGuide() {
  const { t } = useTranslation("home");

  return (
    <aside className="donation-guide">
      <div className="donation-guide__heading">
        <div>
          <span className="donation-guide__eyebrow">{t("redesign.paymentGuideEyebrow")}</span>
          <h3>{t("redesign.paymentGuide")}</h3>
        </div>
        <CheckCircle2 size={22} aria-hidden="true" />
      </div>
      <ol className="donation-guide__steps">
        {steps.map(({ Icon, title, text }, index) => (
          <li key={title}>
            <span className="donation-guide__icon"><Icon size={18} aria-hidden="true" /></span>
            <span><strong>{index + 1}. {t(`redesign.${title}`)}</strong><small>{t(`redesign.${text}`)}</small></span>
          </li>
        ))}
      </ol>
    </aside>
  );
}
