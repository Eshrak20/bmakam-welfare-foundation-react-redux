import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { submitDonation } from "../../features/donations/donationsSlice";
import { getDonationCategoryName } from "../../features/donations/donationCategoryUtils";
import { showSubmissionAlert } from "../../services/alerts/submissionAlert";
import StyledSelect from "./StyledSelect";
import { SubmissionField } from "./SubmissionField";

interface DonationFormProps { initialAmount?: string; initialCategory?: string; }
type PaymentMethod = "bank" | "bkash";
interface DonationFormValues {
  donor_name: string;
  email: string;
  phone: string;
  amount: string;
  category: string;
  payment_method: PaymentMethod;
  transaction_id: string;
  message: string;
}
const initialValues: DonationFormValues = { donor_name: "", email: "", phone: "", amount: "", category: "general", payment_method: "bank", transaction_id: "", message: "" };

export default function DonationForm({ initialAmount = "", initialCategory = "general" }: DonationFormProps) {
  const { t, i18n } = useTranslation(["home", "common"]);
  const dispatch = useAppDispatch();
  const submission = useAppSelector((state) => state.donations.donation);
  const { data: categories, status: categoriesStatus, error: categoriesError } = useAppSelector((state) => state.donations);
  const [values, setValues] = useState({ ...initialValues, amount: initialAmount, category: initialCategory });
  const selectedCategory = categories?.some((category) => category.slug === values.category)
    ? values.category
    : categories?.[0]?.slug ?? "";
  const update = (field: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues({ ...values, [field]: event.target.value });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedCategory) return;
    const { amount, donor_name, email, transaction_id, message, ...requiredFields } = values;
    void dispatch(submitDonation({
      ...requiredFields,
      category: selectedCategory,
      amount: Number(amount),
      ...(donor_name.trim() ? { donor_name: donor_name.trim() } : {}),
      ...(email.trim() ? { email: email.trim() } : {}),
      ...(transaction_id.trim() ? { transaction_id: transaction_id.trim() } : {}),
      ...(message.trim() ? { message: message.trim() } : {}),
    })).then((action) => {
      if (submitDonation.fulfilled.match(action)) {
        setValues({ ...initialValues, amount: initialAmount, category: initialCategory });
        void showSubmissionAlert({
          success: true,
          message: action.payload.message,
          successTitle: "Donation submitted successfully",
          errorTitle: "We could not submit your donation",
        });
        return;
      }

      void showSubmissionAlert({
        success: false,
        message: action.payload?.message ?? "Please check the form and try again.",
        successTitle: "Donation submitted successfully",
        errorTitle: "We could not submit your donation",
      });
    });
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <SubmissionField label="Full name" error={submission.errors.donor_name}>
          <input
            name="donor_name"
            value={values.donor_name}
            onChange={update("donor_name")}
            className="form-input"
          />
        </SubmissionField>

        <SubmissionField label="Email address" error={submission.errors.email}>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={update("email")}
            className="form-input"
          />
        </SubmissionField>

        <SubmissionField label="Phone number" error={submission.errors.phone}>
          <input
            name="phone"
            value={values.phone}
            onChange={update("phone")}
            className="form-input"
            required
          />
        </SubmissionField>

        <SubmissionField label="Donation amount" error={submission.errors.amount}>
          <input
            type="number"
            min="1"
            name="amount"
            value={values.amount}
            onChange={update("amount")}
            className="form-input"
            required
          />
        </SubmissionField>

        {/* Full-width Donation category */}
        <div className="sm:col-span-2">
          <SubmissionField label="Donation category" error={submission.errors.category}>
            <input type="hidden" name="category" value={selectedCategory} />
            <StyledSelect
              ariaLabel="Donation category"
              value={selectedCategory}
              onChange={(category) => setValues({ ...values, category })}
              disabled={categoriesStatus !== "succeeded"}
              options={(categories ?? []).map((category) => ({
                value: category.slug,
                label: getDonationCategoryName(category, i18n.resolvedLanguage ?? "en"),
              }))}
            />
            {categoriesStatus === "loading" && <p role="status" className="mt-1 text-xs text-muted-foreground">{t("common:status.loading")}</p>}
            {categoriesStatus === "failed" && <p role="alert" className="mt-1 text-xs text-destructive">{t("common:status.error")} {categoriesError}</p>}
            {categoriesStatus === "succeeded" && categories?.length === 0 && <p role="status" className="mt-1 text-xs text-muted-foreground">{t("home:redesign.noFundsAvailable")}</p>}
          </SubmissionField>
        </div>

        {/* Payment method and Transaction ID side by side */}
        <SubmissionField label="Payment method" error={submission.errors.payment_method}>
          <input type="hidden" name="payment_method" value={values.payment_method} />
          <StyledSelect
            ariaLabel="Payment method"
            value={values.payment_method}
            onChange={(payment_method) => {
              if (payment_method === "bank" || payment_method === "bkash") setValues({ ...values, payment_method });
            }}
            options={[
              { value: "bank", label: "Bank account" },
              { value: "bkash", label: "bKash" },
            ]}
          />
        </SubmissionField>

        <SubmissionField label="Transaction ID" error={submission.errors.transaction_id}>
          <input
            name="transaction_id"
            value={values.transaction_id}
            onChange={update("transaction_id")}
            className="form-input"
          />
        </SubmissionField>
      </div>
      <SubmissionField label="Message" error={submission.errors.message}><textarea name="message" rows={5} value={values.message} onChange={update("message")} className="form-input" /></SubmissionField>
      <p className="text-xs text-muted-foreground">Do not enter card numbers, CVV, PINs, passwords, or other sensitive payment data.</p>
      {submission.message && (
        <p
          role={submission.status === "failed" ? "alert" : "status"}
          className={submission.status === "failed" ? "text-sm text-destructive" : "text-sm text-primary"}
        >
          {submission.message}
        </p>
      )}
      <button type="submit" disabled={submission.status === "loading" || categoriesStatus !== "succeeded" || !selectedCategory} className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit">
        {submission.status === "loading" ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
