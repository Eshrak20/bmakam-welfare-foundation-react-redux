
import { Link } from "react-router-dom";

export default function DetailFallback() {
  return (
    <div className="detail-container detail-fallback">
      <h1>Details not found</h1>
      <Link to="/en">Return home</Link>
    </div>
  );
}
