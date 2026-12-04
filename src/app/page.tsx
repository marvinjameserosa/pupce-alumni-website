"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Input } from "@/components/ui/input";
import {
  ArrowRight,
  Award,
  BookOpen,
  Bot,
  Calendar,
  ExternalLink,
  FlaskConical,
  GraduationCap,
  HeartHandshake,
  Image as ImageIcon,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Send,
  User,
  Users,
  X,
} from "lucide-react";

export default function Home() {
  const [showChat, setShowChat] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      message:
        "Hello! I'm your PUP Engineering Alumni Assistant. How can I help you today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  const slides = [
    {
      title: "Welcome to the PUP CE Alumni Network",
      description:
        "Connect with fellow graduates, access career opportunities, and stay engaged with the Polytechnic University of the Philippines College of Engineering community.",
      primaryButton: "Join Alumni Network",
      secondaryButton: "Explore Directory",
    },
    {
      title: "Build Your Professional Network",
      description:
        "Access our comprehensive alumni directory and connect with engineering graduates across industries, disciplines, and leadership roles worldwide.",
      primaryButton: "Browse Directory",
      secondaryButton: "Learn More",
    },
    {
      title: "Advance Your Engineering Career",
      description:
        "Discover exclusive job opportunities, mentorship programs, and continuing professional development resources tailored for PUPCE engineering alumni.",
      primaryButton: "Find Opportunities",
      secondaryButton: "View Events",
    },
  ];

  const featuredPillars = [
    {
      title: "Alumni Directory",
      description:
        "Reconnect with classmates from Civil, Mechanical, Electrical, Electronics, Computer, Chemical, and Industrial Engineering.",
      href: "/under-construction",
      action: "Register to access",
    },
    {
      title: "Homecomings and Seminars",
      description:
        "Join annual career festivals, technical symposia, and batch reunions hosted by the College of Engineering.",
      href: "#updates",
      action: "View upcoming events",
    },
    {
      title: "Layag Magazine and News",
      description:
        "Read official stories, research breakthroughs, and institutional updates from the Polytechnic University of the Philippines.",
      href: "https://www.pup.edu.ph/layag",
      external: true,
      action: "Read Layag Magazine",
    },
  ];

  const givingPriorities = [
    {
      title: "Engineering Student Scholarships",
      description:
        "Provide stipends, textbooks, and licensure review assistance for deserving Iskolar ng Bayan engineering students.",
      icon: "scholarship",
    },
    {
      title: "Laboratory and Equipment Modernization",
      description:
        "Upgrade instructional laboratories, testing rigs, and computing facilities across all College of Engineering departments.",
      icon: "lab",
    },
    {
      title: "Research and National Competitions",
      description:
        "Back student design teams, faculty research, and engineering capstone projects addressing Philippine infrastructure needs.",
      icon: "research",
    },
  ];

  const alumniOfficers = [
    {
      name: "Dr. Manuel M. Muhi",
      position: "President",
      year: "Class of 19**",
    },
    {
      name: "Dr. Remedios G. Ado",
      position: "Vice President",
      year: "Class of 19**",
    },
    {
      name: "Engr. ****",
      position: "Secretary",
      year: "Class of 20**",
    },
    {
      name: "Engr. ****",
      position: "Treasurer",
      year: "Class of 19**",
    },
  ];

  const timelineEvents = [
    {
      year: 1994,
      event: "First Engineering Graduation",
      summary:
        "The inaugural batch of PUP College of Engineering graduates marched, laying the foundation for generations of Iskolar ng Bayan engineers.",
    },
    {
      year: 2000,
      event: "Millennium Batch Celebration",
      summary:
        "Engineering alumni gathered at Sta. Mesa to celebrate a new era of technological growth and industry leadership.",
    },
    {
      year: 2010,
      event: "Alumni Association Founding",
      summary:
        "Formal establishment of the PUPCE Alumni Association to unify graduates and support student scholarships and mentorship.",
    },
    {
      year: 2020,
      event: "Digital Alumni Platform Launch",
      summary:
        "Transitioned alumni engagement online, connecting PUP engineers across the Philippines and abroad.",
    },
    {
      year: 2024,
      event: "30th Anniversary Celebration",
      summary:
        "Three decades of engineering excellence, public service, and national contribution honored across all batches.",
    },
  ];

  const batchPhotos = [
    { year: "Class of 2024", count: 45 },
    { year: "Class of 2023", count: 52 },
    { year: "Class of 2022", count: 38 },
    { year: "Class of 2021", count: 41 },
    { year: "Class of 2020", count: 47 },
    { year: "Class of 2019", count: 55 },
  ];

  const latestUpdates = [
    {
      date: "March 08, 2025",
      category: "Event",
      title: "2025 Career Fest (Part 1)",
      description:
        "Join us for our annual career festival featuring top engineering employers, industry leaders, and networking opportunities.",
    },
    {
      date: "November 11, 2024",
      category: "Workshop",
      title: "Labor Laws and Standards Orientation",
      description:
        "Comprehensive online orientation covering current labor laws, professional ethics, and workplace standards for engineers.",
    },
    {
      date: "June 13, 2024",
      category: "Career",
      title: "Career Development Talk 2024",
      description:
        "Professional development session focusing on emerging industry trends and long-term career advancement strategies.",
    },
  ];

  const navItems = [
    { label: "Community", href: "/under-construction" },
    { label: "Giving", href: "/under-construction" },
    { label: "Programs & Events", href: "/under-construction" },
    { label: "Officers", href: "/under-construction" },
    { label: "Heritage", href: "/under-construction" },
    { label: "Batch Archive", href: "/under-construction" },
    { label: "Contact", href: "/under-construction" },
  ];

  const handleChatSend = () => {
    if (chatInput.trim()) {
      setChatMessages([
        ...chatMessages,
        { type: "user", message: chatInput },
        {
          type: "bot",
          message:
            "Thank you for your message! Our team will get back to you soon. You can also visit our FAQ section for immediate answers.",
        },
      ]);
      setChatInput("");
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Utility Top Bar with PUP Maroon Bar and Darker Maroon Action Tabs */}
      <div className="bg-accent text-accent-ink text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a
              href="https://www.pup.edu.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold-soft transition-colors inline-flex items-center gap-1"
            >
              pup.edu.ph
              <ExternalLink className="w-3 h-3 opacity-75" />
            </a>
            <a
              href="https://www.pup.edu.ph/layag"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 hover:text-gold-soft transition-colors"
            >
              Layag Magazine
            </a>
            <span className="hidden md:inline text-gold-soft font-medium">
              The Country&apos;s 1st PolytechnicU
            </span>
          </div>
          <div className="flex items-stretch h-full font-medium">
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-5 flex items-center border-r border-accent-ink/15 transition-colors"
            >
              Community login
            </Link>
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-5 flex items-center transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Institutional Navigation Header */}
      <header className="bg-paper sticky top-0 z-40 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Link href="/" className="flex items-center gap-3.5 group">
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
                <p className="text-sm text-ink-2 font-normal">
                  College of Engineering
                </p>
              </div>
            </Link>

            {/* Desktop Primary Navigation (all routed to /under-construction for now) */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-6 text-sm font-semibold text-ink"
            >
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/under-construction"
                className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-accent-ink rounded-none px-5 py-2.5 text-sm font-semibold transition-colors"
              >
                Register now
              </Link>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 text-ink hover:text-accent transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-paper-2 border-t border-rule px-4 py-5 space-y-3 text-sm font-semibold">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-ink hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/under-construction"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-accent hover:bg-accent-dark text-accent-ink rounded-none text-sm font-semibold py-3 transition-colors"
            >
              Register now
            </Link>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* Editorial Full-Bleed Hero Carousel */}
        <section className="relative bg-accent-deep text-accent-ink overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-accent-deep via-accent-dark to-accent"
          />

          <Carousel
            className="w-full relative"
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
                    <div className="max-w-3xl">
                      <div className="h-1 w-14 bg-gold mb-6" />
                      <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold leading-[1.15] text-accent-ink mb-6">
                        {slide.title}
                      </h1>
                      <p className="text-base sm:text-lg text-accent-ink/90 leading-relaxed mb-9 max-w-2xl font-normal">
                        {slide.description}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                          href="/under-construction"
                          className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-none px-8 py-3.5 text-sm transition-colors"
                        >
                          <span>{slide.primaryButton}</span>
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                        <Link
                          href="/under-construction"
                          className="inline-flex items-center justify-center bg-transparent border border-accent-ink/70 text-accent-ink hover:bg-paper hover:text-accent-dark rounded-none px-8 py-3.5 text-sm font-semibold transition-colors"
                        >
                          {slide.secondaryButton}
                        </Link>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 bg-surface-dark/40 hover:bg-accent text-accent-ink border border-accent-ink/30 rounded-none h-11 w-11" />
            <CarouselNext className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 bg-surface-dark/40 hover:bg-accent text-accent-ink border border-accent-ink/30 rounded-none h-11 w-11" />
          </Carousel>
          <div className="h-1.5 bg-gold" />
        </section>

        {/* Editorial Pathways Strip */}
        <section id="community" className="bg-paper-2 border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-paper border-t-4 border-accent p-8 flex flex-col justify-between"
                >
                  <div>
                    <h2 className="font-display text-xl font-bold text-ink mb-3">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-ink-2 leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                  </div>
                  {pillar.external ? (
                    <a
                      href={pillar.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-dark group"
                    >
                      <span>{pillar.action}</span>
                      <ArrowRight className="w-4 h-4 ml-2 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                    </a>
                  ) : (
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-dark group"
                    >
                      <span>{pillar.action}</span>
                      <ArrowRight className="w-4 h-4 ml-2 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Harvard-style Giving Section with PUP Engineering Branding */}
        <section id="giving" className="py-20 bg-paper border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5 bg-accent-deep text-accent-ink p-8 sm:p-10 border-t-4 border-gold">
                <div className="inline-flex items-center gap-2 text-gold-soft mb-5">
                  <HeartHandshake className="w-5 h-5" />
                  <span className="text-sm font-semibold">
                    Giving to PUP Engineering
                  </span>
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-accent-ink leading-snug mb-4">
                  Support Future Iskolar ng Bayan Engineers
                </h2>
                <p className="text-sm sm:text-base text-accent-ink/90 leading-relaxed mb-8">
                  Your support strengthens scholarships, modernizes engineering
                  laboratories, and expands hands-on research opportunities for
                  PUP College of Engineering students.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/under-construction"
                    className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    <span>Make a gift</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                  <Link
                    href="/under-construction"
                    className="inline-flex items-center justify-center border border-accent-ink/60 text-accent-ink hover:bg-paper hover:text-accent-dark font-semibold px-6 py-3 text-sm transition-colors"
                  >
                    Ways to give
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="border-b border-rule pb-5">
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink mb-2">
                    Where Your Gift Makes an Impact
                  </h2>
                  <p className="text-sm text-ink-2">
                    Every contribution directly advances teaching, student
                    access, and applied engineering at Sta. Mesa.
                  </p>
                </div>

                <div className="divide-y divide-rule border-b border-rule">
                  {givingPriorities.map((priority, idx) => (
                    <div
                      key={idx}
                      className="py-6 flex items-start gap-4 justify-between"
                    >
                      <div className="w-10 h-10 bg-paper-2 border border-rule flex items-center justify-center shrink-0 mt-0.5">
                        {priority.icon === "scholarship" ? (
                          <BookOpen className="w-5 h-5 text-accent" />
                        ) : priority.icon === "lab" ? (
                          <FlaskConical className="w-5 h-5 text-accent" />
                        ) : (
                          <Award className="w-5 h-5 text-accent" />
                        )}
                      </div>
                      <div className="flex-1">
                        <h3 className="font-display text-lg font-bold text-ink mb-1.5">
                          {priority.title}
                        </h3>
                        <p className="text-sm text-ink-2 leading-relaxed">
                          {priority.description}
                        </p>
                      </div>
                      <Link
                        href="/under-construction"
                        aria-label={`Learn more about ${priority.title}`}
                        className="text-accent hover:text-accent-dark shrink-0 mt-1"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Latest Updates */}
        <section id="updates" className="py-20 bg-paper-2 border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-rule pb-6 mb-12 gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Latest Updates
              </h2>
              <a
                href="https://www.pup.edu.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-sm font-semibold text-accent hover:underline"
              >
                <span>All PUP news</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestUpdates.map((item, index) => (
                <article
                  key={index}
                  className="border border-rule bg-paper p-7 flex flex-col justify-between hover:border-accent/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-4">
                      <span className="font-semibold text-accent">
                        {item.category}
                      </span>
                      <span className="text-muted inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-gold" />
                        {item.date}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-ink mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-ink-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-rule/60">
                    <Link
                      href="/under-construction"
                      className="text-sm font-semibold text-ink hover:text-accent inline-flex items-center"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Alumni Officers Section */}
        <section id="officers" className="py-20 bg-paper border-b border-rule">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-14">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">
                Alumni Officers
              </h2>
              <div className="w-16 h-0.5 bg-gold" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {alumniOfficers.map((officer, index) => (
                <div
                  key={index}
                  className="bg-paper-2 border border-rule p-8 hover:border-accent transition-colors"
                >
                  <div className="w-20 h-20 mb-5 rounded-full bg-accent border-4 border-paper outline outline-1 outline-gold/60 flex items-center justify-center">
                    <User className="w-9 h-9 text-accent-ink/90" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-ink mb-1">
                    {officer.name}
                  </h3>
                  <p className="text-sm font-semibold text-accent mb-1">
                    {officer.position}
                  </p>
                  <p className="text-xs text-muted">{officer.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey Through Time */}
        <section id="timeline" className="py-20 bg-paper-2 border-b border-rule">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink mb-4">
                Our Journey Through Time
              </h2>
              <div className="w-16 h-0.5 bg-gold" />
            </div>

            <div className="relative">
              <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-rule" />

              <div className="space-y-10">
                {timelineEvents.map((event, index) => {
                  const isLeft = index % 2 === 0;
                  return (
                    <div
                      key={index}
                      className={`relative flex flex-col md:flex-row items-center ${
                        isLeft ? "md:justify-start" : "md:justify-end"
                      }`}
                    >
                      <div
                        className={`w-full md:w-[46%] ${
                          isLeft ? "md:pr-8 md:text-right" : "md:pl-8 md:text-left"
                        }`}
                      >
                        <div className="border border-rule bg-paper p-6 hover:border-accent transition-colors">
                          <div
                            className={`flex items-center gap-3 mb-2 ${
                              isLeft ? "md:justify-end" : "md:justify-start"
                            }`}
                          >
                            <span className="font-display text-2xl font-bold text-accent num">
                              {event.year}
                            </span>
                            <ImageIcon className="w-4 h-4 text-gold" />
                          </div>
                          <h3 className="font-display text-lg font-bold text-ink mb-2">
                            {event.event}
                          </h3>
                          <p className="text-sm text-ink-2 leading-relaxed">
                            {event.summary}
                          </p>
                        </div>
                      </div>

                      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-paper-2 ring-1 ring-gold" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Batch Photos Archive */}
        <section id="gallery" className="py-20 bg-paper">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-rule pb-6 mb-12 gap-4">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Batch Photos
              </h2>
              <p className="text-sm text-ink-2">
                Browse memories from recent graduating classes of the College of
                Engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {batchPhotos.map((batch, index) => (
                <Link
                  key={index}
                  href="/under-construction"
                  className="group bg-paper-2 border border-rule overflow-hidden hover:border-accent transition-colors block"
                >
                  <div className="h-48 bg-accent-deep relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-accent/80 to-accent-deep motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500" />
                    <div className="relative text-center text-accent-ink">
                      <Users className="w-10 h-10 text-gold-soft mx-auto mb-2" />
                      <span className="text-sm text-accent-ink/90">
                        View class gallery
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink group-hover:text-accent transition-colors">
                        {batch.year}
                      </h3>
                      <p className="text-xs text-muted mt-0.5 num">
                        {batch.count} registered graduates
                      </p>
                    </div>
                    <GraduationCap className="w-5 h-5 text-accent/70" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Institutional Call-to-Action Band */}
        <section className="bg-accent text-accent-ink py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl sm:text-4xl font-bold mb-3">
                Stay Connected with Your Fellow PUP Engineers
              </h2>
              <p className="text-sm sm:text-base text-accent-ink/90 leading-relaxed">
                Update your alumni record to receive invitations to College of
                Engineering reunions, career fairs, and mentorship opportunities.
              </p>
            </div>
            <Link
              href="/under-construction"
              className="inline-flex items-center justify-center bg-gold hover:bg-gold-hover text-ink font-semibold rounded-none px-10 py-4 text-sm shrink-0 transition-colors"
            >
              Register as an alumnus
            </Link>
          </div>
        </section>
      </main>

      {/* Dark Institutional Footer with PUP Gold Border */}
      <footer
        id="contact"
        className="bg-surface-dark text-surface-dark-ink border-t-4 border-gold"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/logo.png"
                  alt="PUP Logo"
                  width={44}
                  height={44}
                  className="shrink-0"
                />
                <div>
                  <h3 className="font-wordmark text-base font-bold text-accent-ink">
                    PUP Alumni Network
                  </h3>
                  <p className="text-xs text-gold-soft">
                    College of Engineering
                  </p>
                </div>
              </div>
              <p className="text-sm text-surface-dark-muted leading-relaxed">
                Connecting engineering graduates and fostering lifelong
                relationships within the Polytechnic University of the
                Philippines community.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-accent-ink mb-4">
                Quick links
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Giving
                  </Link>
                </li>
                <li>
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Programs &amp; Events
                  </Link>
                </li>
                <li>
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Officers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/under-construction"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Batch Archive
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-accent-ink mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://www.facebook.com/groups/pupalumni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Facebook Group
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph/layag"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Layag Magazine
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-soft transition-colors"
                  >
                    PUP Official Website
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setShowChat(true)}
                    className="hover:text-gold-soft transition-colors cursor-pointer"
                  >
                    Alumni Support
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-accent-ink mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-surface-dark-muted">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-gold-soft shrink-0 mt-0.5" />
                  <span>
                    Polytechnic University of the Philippines
                    <br />
                    College of Engineering, Sta. Mesa, Manila
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold-soft shrink-0" />
                  <a
                    href="mailto:alumni@pup.edu.ph"
                    className="hover:text-accent-ink transition-colors"
                  >
                    alumni@pup.edu.ph
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-rule/15 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-surface-dark-muted">
            <p>
              &copy; {new Date().getFullYear()} PUP College of Engineering
              Alumni Network. All rights reserved.
            </p>
            <p className="text-gold-soft font-wordmark">
              Polytechnic University of the Philippines
            </p>
          </div>
        </div>
      </footer>

      {/* Alumni Assistant Chat Widget */}
      <div className="fixed bottom-5 right-5 z-50">
        {!showChat ? (
          <Button
            onClick={() => setShowChat(true)}
            aria-label="Open PUP Alumni Assistant"
            className="bg-accent hover:bg-accent-dark text-accent-ink h-13 w-13 rounded-full border-2 border-gold flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        ) : (
          <div className="w-88 sm:w-96 h-[480px] bg-paper border border-rule flex flex-col">
            <div className="bg-accent text-accent-ink px-4 py-3.5 flex items-center justify-between border-b-2 border-gold">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-paper/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-gold-soft" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    PUP Alumni Assistant
                  </p>
                  <p className="text-xs text-accent-ink/80">
                    College of Engineering
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowChat(false)}
                aria-label="Close chat"
                className="text-accent-ink/80 hover:text-accent-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-paper-2">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.type === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-accent" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.type === "user"
                        ? "bg-accent text-accent-ink"
                        : "bg-paper border border-rule text-ink"
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-rule bg-paper flex gap-2">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 rounded-none"
                onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
              />
              <Button
                onClick={handleChatSend}
                size="icon"
                className="bg-accent hover:bg-accent-dark text-accent-ink rounded-none cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
