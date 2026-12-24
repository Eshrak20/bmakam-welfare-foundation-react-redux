
import { ArrowRight, Heart } from "lucide-react";
import { Link } from "react-router-dom";

interface DetailActionsProps {
  prefix: string;
  isBangla: boolean;
}

export default function DetailActions({
  prefix,
  isBangla,
}: DetailActionsProps) {
  return (
    <section className="relative my-16 overflow-hidden rounded-3xl bg-gradient-to-br from-[#064e3b] via-[#08734f] to-[#0b8b5b] px-6 py-14 text-center text-white shadow-xl sm:px-12 sm:py-16 lg:my-20 lg:px-20 lg:py-20">
      <div className="relative z-10 mx-auto max-w-3xl">
        <span className="inline-block rounded-full border border-white/25 bg-white/10 px-5 py-2 text-xs font-bold tracking-[0.18em] text-emerald-100">
          {isBangla
            ? "আপনার সহযোগিতা আমাদের শক্তি"
            : "BE PART OF THE CHANGE"}
        </span>

        <h2 className="mt-6 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-5xl">
          {isBangla
            ? "আপনার ছোট্ট সহযোগিতাও বদলে দিতে পারে একটি জীবন"
            : "Together, We Can Make a Real Difference"}
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
          {isBangla
            ? "মানুষের পাশে দাঁড়াতে এবং একটি সুন্দর ভবিষ্যৎ গড়তে আমাদের সঙ্গে যুক্ত হোন।"
            : "Your support can bring hope, create opportunities, and improve lives. Join us in making a lasting impact."}
        </p>
      </div>

      <div className="relative z-10 mx-auto mt-10 flex max-w-2xl flex-col justify-center gap-4 sm:flex-row">
        <Link
          className="flex min-h-[68px] flex-1 items-center justify-center gap-3 rounded-2xl bg-white px-7 py-5 text-base font-bold text-[#08734f] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-50 hover:shadow-xl sm:text-lg"
          to={`${prefix}/donation`}
        >
          <Heart size={23} />
          <span>
            {isBangla ? "এখনই অনুদান করুন" : "Donate Now"}
          </span>
          <ArrowRight size={22} />
        </Link>

        <Link
          className="flex min-h-[68px] flex-1 items-center justify-center gap-3 rounded-2xl border-2 border-white/70 bg-white/10 px-7 py-5 text-base font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-[#08734f] sm:text-lg"
          to={`${prefix}/#programs`}
        >
          <span>
            {isBangla
              ? "আমাদের উন্নয়নমূলক কর্মসূচি"
              : "Explore Our Programs"}
          </span>
          <ArrowRight size={22} />
        </Link>
      </div>
    </section>
  );
}
