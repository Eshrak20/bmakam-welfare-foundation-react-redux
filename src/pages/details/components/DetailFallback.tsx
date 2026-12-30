
import { useParams } from "react-router-dom";
import DetailBackButton from "../../../components/navigation/DetailBackButton";

export default function DetailFallback() {
  const { lang = "en" } = useParams();
  return (
    <div className="mx-auto w-full max-w-[1440px] py-[100px]">
      <h1 className="text-primary">Details not found</h1>
      <DetailBackButton
        className="mt-3 text-primary underline underline-offset-4"
        fallbackPath={`/${lang}/donation`}
      >
        {lang === "bn" ? "অনুদানের তালিকায় ফিরুন" : "Back to donations"}
      </DetailBackButton>
    </div>
  );
}
