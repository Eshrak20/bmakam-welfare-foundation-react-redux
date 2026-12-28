
import { Link } from "react-router-dom";

export default function DetailFallback() {
  return (
    <div className="mx-auto w-full max-w-[1440px] py-[100px]">
      <h1 className="text-primary">Details not found</h1>
      <Link className="text-primary underline underline-offset-4" to="/en">Return home</Link>
    </div>
  );
}
