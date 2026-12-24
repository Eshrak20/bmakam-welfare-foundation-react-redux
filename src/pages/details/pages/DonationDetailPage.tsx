
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  CircleDollarSign,
  HandHeart,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, useParams } from "react-router-dom";

import { useAppSelector } from "../../../app/hooks";

import type { DonationCategory } from "../../../types";

import { campaignImages } from "../../../data/visuals";

import DetailFallback from "../components/DetailFallback";

export default function DonationDetailPage() {
  const { fundId, lang = "en" } = useParams();

  const { t } = useTranslation(["home", "common"]);

  const item = (
    useAppSelector((state) => state.donations.data) || []
  ).find(
    (fund) => fund.id === fundId,
  ) as DonationCategory | undefined;

  if (!item) return <DetailFallback />;

  const isBangla = lang === "bn";

  const title = t(`home:${item.titleKey}`);
  const description = t(`home:${item.descriptionKey}`);

  const image =
    campaignImages[item.id] || "/images/forest.webp";

  const supportReasonsValue = isBangla
    ? []
    : t("home:portfolio.supportReasons", {
        returnObjects: true,
      });

  const supportReasons = Array.isArray(supportReasonsValue)
    ? supportReasonsValue.filter(
        (reason): reason is string =>
          typeof reason === "string",
      )
    : [];

  const accountability = isBangla
    ? ""
    : t(
        "home:portfolio.transparencyAccountability.description",
      );

  const accountabilityPracticesValue = isBangla
    ? []
    : t(
        "home:portfolio.transparencyAccountability.practices",
        { returnObjects: true },
      );

  const accountabilityPractices = Array.isArray(
    accountabilityPracticesValue,
  )
    ? accountabilityPracticesValue.filter(
        (practice): practice is string =>
          typeof practice === "string",
      )
    : [];

  return (
    <div className="detail-page">
      <div className="detail-container">
        <Link
          className="detail-back"
          to={`/${lang}/#support`}
        >
          <ArrowLeft size={16} />

          {isBangla
            ? "সহায়তা বিভাগে ফিরে যান"
            : "Back to Why Support Us"}
        </Link>

        <motion.header
          className="detail-header detail-header--split"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="detail-header__copy">
            <div className="detail-header__icon">
              <HandHeart size={34} />
            </div>

            <span className="detail-eyebrow">
              {isBangla
                ? "বি-মাকাম সহায়তা তহবিল"
                : "B-MAKAM SUPPORT FUND"}
            </span>

            <h1>{title}</h1>
            <p>{description}</p>
          </div>

          <div
            className="detail-cover"
            style={{ backgroundImage: `url(${image})` }}
            aria-label={title}
            role="img"
          />
        </motion.header>

        <article
          className={`detail-card ${
            isBangla
              ? "detail-card--bangla"
              : "detail-card--english"
          }`}
        >
          <span className="detail-label">
            {isBangla
              ? "এই উদ্যোগে সহায়তা করুন"
              : "Support a focused cause"}
          </span>

          <h2>{title}</h2>
          <p>{description}</p>

          <p>
            {isBangla
              ? "আপনার অনুদান বি-মাকাম ওয়েলফেয়ার ফাউন্ডেশনকে যত্ন, স্বচ্ছতা ও জবাবদিহিতার সঙ্গে এই ক্ষেত্রে সহায়তা পৌঁছে দিতে সাহায্য করবে।"
              : "Your contribution helps B-MAKAM Welfare Foundation direct resources toward this area of community support with care, transparency and accountability."}
          </p>
        </article>

        {!isBangla && (
          <section
            className="detail-information"
            aria-label="Fund impact and accountability"
          >
            {supportReasons.length > 0 && (
              <article className="detail-information__card">
                <span className="detail-label">
                  COMMUNITY IMPACT
                </span>

                <h2>How your support can help</h2>

                <ul>
                  {supportReasons.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ul>
              </article>
            )}

            {accountability && (
              <article className="detail-information__card">
                <span className="detail-label">
                  OUR COMMITMENT
                </span>

                <h2>Responsible use of donations</h2>

                <p>{accountability}</p>

                {accountabilityPractices.length > 0 && (
                  <ul>
                    {accountabilityPractices.map(
                      (practice) => (
                        <li key={practice}>{practice}</li>
                      ),
                    )}
                  </ul>
                )}
              </article>
            )}
          </section>
        )}

        <div className="detail-actions">
          <Link
            className="detail-donate"
            to={`/${lang}/donation?fund=${item.id}`}
          >
            {isBangla
              ? "এই তহবিলে অনুদান দিন"
              : "Donate to this fund"}

            <CircleDollarSign size={17} />
          </Link>

          <Link
            className="detail-programs-link"
            to={`/${lang}/#support`}
          >
            {isBangla
              ? "অন্যান্য সহায়তার ক্ষেত্র দেখুন"
              : "Explore other ways to help"}

            <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
}
