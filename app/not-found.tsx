import Link from "next/link";
import { Footer, SiteHeader } from "@/components/site-shell";
import { Arrow } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="not-found">
        <div>
          <h1>
            404<span>.</span>
          </h1>
          <p>This signal led somewhere unexpected.</p>
          <Link href="/" className="button button--primary">
            BACK TO THE PORTFOLIO <Arrow />
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
