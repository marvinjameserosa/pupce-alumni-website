import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Compass, HardHat, Mail, Wrench } from "lucide-react";

export const metadata = {
  title: "Under Construction | PUP College of Engineering Alumni Network",
  description:
    "This section of the PUP College of Engineering Alumni Network is currently being built.",
};

export default function UnderConstructionPage() {
  const upcomingModules = [
    {
      title: "Alumni Registration and Directory",
      description:
        "Verified onboarding for graduates across all seven College of Engineering programs.",
    },
    {
      title: "Giving and Scholarship Portal",
      description:
        "Direct channels for supporting student scholarships, laboratories, and research.",
    },
    {
      title: "Events, Reunions, and Batch Archives",
      description:
        "Registration for homecomings, career festivals, and curated class photo collections.",
    },
  ];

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
            Back to main site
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

          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-dark transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return home</span>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-accent-deep text-accent-ink border-b-4 border-gold">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 text-gold-soft mb-6">
                <HardHat className="w-6 h-6" />
                <span className="text-sm font-semibold">
                  Engineering in progress
                </span>
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.15] text-accent-ink mb-6">
                This Section Is Still Under Construction
              </h1>
              <p className="text-base sm:text-lg text-accent-ink/90 leading-relaxed mb-9">
                We are building the PUP College of Engineering alumni portal.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-ink font-semibold px-7 py-3.5 text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Return to homepage</span>
                </Link>
                <a
                  href="mailto:alumni@pup.edu.ph"
                  className="inline-flex items-center justify-center gap-2 border border-accent-ink/70 text-accent-ink hover:bg-paper hover:text-accent-dark font-semibold px-7 py-3.5 text-sm transition-colors"
                >
                  <Mail className="w-4 h-4" />
                  <span>Contact alumni@pup.edu.ph</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 sm:py-20 bg-paper-2">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-3">
                What We Are Building Next
              </h2>
              <div className="w-14 h-0.5 bg-gold" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {upcomingModules.map((mod, index) => (
                <div
                  key={index}
                  className="bg-paper border-t-4 border-accent p-7"
                >
                  <div className="w-10 h-10 bg-paper-2 border border-rule flex items-center justify-center mb-4">
                    {index === 0 ? (
                      <Compass className="w-5 h-5 text-accent" />
                    ) : index === 1 ? (
                      <HardHat className="w-5 h-5 text-accent" />
                    ) : (
                      <Wrench className="w-5 h-5 text-accent" />
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink mb-2">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-ink-2 leading-relaxed">
                    {mod.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-surface-dark text-surface-dark-muted py-8 border-t border-rule/15 text-xs">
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
