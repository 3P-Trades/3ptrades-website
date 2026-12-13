import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="banner dark">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>Page <em>not found.</em></h1>
        <Link href="/" className="text-link"><ArrowLeft aria-hidden />Return home</Link>
      </div>
    </section>
  );
}
