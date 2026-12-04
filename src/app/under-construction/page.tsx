import Image from "next/image";
import Link from "next/link";

export const metadata = {
  title: "Under Construction | PUP College of Engineering Alumni Network",
  description:
    "This section of the PUP College of Engineering Alumni Network is currently under construction.",
};

const navItems = [
  { label: "Community", href: "/under-construction" },
  { label: "Giving", href: "/under-construction" },
  { label: "Programs & Events", href: "/under-construction" },
  { label: "Officers", href: "/under-construction" },
  { label: "Heritage", href: "/under-construction" },
  { label: "Batch Archive", href: "/under-construction" },
];

export default function UnderConstructionPage() {
  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* PUP Maroon Utility Top Bar */}
      <div className="bg-accent text-accent-ink text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-end">
          <div className="flex items-stretch h-full">
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-5 flex items-center border-r border-accent-ink/15 transition-colors font-medium"
            >
              Community login
            </Link>
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-5 flex items-center transition-colors font-medium"
            >
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Header */}
      <header className="bg-paper border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="Polytechnic University of the Philippines Seal"
              width={44}
              height={44}
              className="shrink-0"
            />
            <div className="leading-tight">
              <p className="font-wordmark text-base font-bold text-ink">
                PUP Alumni
              </p>
              <p className="text-xs text-ink-2">College of Engineering</p>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-semibold text-ink"
          >
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover:text-accent transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Dark Title Banner */}
      <section className="bg-surface-dark text-accent-ink">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-accent-ink">
            Under Construction
          </h1>
        </div>
      </section>

      {/* Clean Editorial Body */}
      <main className="flex-1 bg-paper-2">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-6 text-sm sm:text-base text-ink-2 leading-relaxed">
          <p className="max-w-3xl">
            We&apos;re still building this section of the PUP College of
            Engineering Alumni Network. In the meantime, you can return to the{" "}
            <Link
              href="/"
              className="text-accent underline hover:text-accent-dark"
            >
              PUP Alumni home page
            </Link>{" "}
            or browse the available resources below.
          </p>

          <div>
            <p className="mb-3 text-ink font-normal">
              Available resources while we finish construction:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-accent underline hover:text-accent-dark"
                >
                  PUP CE Alumni home page
                </Link>
              </li>
              <li>
                <Link
                  href="/under-construction"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Giving to PUP College of Engineering
                </Link>
              </li>
              <li>
                <Link
                  href="/#updates"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Programs and events
                </Link>
              </li>
              <li>
                <Link
                  href="/#officers"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Alumni Officers
                </Link>
              </li>
              <li>
                <Link
                  href="/#timeline"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Our Journey Through Time
                </Link>
              </li>
              <li>
                <Link
                  href="/#gallery"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Batch photos archive
                </Link>
              </li>
              <li>
                <a
                  href="https://www.pup.edu.ph"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent-dark"
                >
                  PUP Official Website
                </a>{" "}
                and{" "}
                <a
                  href="https://www.pup.edu.ph/layag"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent underline hover:text-accent-dark"
                >
                  Layag Magazine
                </a>
              </li>
            </ul>
          </div>

          <p className="max-w-3xl pt-2">
            Have a question or want to get involved early?{" "}
            <a
              href="mailto:alumni@pup.edu.ph"
              className="text-accent underline hover:text-accent-dark"
            >
              Reach out to alumni@pup.edu.ph
            </a>
            .
          </p>
        </div>
      </main>

      {/* Dark 3-Column Footer */}
      <footer className="bg-surface-dark text-surface-dark-ink border-t-4 border-gold">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <h2 className="font-display text-base font-bold text-accent-ink mb-4">
                Connect
              </h2>
              <ul className="divide-y divide-rule/15 text-xs text-surface-dark-muted">
                <li className="py-2.5">
                  <a
                    href="https://www.facebook.com/groups/pupalumni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Facebook Group
                  </a>
                </li>
                <li className="py-2.5">
                  <a
                    href="https://www.pup.edu.ph/layag"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Layag Magazine
                  </a>
                </li>
                <li className="py-2.5">
                  <a
                    href="https://www.pup.edu.ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    PUP Official Website
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-base font-bold text-accent-ink mb-4">
                Get Help
              </h2>
              <ul className="divide-y divide-rule/15 text-xs text-surface-dark-muted">
                <li className="py-2.5">
                  <a
                    href="mailto:alumni@pup.edu.ph"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Contact the Alumni Desk
                  </a>
                </li>
                <li className="py-2.5">
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Registration
                  </Link>
                </li>
                <li className="py-2.5">
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Directory
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="font-display text-base font-bold text-accent-ink mb-4">
                About This Site
              </h2>
              <ul className="divide-y divide-rule/15 text-xs text-surface-dark-muted">
                <li className="py-2.5">
                  <span>Polytechnic University of the Philippines</span>
                </li>
                <li className="py-2.5">
                  <span>College of Engineering, Sta. Mesa, Manila</span>
                </li>
                <li className="py-2.5">
                  <span className="text-gold-soft">
                    The Country&apos;s 1st PolytechnicU
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
