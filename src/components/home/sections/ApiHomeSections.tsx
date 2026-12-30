import { Fragment, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { useAppDispatch, useAppSelector } from "../../../app/hooks";
import { fetchSectionsThunk } from "../../../features/sections/sectionsSlice";
import type { SectionLanguage } from "../../../features/sections/sectionsTypes";
import DonationSupportSection from "./DonationSupportSection";
import ApiHomeSection from "./ApiHomeSection";

interface ApiHomeSectionsProps {
  language: SectionLanguage;
  prefix: string;
}

export default function ApiHomeSections({ language, prefix }: ApiHomeSectionsProps) {
  const { t } = useTranslation("common");
  const dispatch = useAppDispatch();
  const sections = useAppSelector((state) => state.sections.list);

  useEffect(() => {
    dispatch(fetchSectionsThunk());
  }, [dispatch]);

  if (sections.status === "idle" || sections.status === "loading") {
    return (
      <>
        <p className="mx-auto w-[calc(100%-32px)] py-8 text-sm text-muted-foreground sm:w-[calc(100%-48px)] lg:max-w-[1160px]" role="status">
          {t("status.loading")}
        </p>
        <DonationSupportSection />
      </>
    );
  }

  if (sections.status === "failed") {
    return (
      <>
        <div className="mx-auto my-8 w-[calc(100%-32px)] rounded-md border border-red-200 bg-red-50 p-4 text-sm text-red-900 sm:w-[calc(100%-48px)] lg:max-w-[1160px]" role="alert">
          <p>{t("status.error")} {sections.error}</p>
          <button
            type="button"
            className="mt-3 min-h-10 rounded-md border border-red-300 bg-white px-3 py-2 font-bold hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            onClick={() => dispatch(fetchSectionsThunk())}
          >
            {t("actions.retry")}
          </button>
        </div>
        <DonationSupportSection />
      </>
    );
  }

  const homeSections = (sections.data ?? []).filter((section) => section.show_on_home !== false);

  return homeSections.length === 0 ? (
    <DonationSupportSection />
  ) : (
    <>
      {homeSections.map((section, index) => (
        <Fragment key={section.id}>
          <ApiHomeSection section={section} language={language} prefix={prefix} />
          {index === 0 && <DonationSupportSection />}
        </Fragment>
      ))}
    </>
  );
}
