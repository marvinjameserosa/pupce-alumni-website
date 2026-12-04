import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      <div className="bg-surface-dark text-surface-dark-ink text-xs border-b border-rule/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <span className="text-gold-soft font-medium">
            The Country&apos;s 1st PolytechnicU
          </span>
          <Link
            href="/"
            className="hover:text-accent-ink transition-colors font-semibold"
          >
            Home
          </Link>
        </div>
      </div>

      <header className="bg-paper border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3.5">
            <Image
              src="/logo.png"
              alt="Polytechnic University of the Philippines Seal"
              width={48}
              height={48}
              className="shrink-0"
            />
            <div className="leading-tight">
              <p className="font-wordmark text-base font-bold text-accent">
                PUP Alumni Network
              </p>
              <p className="text-sm text-ink-2">College of Engineering</p>
            </div>
          </Link>
        </div>
      </header>

      <main className="flex-1 flex items-center bg-paper-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="max-w-2xl bg-paper border-t-4 border-accent p-8 sm:p-12">
            <p className="font-display text-5xl sm:text-6xl font-bold text-accent mb-4 num">
              404
            </p>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-ink mb-4">
              Page Not Found
            </h1>
            <p className="text-base text-ink-2 leading-relaxed mb-8">
              The page you are looking for may have moved, been retired, or is
              still being built as part of the PUP College of Engineering Alumni
              Network.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-accent-ink font-semibold px-7 py-3.5 text-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return to homepage</span>
              </Link>
              <Link
                href="/under-construction"
                className="inline-flex items-center justify-center gap-2 border border-rule text-ink hover:border-accent hover:text-accent font-semibold px-7 py-3.5 text-sm transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>View construction status</span>
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-surface-dark text-surface-dark-muted py-8 border-t-4 border-gold text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {new Date().getFullYear()} PUP College of Engineering Alumni
            Network.
          </p>
          <p className="text-gold-soft font-wordmark">
            Polytechnic University of the Philippines
          </p>
        </div>
      </footer>
    </div>
  );
}
