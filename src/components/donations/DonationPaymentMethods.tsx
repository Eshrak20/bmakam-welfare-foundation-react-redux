import { Landmark, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

export const paymentMethods = [
  { id: "bank", name: "home:redesign.bank", asset: "bank-qr.png", size: 330, number: "01700809624", Icon: Landmark },
  { id: "bkash", name: "bKash", asset: "bkash-qr.png", size: 585, number: "01700809621", Icon: Smartphone },
] as const;

export default function DonationPaymentMethods() {
  const { t } = useTranslation(["common", "home"]);

  return (
    <div className="donation-methods" aria-label={t("common:nav.donate")}>
      {paymentMethods.map(({ id, name, asset, size, number, Icon }, index) => (
        <article className="donation-method" key={id}>
          <span className="donation-method__number">{String(index + 1).padStart(2, "0")}</span>
          <Icon size={23} aria-hidden="true" />
          <h2>{id === "bank" ? t(name) : name}</h2>
          <div className="donation-qr">
            <img src={`/images/${asset}`} width={size} height={size} alt={`${id === "bank" ? t(name) : name} QR`} decoding="async" />
          </div>
          <p>{number}</p>
        </article>
      ))}
    </div>
  );
}
