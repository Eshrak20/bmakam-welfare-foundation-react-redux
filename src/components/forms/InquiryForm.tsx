import type { ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { saveSubmission } from "../../services/storage/localStorage";
import type { DonationCategory, InquiryData, InquiryType } from "../../types";
import { getDonationCategoryName } from "../../features/donations/donationCategoryUtils";

interface InquiryFormProps {
  formType?: InquiryType;
  showAmount?: boolean;
  initialAmount?: string;
  initialCategory?: string;
  categories?: DonationCategory[];
}

export default function InquiryForm({
  formType = "contact", showAmount = false, initialAmount = "", initialCategory = "", categories,
}: InquiryFormProps) {
  const { t, i18n } = useTranslation(["common", "home"]);
  const schema = z.object({
    name: z.string().trim().min(1, t("common:forms.required")),
    email: z.string().email(t("common:forms.invalidEmail")),
    phone: z.string().optional(),
    subject: z.string().optional(),
    amount: z.string().regex(/^(?:[1-9]\d{0,8})?$/, t("home:redesign.invalidAmount")).optional(),
    category: z.string().optional(),
    message: z.string().trim().min(1, t("common:forms.required")),
  });
  const { register, handleSubmit, reset, formState:{errors} } = useForm<InquiryData>({
    resolver: zodResolver(schema),
    defaultValues: { amount: initialAmount, category: initialCategory },
  });
  const onSubmit = (data: InquiryData) => {
    try {
      saveSubmission(formType, data);
      toast.success(t("common:forms.success"));
      reset();
    } catch {
      toast.error(t("common:forms.error"));
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-5" noValidate>
      <p className="rounded-lg bg-warning/15 p-3 text-sm leading-6">{t("common:forms.browserOnly")}</p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={t("common:forms.name")} error={errors.name?.message}>
          <input {...register("name")} className="form-input" />
        </Field>
        <Field label={t("common:forms.email")} error={errors.email?.message}>
          <input type="email" {...register("email")} className="form-input" />
        </Field>
        <Field label={t("common:forms.phone")}><input {...register("phone")} className="form-input" /></Field>
        <Field label={t("common:forms.subject")}><input {...register("subject")} className="form-input" /></Field>
        {categories && (
          <Field label={t("common:forms.category")}>
            <select {...register("category")} className="form-input">
              <option value="">{t("home:redesign.selectCategory")}</option>
              {categories.map((category) => <option key={category.slug} value={category.slug}>{getDonationCategoryName(category, i18n.resolvedLanguage ?? "en")}</option>)}
            </select>
          </Field>
        )}
        {showAmount && (
          <Field label={t("common:forms.amount")} error={errors.amount?.message}>
            <input type="number" min="1" max="999999999" step="1" {...register("amount")} className="form-input" />
          </Field>
        )}
      </div>
      <Field label={t("common:forms.message")} error={errors.message?.message}>
        <textarea rows={5} {...register("message")} className="form-input" />
      </Field>
      <button type="submit" className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground sm:w-fit">
        {t("common:actions.submit")}
      </button>
    </form>
  );
}

function Field({ label, error, children }: { label: ReactNode; error?: string; children: ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold">
      {label}
      {children}
      {error && <span className="text-xs text-destructive">{error}</span>}
    </label>
  );
}
