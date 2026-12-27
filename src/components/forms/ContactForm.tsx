import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { submitContactMessage } from "../../features/donations/donationsSlice";
import { SubmissionField } from "./SubmissionField";
import { showSubmissionAlert } from "../../services/alerts/submissionAlert";

const initialValues = { name: "", email: "", phone: "", subject: "", message: "" };

export default function ContactForm() {
  const { t } = useTranslation("common");
  const dispatch = useAppDispatch();
  const submission = useAppSelector((state) => state.donations.contact);
  const [values, setValues] = useState(initialValues);
  const update = (field: keyof typeof values) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setValues({ ...values, [field]: event.target.value });
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const { phone, ...requiredFields } = values;
    const payload = { ...requiredFields, ...(phone.trim() ? { phone: phone.trim() } : {}) };
    void dispatch(submitContactMessage(payload)).then((action) => {
      if (submitContactMessage.fulfilled.match(action)) {
        setValues(initialValues);
        void showSubmissionAlert({
          success: true,
          message: action.payload.message,
          successTitle: "Message sent successfully",
          errorTitle: "We could not send your message",
        });
        return;
      }

      void showSubmissionAlert({
        success: false,
        message: action.payload?.message ?? "Please check the form and try again.",
        successTitle: "Message sent successfully",
        errorTitle: "We could not send your message",
      });
    });
  };

  return (
    <form onSubmit={onSubmit} className="grid gap-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <SubmissionField label={t("forms.name")} error={submission.errors.name}><input name="name" value={values.name} onChange={update("name")} className="form-input" required /></SubmissionField>
        <SubmissionField label={t("forms.email")} error={submission.errors.email}><input type="email" name="email" value={values.email} onChange={update("email")} className="form-input" required /></SubmissionField>
        <SubmissionField label={t("forms.phone")} error={submission.errors.phone}><input name="phone" value={values.phone} onChange={update("phone")} className="form-input" /></SubmissionField>
        <SubmissionField label={t("forms.subject")} error={submission.errors.subject}><input name="subject" value={values.subject} onChange={update("subject")} className="form-input" required /></SubmissionField>
      </div>
      <SubmissionField label={t("forms.message")} error={submission.errors.message}><textarea name="message" rows={5} value={values.message} onChange={update("message")} className="form-input" required /></SubmissionField>
      {submission.message && (
        <p
          role={submission.status === "failed" ? "alert" : "status"}
          className={submission.status === "failed" ? "text-sm text-destructive" : "text-sm text-primary"}
        >
          {submission.message}
        </p>
      )}
      <button type="submit" disabled={submission.status === "loading"} className="min-h-12 rounded-lg bg-primary px-6 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60 sm:w-fit">
        {submission.status === "loading" ? "…" : t("actions.submit")}
      </button>
    </form>
  );
}
