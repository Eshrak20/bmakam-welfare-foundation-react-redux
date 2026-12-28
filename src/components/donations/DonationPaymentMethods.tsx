import { Landmark, Smartphone } from "lucide-react";
import { useTranslation } from "react-i18next";

export const paymentMethods = [
  { id: "bank", name: "home:redesign.bank", asset: "bank-qr.png", size: 330, number: "01700809624", Icon: Landmark },
  { id: "bkash", name: "bKash", asset: "bkash-qr.png", size: 585, number: "01700809621", Icon: Smartphone },
] as const;

export default function DonationPaymentMethods() {
  const { t } = useTranslation(["common", "home"]);

  return (
    <div className="grid h-full grid-cols-1 grid-rows-2 gap-4" aria-label={t("common:nav.donate")}>
      {paymentMethods.map(({ id, name, asset, size, number, Icon }, index) => (
        <article className="relative grid min-w-0 justify-items-center gap-[7px] rounded-2xl border border-border bg-gradient-to-br from-card to-background p-[18px] text-primary shadow-sm transition hover:-translate-y-[3px] hover:border-primary/40 hover:shadow-md" key={id}>
          <span className="absolute left-4 top-4 grid size-[34px] place-items-center rounded-full bg-secondary text-secondary-foreground text-[.78rem] font-extrabold">{String(index + 1).padStart(2, "0")}</span>
          <Icon size={23} aria-hidden="true" />
          <h2 className="whitespace-nowrap text-[clamp(1.25rem,2.5vw,1.75rem)] font-bold">{id === "bank" ? t(name) : name}</h2>
          <div className="my-[5px] w-[min(220px,100%)] rounded-[14px] border border-border bg-card p-2 shadow-sm">
            <img className="h-auto w-full" src={`/images/${asset}`} width={size} height={size} alt={`${id === "bank" ? t(name) : name} QR`} decoding="async" />
          </div>
          <p className="font-bold tabular-nums">{number}</p>
        </article>
      ))}
    </div>
  );
}
