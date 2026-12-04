"use client";

import Image from "next/image";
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
import { Label } from "@/components/ui/label";
import {
  ArrowRight,
  Bot,
  Calendar,
  ExternalLink,
  GraduationCap,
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
  const [showRegistration, setShowRegistration] = useState(false);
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
      action: "Register to access",
      onClick: () => setShowRegistration(true),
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

  const handleRegistration = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(
      "Registration submitted! You'll receive a confirmation email shortly."
    );
    setShowRegistration(false);
  };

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
      {/* Utility Top Bar with PUP Institutional Links */}
      <div className="bg-surface-dark text-surface-dark-ink text-xs border-b border-rule/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center gap-5">
            <a
              href="https://www.pup.edu.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent-ink transition-colors inline-flex items-center gap-1"
            >
              pup.edu.ph
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
            <a
              href="https://www.pup.edu.ph/layag"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 hover:text-accent-ink transition-colors"
            >
              Layag Magazine
            </a>
            <span className="hidden md:inline text-gold-soft font-medium">
              The Country&apos;s 1st PolytechnicU
            </span>
          </div>
          <div className="flex items-center gap-5 font-semibold">
            <button
              onClick={() => setShowRegistration(true)}
              className="hover:text-accent-ink transition-colors cursor-pointer"
            >
              Community login
            </button>
            <button
              onClick={() => setShowRegistration(true)}
              className="text-gold-soft hover:text-accent-ink transition-colors cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>
      </div>

      {/* Primary Institutional Navigation Header */}
      <header className="bg-paper sticky top-0 z-40 border-b border-rule">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center gap-3.5 group">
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
            </a>

            {/* Desktop Primary Navigation */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center gap-7 text-sm font-semibold text-ink"
            >
              <a
                href="#community"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Community
              </a>
              <a
                href="#updates"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Programs &amp; Events
              </a>
              <a
                href="#officers"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Officers
              </a>
              <a
                href="#timeline"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Heritage
              </a>
              <a
                href="#gallery"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Batch Archive
              </a>
              <a
                href="#contact"
                className="hover:text-accent transition-colors py-1 border-b-2 border-transparent hover:border-accent"
              >
                Contact
              </a>
              <Button
                onClick={() => setShowRegistration(true)}
                className="bg-accent hover:bg-accent-dark text-accent-ink rounded-none px-5 py-2.5 text-sm font-semibold cursor-pointer"
              >
                Register now
              </Button>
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
            <a
              href="#community"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Community
            </a>
            <a
              href="#updates"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Programs &amp; Events
            </a>
            <a
              href="#officers"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Officers
            </a>
            <a
              href="#timeline"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Heritage
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Batch Archive
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-ink hover:text-accent"
            >
              Contact
            </a>
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                setShowRegistration(true);
              }}
              className="w-full bg-accent hover:bg-accent-dark text-accent-ink rounded-none text-sm font-semibold py-3"
            >
              Register now
            </Button>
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
                        <Button
                          size="lg"
                          onClick={() => setShowRegistration(true)}
                          className="bg-gold hover:bg-gold-hover text-ink font-semibold rounded-none px-8 py-6 text-sm cursor-pointer"
                        >
                          {slide.primaryButton}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => setShowRegistration(true)}
                          className="bg-transparent border border-accent-ink/70 text-accent-ink hover:bg-paper hover:text-accent-dark rounded-none px-8 py-6 text-sm font-semibold cursor-pointer"
                        >
                          {slide.secondaryButton}
                        </Button>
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
                  {pillar.onClick ? (
                    <button
                      onClick={pillar.onClick}
                      className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-dark group cursor-pointer"
                    >
                      <span>{pillar.action}</span>
                      <ArrowRight className="w-4 h-4 ml-2 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                    </button>
                  ) : (
                    <a
                      href={pillar.href}
                      target={pillar.external ? "_blank" : undefined}
                      rel={pillar.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center text-sm font-semibold text-accent hover:text-accent-dark group"
                    >
                      <span>{pillar.action}</span>
                      <ArrowRight className="w-4 h-4 ml-2 motion-safe:group-hover:translate-x-1 motion-safe:transition-transform" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Updates */}
        <section id="updates" className="py-20 bg-paper">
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
                    <button
                      onClick={() => setShowRegistration(true)}
                      className="text-sm font-semibold text-ink hover:text-accent inline-flex items-center cursor-pointer"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Alumni Officers Section */}
        <section
          id="officers"
          className="py-20 bg-paper-2 border-y border-rule"
        >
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
                  className="bg-paper border border-rule p-8 hover:border-accent transition-colors"
                >
                  <div className="w-20 h-20 mb-5 rounded-full bg-accent border-4 border-paper-2 outline outline-1 outline-gold/60 flex items-center justify-center">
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
        <section id="timeline" className="py-20 bg-paper">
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
                        <div className="border border-rule bg-paper-2 p-6 hover:border-accent transition-colors">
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

                      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-accent border-4 border-paper ring-1 ring-gold" />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Batch Photos Archive */}
        <section
          id="gallery"
          className="py-20 bg-paper-2 border-t border-rule"
        >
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
                <div
                  key={index}
                  onClick={() => setShowRegistration(true)}
                  className="group bg-paper border border-rule overflow-hidden cursor-pointer hover:border-accent transition-colors"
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
                </div>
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
            <Button
              size="lg"
              onClick={() => setShowRegistration(true)}
              className="bg-gold hover:bg-gold-hover text-ink font-semibold rounded-none px-10 py-6 text-sm shrink-0 cursor-pointer"
            >
              Register as an alumnus
            </Button>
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
                  <a
                    href="#updates"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Programs &amp; Events
                  </a>
                </li>
                <li>
                  <a
                    href="#officers"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Alumni Officers
                  </a>
                </li>
                <li>
                  <a
                    href="#timeline"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Heritage &amp; Timeline
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="hover:text-gold-soft transition-colors"
                  >
                    Batch Archive
                  </a>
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

      {/* Alumni Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-surface-dark/70 flex items-center justify-center z-50 p-4">
          <div className="bg-paper w-full max-w-md max-h-[90vh] overflow-y-auto border-t-4 border-accent">
            <div className="p-6 border-b border-rule flex items-start justify-between">
              <div>
                <h2 className="font-display text-2xl font-bold text-ink">
                  Alumni Registration
                </h2>
                <p className="text-xs text-muted mt-1">
                  PUP College of Engineering Alumni Network
                </p>
              </div>
              <button
                onClick={() => setShowRegistration(false)}
                aria-label="Close registration modal"
                className="p-1 text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6">
              <form onSubmit={handleRegistration} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    className="rounded-none"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="rounded-none"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    className="rounded-none"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  <Input
                    id="graduationYear"
                    type="number"
                    placeholder="e.g., 2020"
                    className="rounded-none"
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="program">Engineering Program</Label>
                  <select
                    id="program"
                    className="w-full h-9 px-3 border border-rule bg-transparent text-sm rounded-none focus:outline-none focus:ring-1 focus:ring-accent"
                    required
                  >
                    <option value="">Select your program</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="Mechanical Engineering">
                      Mechanical Engineering
                    </option>
                    <option value="Electrical Engineering">
                      Electrical Engineering
                    </option>
                    <option value="Electronics Engineering">
                      Electronics Engineering
                    </option>
                    <option value="Computer Engineering">
                      Computer Engineering
                    </option>
                    <option value="Chemical Engineering">
                      Chemical Engineering
                    </option>
                    <option value="Industrial Engineering">
                      Industrial Engineering
                    </option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="currentJob">Current Position / Company</Label>
                  <Input
                    id="currentJob"
                    placeholder="Enter your current job"
                    className="rounded-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="linkedin">LinkedIn Profile (Optional)</Label>
                  <Input
                    id="linkedin"
                    placeholder="https://linkedin.com/in/yourprofile"
                    className="rounded-none"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-accent hover:bg-accent-dark text-accent-ink rounded-none text-sm font-semibold py-5 cursor-pointer"
                >
                  Submit registration
                </Button>
              </form>
            </div>
          </div>
        </div>
      )}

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
