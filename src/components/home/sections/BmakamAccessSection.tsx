import { ArrowUpRight, LogIn, Mail } from "lucide-react";

export default function BmakamAccessSection({
  language,
}: {
  language: "en" | "bn" | "ar";
}) {
  const text = language === "bn"
    ? {
        eyebrow: "দ্রুত প্রবেশ",
        title: "বি-মাকাম ওয়েলফেয়ার",
        intro: "বি-মাকাম ওয়েবমেইল এবং প্রতিষ্ঠানের পোর্টালে দ্রুত প্রবেশ করুন।",
        webmail: "ওয়েবমেইল",
        portal: "লগইন বা সাইন আপ",
      }
    : language === "ar"
      ? {
          eyebrow: "وصول سريع",
          title: "مؤسسة ب-مقام للرعاية الاجتماعية",
          intro: "وصول سريع إلى بريد المؤسسة والبوابة الإدارية.",
          webmail: "البريد الإلكتروني",
          portal: "تسجيل الدخول أو إنشاء حساب",
        }
      : {
          eyebrow: "Quick access",
          title: "B-MAKAM Welfare",
          intro: "Quick access to B-MAKAM webmail and the organization portal.",
          webmail: "Webmail",
          portal: "Login or Signup",
        };

  return (
    <section
      id="bmakam-welfare"
      className="mx-auto w-[calc(100%-32px)] scroll-mt-28 py-12 sm:w-[calc(100%-48px)] sm:py-16 lg:max-w-[1160px] lg:py-20"
      aria-labelledby="bmakam-welfare-heading"
      lang={language}
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      <div className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-primary via-primary to-primary/90 p-6 text-primary-foreground shadow-xl sm:p-10 lg:p-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -end-20 -top-24 -z-10 size-80 rounded-full bg-warning/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -start-16 -z-10 size-72 rounded-full bg-white/10 blur-3xl"
        />

        <div className="relative">
          <p className="mb-3 text-xs font-extrabold uppercase tracking-[.18em] text-warning">
            {text.eyebrow}
          </p>
          <h2
            className="max-w-3xl text-3xl font-bold leading-tight text-inherit sm:text-4xl lg:text-5xl"
            id="bmakam-welfare-heading"
          >
            {text.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-primary-foreground/80 sm:text-lg">
            {text.intro}
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-5">
            <a
              className="group flex min-h-32 items-center gap-4 rounded-2xl border border-white/70 bg-background p-5 text-primary shadow-lg transition duration-300 hover:-translate-y-1 hover:border-warning hover:bg-warning/10 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning sm:min-h-36 sm:p-7"
              href="https://www.stackmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="grid size-14 flex-none place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <Mail size={26} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-extrabold sm:text-2xl">{text.webmail}</span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">stackmail.com</span>
              </span>
              <ArrowUpRight className="flex-none transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={22} aria-hidden="true" />
            </a>

            <a
              className="group flex min-h-32 items-center gap-4 rounded-2xl border border-white/70 bg-background p-5 text-primary shadow-lg transition duration-300 hover:-translate-y-1 hover:border-warning hover:bg-warning/10 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-warning sm:min-h-36 sm:p-7"
              href="https://admin.bmakam.org/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="grid size-14 flex-none place-items-center rounded-2xl bg-primary/10 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                <LogIn size={26} aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-xl font-extrabold sm:text-2xl">{text.portal}</span>
                <span className="mt-1 block truncate text-sm text-muted-foreground">admin.bmakam.org</span>
              </span>
              <ArrowUpRight className="flex-none transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" size={22} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
