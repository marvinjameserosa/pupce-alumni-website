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
  Bot,
  GraduationCap,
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
      title: "Welcome to PUP Engineering Alumni",
      description:
        "Reconnect with classmates, attend college programs, and stay part of the Polytechnic University of the Philippines College of Engineering community.",
      primaryButton: "Join Alumni Network",
      secondaryButton: "Explore Directory",
    },
    {
      title: "Build Your Professional Network",
      description:
        "Connect with engineering graduates across civil, mechanical, electrical, electronics, computer, chemical, and industrial disciplines.",
      primaryButton: "Browse Directory",
      secondaryButton: "Learn More",
    },
    {
      title: "Advance Your Engineering Career",
      description:
        "Discover career festivals, mentorship programs, and technical workshops organized for PUP College of Engineering alumni.",
      primaryButton: "View Events",
      secondaryButton: "Register",
    },
  ];

  const stories = [
    {
      date: "March 8, 2025",
      title: "Recent Graduates on Giving Back to PUP Engineering",
      excerpt:
        "Alumni from recent graduating batches share why they mentor graduating seniors and support laboratory upgrades across the College of Engineering.",
      label: "Community",
    },
    {
      date: "November 11, 2024",
      title: "Building Stronger Bridges Between Campus and Industry",
      excerpt:
        "PUP College of Engineering alumni and faculty convened to align technical workshops, internships, and licensure preparation with modern engineering practice.",
      label: "Academics",
    },
    {
      date: "June 13, 2024",
      title: "Three Decades of Iskolar ng Bayan Engineers",
      excerpt:
        "Reflecting on thirty years since the first engineering graduation, alumni leaders look at how PUP engineers continue to serve communities nationwide.",
      label: "Heritage",
    },
  ];

  const programsAndEvents = [
    {
      month: "Mar",
      day: "08",
      meta: "Sta. Mesa, Manila | Career Event",
      title: "2025 Career Fest (Part 1)",
      host: "PUP College of Engineering Alumni Association",
    },
    {
      month: "Nov",
      day: "11",
      meta: "Online | Workshop",
      title: "Labor Laws and Standards Orientation",
      host: "PUPCE Career Services Committee",
    },
    {
      month: "Jun",
      day: "13",
      meta: "Sta. Mesa, Manila | Career Talk",
      title: "Career Development Talk 2024",
      host: "PUP College of Engineering Alumni Network",
    },
    {
      month: "Oct",
      day: "18",
      meta: "Sta. Mesa, Manila | Reunion",
      title: "Annual Engineering Alumni Homecoming",
      host: "PUP College of Engineering",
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
        "The inaugural batch of PUP College of Engineering graduates marched at Sta. Mesa.",
    },
    {
      year: 2000,
      event: "Millennium Batch Celebration",
      summary:
        "Engineering alumni gathered to celebrate a new era of technological growth.",
    },
    {
      year: 2010,
      event: "Alumni Association Founding",
      summary:
        "Formal establishment of the PUPCE Alumni Association for scholarships and mentorship.",
    },
    {
      year: 2020,
      event: "Digital Alumni Platform Launch",
      summary:
        "Expanded alumni engagement online across the Philippines and abroad.",
    },
    {
      year: 2024,
      event: "30th Anniversary Celebration",
      summary:
        "Three decades of engineering excellence and public service honored across all batches.",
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

  const navItems = [
    { label: "Community", href: "/under-construction" },
    { label: "Giving", href: "/under-construction" },
    { label: "Programs & Events", href: "/under-construction" },
    { label: "Officers", href: "/under-construction" },
    { label: "Heritage", href: "/under-construction" },
    { label: "Batch Archive", href: "/under-construction" },
  ];

  const handleChatSend = () => {
    if (chatInput.trim()) {
      setChatMessages([
        ...chatMessages,
        { type: "user", message: chatInput },
        {
          type: "bot",
          message:
            "Thank you for your message! Our team will get back to you soon. You can also email alumni@pup.edu.ph for immediate help.",
        },
      ]);
      setChatInput("");
    }
  };

  return (
    <div className="min-h-screen bg-paper text-ink flex flex-col">
      {/* Slim PUP Maroon Utility Top Bar (Harvard Alumni pattern) */}
      <div className="bg-accent text-accent-ink text-xs">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <a
              href="https://www.pup.edu.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              pup.edu.ph
            </a>
            <a
              href="https://www.pup.edu.ph/layag"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline hover:underline"
            >
              Layag Magazine
            </a>
          </div>
          <div className="flex items-stretch h-full">
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-4 flex items-center border-r border-accent-ink/15 transition-colors"
            >
              Community login
            </Link>
            <Link
              href="/under-construction"
              className="bg-accent-dark hover:bg-accent-deep px-4 flex items-center transition-colors"
            >
              Register
            </Link>
          </div>
        </div>
      </div>

      {/* Primary Header (Harvard Alumni proportions) */}
      <header className="bg-paper sticky top-0 z-40 border-b border-rule">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/logo.png"
              alt="Polytechnic University of the Philippines Seal"
              width={38}
              height={38}
              className="shrink-0"
            />
            <div className="leading-tight">
              <p className="font-wordmark text-base font-normal text-ink">
                PUP Alumni
              </p>
              <p className="text-xs text-muted">College of Engineering</p>
            </div>
          </Link>

          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-xs font-semibold text-ink-2"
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
            <Link
              href="/under-construction"
              className="inline-flex items-center justify-center bg-accent hover:bg-accent-dark text-accent-ink rounded-card px-4 py-2 text-xs font-semibold transition-colors"
            >
              Register now
            </Link>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-2 text-ink hover:text-accent transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden bg-paper-2 border-t border-rule px-4 py-4 space-y-2 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-ink hover:text-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/under-construction"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center bg-accent hover:bg-accent-dark text-accent-ink rounded-card text-xs font-semibold py-2.5 mt-2 transition-colors"
            >
              Register now
            </Link>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* Full-Viewport High-Contrast Editorial Hero */}
        <section className="relative bg-accent-deep text-accent-ink overflow-hidden min-h-[calc(100svh-104px)] flex items-stretch">
          <Carousel
            className="w-full relative flex-1 flex flex-col justify-end"
            opts={{ align: "start", loop: true }}
          >
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="max-w-[1140px] mx-auto px-4 sm:px-6 min-h-[calc(100svh-104px)] flex items-center py-16">
                    <div className="max-w-2xl">
                      <h1 className="font-display text-3xl sm:text-5xl font-normal leading-[1.18] text-accent-ink mb-5">
                        {slide.title}
                      </h1>
                      <p className="text-sm sm:text-base text-accent-ink/90 leading-relaxed mb-8 max-w-xl">
                        {slide.description}
                      </p>
                      <div className="flex flex-wrap gap-3">
                        <Link
                          href="/under-construction"
                          className="inline-flex items-center justify-center bg-paper hover:bg-paper-2 text-accent-deep rounded-card px-5 py-2.5 text-xs font-semibold transition-colors"
                        >
                          {slide.primaryButton}
                        </Link>
                        <Link
                          href="/under-construction"
                          className="inline-flex items-center justify-center bg-transparent border border-accent-ink/75 text-accent-ink hover:bg-paper hover:text-accent-deep rounded-card px-5 py-2.5 text-xs font-semibold transition-colors"
                        >
                          {slide.secondaryButton}
                        </Link>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-accent-dark hover:bg-accent text-accent-ink border border-accent-ink/30 rounded-card h-9 w-9" />
            <CarouselNext className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-accent-dark hover:bg-accent text-accent-ink border border-accent-ink/30 rounded-card h-9 w-9" />
          </Carousel>
        </section>

        {/* Stories & Programs and Events (Exact Harvard Alumni 2-Column Proportions) */}
        <section id="updates" className="py-14 sm:py-16 bg-paper-2">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              {/* Left Column: Stories */}
              <div className="lg:col-span-6">
                <h2 className="font-display text-2xl font-bold text-ink mb-7">
                  Stories
                </h2>

                <div className="space-y-8">
                  {stories.map((story, index) => (
                    <article
                      key={index}
                      className="grid grid-cols-[110px_minmax(0,1fr)] sm:grid-cols-[140px_minmax(0,1fr)] gap-5 items-start"
                    >
                      <Link
                        href="/under-construction"
                        aria-label={story.title}
                        className="block aspect-square bg-paper-3 border border-rule overflow-hidden group"
                      >
                        <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-300">
                          <Image
                            src="/logo.png"
                            alt="PUP Seal"
                            width={34}
                            height={34}
                            className="opacity-85 mb-1.5"
                          />
                          <span className="text-xs text-ink-2">
                            {story.label}
                          </span>
                        </div>
                      </Link>

                      <div className="min-w-0">
                        <p className="text-xs text-muted mb-1">{story.date}</p>
                        <h3 className="font-display text-xl font-normal text-ink leading-[1.3] mb-2">
                          <Link
                            href="/under-construction"
                            className="hover:text-accent hover:underline"
                          >
                            {story.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-ink-2 leading-relaxed">
                          {story.excerpt}
                        </p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-8">
                  <Link
                    href="/under-construction"
                    className="inline-flex items-center justify-center bg-paper border border-accent text-accent hover:bg-accent hover:text-accent-ink rounded-card px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    View all stories
                  </Link>
                </div>
              </div>

              {/* Right Column: Programs & Events */}
              <div className="lg:col-span-6">
                <h2 className="font-display text-2xl font-bold text-ink mb-7">
                  Programs &amp; Events
                </h2>

                <div className="space-y-7">
                  {programsAndEvents.map((event, index) => (
                    <article
                      key={index}
                      className="grid grid-cols-[44px_minmax(0,1fr)] gap-4 items-start"
                    >
                      <div className="text-center pt-0.5">
                        <p className="text-xs text-muted leading-none mb-1">
                          {event.month}
                        </p>
                        <p className="text-2xl font-bold text-ink leading-none num">
                          {event.day}
                        </p>
                      </div>

                      <div className="min-w-0">
                        <p className="text-xs text-muted mb-1">{event.meta}</p>
                        <h3 className="font-display text-xl font-normal text-ink leading-[1.3] mb-1">
                          <Link
                            href="/under-construction"
                            className="hover:text-accent hover:underline"
                          >
                            {event.title}
                          </Link>
                        </h3>
                        <p className="text-xs text-ink-2">{event.host}</p>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/under-construction"
                    className="inline-flex items-center justify-center bg-paper border border-accent text-accent hover:bg-accent hover:text-accent-ink rounded-card px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    View all upcoming events
                  </Link>
                  <Link
                    href="/under-construction"
                    className="inline-flex items-center justify-center bg-paper border border-accent text-accent hover:bg-accent hover:text-accent-ink rounded-card px-4 py-2 text-xs font-semibold transition-colors"
                  >
                    View featured programs
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Alumni Officers Section */}
        <section id="officers" className="py-14 sm:py-16 bg-paper border-t border-rule">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-ink mb-8">
              Alumni Officers
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {alumniOfficers.map((officer, index) => (
                <div
                  key={index}
                  className="bg-paper-2 border border-rule p-6 hover:border-accent/60 transition-colors"
                >
                  <div className="w-14 h-14 mb-4 rounded-full bg-paper-3 border border-rule flex items-center justify-center">
                    <User className="w-6 h-6 text-ink-2" />
                  </div>
                  <h3 className="font-display text-lg font-normal text-ink mb-1">
                    {officer.name}
                  </h3>
                  <p className="text-xs font-semibold text-accent mb-0.5">
                    {officer.position}
                  </p>
                  <p className="text-xs text-muted">{officer.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey Through Time */}
        <section id="timeline" className="py-14 sm:py-16 bg-paper-2 border-t border-rule">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
            <h2 className="font-display text-2xl font-bold text-ink mb-8">
              Our Journey Through Time
            </h2>

            <div className="divide-y divide-rule border-y border-rule">
              {timelineEvents.map((event, index) => (
                <div
                  key={index}
                  className="py-5 grid grid-cols-1 sm:grid-cols-[96px_minmax(0,1fr)] gap-2 sm:gap-6 items-baseline"
                >
                  <span className="font-display text-xl font-bold text-accent num">
                    {event.year}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-normal text-ink mb-1">
                      {event.event}
                    </h3>
                    <p className="text-sm text-ink-2 leading-relaxed">
                      {event.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Batch Photos Archive */}
        <section id="gallery" className="py-14 sm:py-16 bg-paper border-t border-rule">
          <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
              <h2 className="font-display text-2xl font-bold text-ink">
                Batch Photos
              </h2>
              <p className="text-xs text-muted">
                Recent graduating classes of the College of Engineering
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {batchPhotos.map((batch, index) => (
                <Link
                  key={index}
                  href="/under-construction"
                  className="group bg-paper-2 border border-rule overflow-hidden hover:border-accent/60 transition-colors block"
                >
                  <div className="h-36 bg-paper-3 flex items-center justify-center border-b border-rule">
                    <div className="text-center text-ink-2">
                      <Users className="w-7 h-7 text-accent/80 mx-auto mb-1.5" />
                      <span className="text-xs">View class gallery</span>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <div>
                      <h3 className="font-display text-base font-normal text-ink group-hover:text-accent transition-colors">
                        {batch.year}
                      </h3>
                      <p className="text-xs text-muted mt-0.5 num">
                        {batch.count} registered graduates
                      </p>
                    </div>
                    <GraduationCap className="w-4 h-4 text-muted" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Dark Institutional Footer with PUP Gold Border */}
      <footer
        id="contact"
        className="bg-surface-darker text-surface-dark-ink border-t-4 border-gold"
      >
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-14">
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
            className="bg-accent hover:bg-accent-dark text-accent-ink h-12 w-12 rounded-full flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-5 h-5" />
          </Button>
        ) : (
          <div className="w-84 sm:w-92 h-[440px] bg-paper border border-rule flex flex-col">
            <div className="bg-accent text-accent-ink px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4" />
                <p className="text-xs font-semibold">PUP Alumni Assistant</p>
              </div>
              <button
                onClick={() => setShowChat(false)}
                aria-label="Close chat"
                className="text-accent-ink/80 hover:text-accent-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-paper-2">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2 ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[80%] px-3 py-2 text-xs leading-relaxed ${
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

            <div className="p-2.5 border-t border-rule bg-paper flex gap-2">
              <Input
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-1 rounded-card text-xs h-8"
                onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
              />
              <Button
                onClick={handleChatSend}
                size="icon"
                className="bg-accent hover:bg-accent-dark text-accent-ink rounded-card h-8 w-8 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
