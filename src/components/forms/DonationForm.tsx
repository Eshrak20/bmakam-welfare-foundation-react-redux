import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { submitDonation } from "../../features/donations/donationsSlice";
import { showSubmissionAlert } from "../../services/alerts/submissionAlert";
import type { DonationCategory } from "../../types";
import StyledSelect from "./StyledSelect";
import { SubmissionField } from "./SubmissionField";

interface DonationFormProps { initialAmount?: string; initialCategory?: string; }
const initialValues = { donor_name: "", email: "", phone: "", amount: "", category: "general", payment_method: "", transaction_id: "", message: "" };

export default function DonationForm({ initialAmount = "", initialCategory = "general" }: DonationFormProps) {
  const { t } = useTranslation(["home"]);
  const dispatch = useAppDispatch();
  const submission = useAppSelector((state) => state.donations.donation);
  const categories = useAppSelector((state) => state.donations.data) || [];
  const [values, setValues] = useState({ ...initialValues, amount: initialAmount, category: initialCategory });
  const update = (field: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setValues({ ...values, [field]: event.target.value });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { amount, donor_name, email, transaction_id, message, ...requiredFields } = values;
    void dispatch(submitDonation({
      ...requiredFields,
      amount: Number(amount),
      ...(donor_name.trim() ? { donor_name: donor_name.trim() } : {}),
      ...(email.trim() ? { email: email.trim() } : {}),
      ...(transaction_id.trim() ? { transaction_id: transaction_id.trim() } : {}),
      ...(message.trim() ? { message: message.trim() } : {}),
    })).then((action) => {
      const success = submitDonation.fulfilled.match(action);
      if (success) setValues({ ...initialValues, amount: initialAmount, category: initialCategory });
      const failureMessage = action.payload && typeof action.payload === "object" && "message" in action.payload && typeof action.payload.message === "string"
        ? action.payload.message
        : "Please check the form and try again.";
      void showSubmissionAlert({
        success,
        message: success ? action.payload.message : failureMessage,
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
            <input type="hidden" name="category" value={values.category} />
            <StyledSelect
              ariaLabel="Donation category"
              value={values.category}
              onChange={(category) => setValues({ ...values, category })}
              options={(categories.length
                ? categories
                : [{ id: "general", titleKey: "donations.general.title" } as DonationCategory]
              ).map(({ id, titleKey }) => ({
                value: id,
                label: t(`home:${titleKey}`),
              }))}
            />
          </SubmissionField>
        </div>

        {/* Payment method and Transaction ID side by side */}
        <SubmissionField label="Payment method" error={submission.errors.payment_method}>
          <input type="hidden" name="payment_method" value={values.payment_method} />
          <StyledSelect
            ariaLabel="Payment method"
            value={values.payment_method}
            onChange={(payment_method) => setValues({ ...values, payment_method })}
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
      <button type="submit" disabled={submission.status === "loading"} className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit">
        {submission.status === "loading" ? "Submitting…" : "Submit"}
      </button>
    </form>
  );
}
