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
      kicker: "Polytechnic University of the Philippines · College of Engineering",
      title: "Welcome to the PUP CE Alumni Network",
      description:
        "Connect with fellow graduates, access career opportunities, and stay engaged with the Polytechnic University of the Philippines College of Engineering community.",
      primaryButton: "Join Alumni Network",
      secondaryButton: "Explore Directory",
    },
    {
      kicker: "Lifelong Connection · The Country's 1st PolytechnicU",
      title: "Build Your Professional Network",
      description:
        "Access our comprehensive alumni directory and connect with thousands of engineering graduates across industries, disciplines, and leadership roles worldwide.",
      primaryButton: "Browse Directory",
      secondaryButton: "Learn More",
    },
    {
      kicker: "Career & Mentorship",
      title: "Advance Your Engineering Career",
      description:
        "Discover exclusive job opportunities, mentorship programs, and continuing professional development resources tailored for PUPCE engineering alumni.",
      primaryButton: "Find Opportunities",
      secondaryButton: "View Events",
    },
  ];

  const featuredPillars = [
    {
      kicker: "COMMUNITY",
      title: "Alumni Directory",
      description:
        "Reconnect with classmates from Civil, Mechanical, Electrical, Electronics, Computer, Chemical, and Industrial Engineering.",
      action: "Register to Access",
      onClick: () => setShowRegistration(true),
    },
    {
      kicker: "PROGRAMS & EVENTS",
      title: "Homecomings & Seminars",
      description:
        "Join annual career festivals, technical symposia, and batch reunions hosted by the College of Engineering.",
      href: "#updates",
      action: "View Upcoming Events",
    },
    {
      kicker: "PUBLICATIONS",
      title: "Layag Magazine & News",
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
    <div className="min-h-screen bg-white text-[#1e1e1e] flex flex-col">
      {/* Harvard-style Utility Top Bar with PUP Institutional Links */}
      <div className="bg-[#1e1e1e] text-[#d4d4d4] text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between">
          <div className="flex items-center space-x-5">
            <a
              href="https://www.pup.edu.ph"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors inline-flex items-center gap-1"
            >
              PUP.EDU.PH
              <ExternalLink className="w-3 h-3 opacity-70" />
            </a>
            <a
              href="https://www.pup.edu.ph/layag"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1 hover:text-white transition-colors"
            >
              Layag Magazine
            </a>
            <span className="hidden md:inline text-white/30">|</span>
            <span className="hidden md:inline text-[#e5c158] tracking-wide font-medium">
              The Country&apos;s 1st PolytechnicU
            </span>
          </div>
          <div className="flex items-center space-x-5 font-semibold tracking-wide">
            <button
              onClick={() => setShowRegistration(true)}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Community Login
            </button>
            <button
              onClick={() => setShowRegistration(true)}
              className="text-[#e5c158] hover:text-white transition-colors cursor-pointer"
            >
              Register
            </button>
          </div>
        </div>
      </div>

      {/* Primary Institutional Navigation Header */}
      <header className="bg-white sticky top-0 z-40 border-b border-[#e5e2dc] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#" className="flex items-center space-x-3.5 group">
              <Image
                src="/logo.png"
                alt="Polytechnic University of the Philippines Seal"
                width={48}
                height={48}
                className="shrink-0"
              />
              <div className="leading-tight">
                <p className="font-display text-sm sm:text-base font-bold tracking-wide text-[#800000] uppercase">
                  PUP Alumni Network
                </p>
                <p className="text-xs sm:text-sm text-[#4a4a4a] font-normal">
                  College of Engineering
                </p>
              </div>
            </a>

            {/* Desktop Primary Navigation */}
            <nav
              aria-label="Primary"
              className="hidden lg:flex items-center space-x-7 text-sm font-semibold text-[#2d2d2d]"
            >
              <a
                href="#community"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Community
              </a>
              <a
                href="#updates"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Programs &amp; Events
              </a>
              <a
                href="#officers"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Officers
              </a>
              <a
                href="#timeline"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Heritage
              </a>
              <a
                href="#gallery"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Batch Archive
              </a>
              <a
                href="#contact"
                className="hover:text-[#800000] transition-colors py-1 border-b-2 border-transparent hover:border-[#800000]"
              >
                Contact
              </a>
              <Button
                onClick={() => setShowRegistration(true)}
                className="bg-[#800000] hover:bg-[#5c0000] text-white rounded-none px-5 py-2.5 text-xs uppercase tracking-wider font-semibold cursor-pointer"
              >
                Register Now
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 text-[#1e1e1e] hover:text-[#800000] transition-colors"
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
          <div className="lg:hidden bg-[#f7f6f2] border-t border-[#e5e2dc] px-4 py-5 space-y-3 text-sm font-semibold">
            <a
              href="#community"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Community
            </a>
            <a
              href="#updates"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Programs &amp; Events
            </a>
            <a
              href="#officers"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Officers
            </a>
            <a
              href="#timeline"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Heritage
            </a>
            <a
              href="#gallery"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Batch Archive
            </a>
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="block py-2 text-[#1e1e1e] hover:text-[#800000]"
            >
              Contact
            </a>
            <Button
              onClick={() => {
                setMobileMenuOpen(false);
                setShowRegistration(true);
              }}
              className="w-full bg-[#800000] hover:bg-[#5c0000] text-white rounded-none uppercase tracking-wider text-xs py-3"
            >
              Register Now
            </Button>
          </div>
        )}
      </header>

      <main id="main-content" className="flex-1">
        {/* Editorial Full-Bleed Hero Carousel (Harvard Alumni layout + PUP Maroon & Gold) */}
        <section className="relative bg-[#3d0000] text-white overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
              backgroundSize: "64px 64px",
            }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#2b0000]/95 via-[#5c0000]/85 to-[#800000]/75"
          />

          <Carousel className="w-full relative" opts={{ align: "start", loop: true }}>
            <CarouselContent>
              {slides.map((slide, index) => (
                <CarouselItem key={index}>
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
                    <div className="max-w-3xl">
                      <div className="flex items-center gap-3 mb-6">
                        <span className="h-[2px] w-10 bg-[#c99700]" />
                        <p className="text-xs sm:text-sm uppercase tracking-[0.18em] text-[#e5c158] font-semibold">
                          {slide.kicker}
                        </p>
                      </div>
                      <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] font-bold leading-[1.15] tracking-tight text-white mb-6">
                        {slide.title}
                      </h1>
                      <p className="text-base sm:text-lg text-[#f0e6e6] leading-relaxed mb-10 max-w-2xl font-light">
                        {slide.description}
                      </p>
                      <div className="flex flex-col sm:flex-row gap-4">
                        <Button
                          size="lg"
                          onClick={() => setShowRegistration(true)}
                          className="bg-[#c99700] hover:bg-[#b08400] text-[#1e1e1e] font-bold rounded-none px-8 py-6 text-xs uppercase tracking-[0.14em] cursor-pointer"
                        >
                          {slide.primaryButton}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                        <Button
                          variant="outline"
                          size="lg"
                          onClick={() => setShowRegistration(true)}
                          className="bg-transparent border border-white/70 text-white hover:bg-white hover:text-[#5c0000] rounded-none px-8 py-6 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer"
                        >
                          {slide.secondaryButton}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-[#800000] text-white border border-white/30 rounded-none h-11 w-11" />
            <CarouselNext className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 bg-black/30 hover:bg-[#800000] text-white border border-white/30 rounded-none h-11 w-11" />
          </Carousel>
          <div className="h-1.5 bg-[#c99700]" />
        </section>

        {/* Harvard-style Editorial Pathways Strip */}
        <section id="community" className="bg-[#f7f6f2] border-b border-[#e5e2dc]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {featuredPillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="bg-white border-t-4 border-[#800000] p-8 shadow-xs flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#800000] mb-3">
                      {pillar.kicker}
                    </p>
                    <h2 className="font-serif text-xl font-bold text-[#1e1e1e] mb-3">
                      {pillar.title}
                    </h2>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed mb-6">
                      {pillar.description}
                    </p>
                  </div>
                  {pillar.onClick ? (
                    <button
                      onClick={pillar.onClick}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] text-[#800000] hover:text-[#5c0000] group cursor-pointer"
                    >
                      {pillar.action}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                  ) : (
                    <a
                      href={pillar.href}
                      target={pillar.external ? "_blank" : undefined}
                      rel={pillar.external ? "noopener noreferrer" : undefined}
                      className="inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] text-[#800000] hover:text-[#5c0000] group"
                    >
                      {pillar.action}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Latest Updates (News & Events — Editorial 3-Column Grid) */}
        <section id="updates" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#e5e2dc] pb-6 mb-12 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#800000] mb-2">
                  Programs &amp; Announcements
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1e1e1e]">
                  Latest Updates
                </h2>
              </div>
              <a
                href="https://www.pup.edu.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs font-bold uppercase tracking-[0.14em] text-[#800000] hover:underline"
              >
                All PUP News
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {latestUpdates.map((item, index) => (
                <article
                  key={index}
                  className="border border-[#e5e2dc] bg-white p-7 flex flex-col justify-between hover:border-[#800000]/50 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs mb-4">
                      <span className="font-bold uppercase tracking-[0.14em] text-[#800000]">
                        {item.category}
                      </span>
                      <span className="text-[#666] inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-[#c99700]" />
                        {item.date}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl font-bold text-[#1e1e1e] mb-3 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#4a4a4a] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-[#f0ede6]">
                    <button
                      onClick={() => setShowRegistration(true)}
                      className="text-xs font-bold uppercase tracking-[0.12em] text-[#1e1e1e] hover:text-[#800000] inline-flex items-center cursor-pointer"
                    >
                      Learn More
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
          className="py-20 bg-[#f7f6f2] border-y border-[#e5e2dc]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#800000] mb-2">
                Leadership
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1e1e1e] mb-4">
                Alumni Officers
              </h2>
              <div className="w-16 h-0.5 bg-[#c99700] mx-auto" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {alumniOfficers.map((officer, index) => (
                <div
                  key={index}
                  className="bg-white border border-[#e5e2dc] p-8 text-center hover:border-[#800000] transition-colors"
                >
                  <div className="w-24 h-24 mx-auto mb-5 rounded-full bg-[#800000] border-4 border-[#f7f6f2] outline outline-1 outline-[#c99700]/60 flex items-center justify-center">
                    <User className="w-10 h-10 text-white/90" />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#800000] mb-1.5">
                    {officer.position}
                  </p>
                  <h3 className="font-serif text-lg font-bold text-[#1e1e1e] mb-1">
                    {officer.name}
                  </h3>
                  <p className="text-xs text-[#666]">{officer.year}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Journey Through Time (Editorial Timeline) */}
        <section id="timeline" className="py-20 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#800000] mb-2">
                Heritage &amp; Milestones
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1e1e1e] mb-4">
                Our Journey Through Time
              </h2>
              <div className="w-16 h-0.5 bg-[#c99700] mx-auto" />
            </div>

            <div className="relative">
              {/* Vertical spine */}
              <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-[#d6d1c7]" />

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
                        <div className="border border-[#e5e2dc] bg-[#f7f6f2] p-6 hover:border-[#800000] transition-colors">
                          <div
                            className={`flex items-center gap-3 mb-2 ${
                              isLeft ? "md:justify-end" : "md:justify-start"
                            }`}
                          >
                            <span className="font-serif text-2xl font-bold text-[#800000]">
                              {event.year}
                            </span>
                            <ImageIcon className="w-4 h-4 text-[#c99700]" />
                          </div>
                          <h3 className="font-serif text-lg font-bold text-[#1e1e1e] mb-2">
                            {event.event}
                          </h3>
                          <p className="text-sm text-[#4a4a4a] leading-relaxed">
                            {event.summary}
                          </p>
                        </div>
                      </div>

                      {/* Center marker */}
                      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-[#800000] border-4 border-white ring-1 ring-[#c99700]" />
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
          className="py-20 bg-[#f7f6f2] border-t border-[#e5e2dc]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#e5e2dc] pb-6 mb-12 gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#800000] mb-2">
                  Class Archives
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1e1e1e]">
                  Batch Photos
                </h2>
              </div>
              <p className="text-sm text-[#4a4a4a]">
                Browse memories from recent graduating classes of the College of
                Engineering.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {batchPhotos.map((batch, index) => (
                <div
                  key={index}
                  onClick={() => setShowRegistration(true)}
                  className="group bg-white border border-[#e5e2dc] overflow-hidden cursor-pointer hover:border-[#800000] transition-colors"
                >
                  <div className="h-48 bg-[#2b0000] relative flex items-center justify-center overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#800000]/80 to-[#2b0000]/95 group-hover:scale-105 transition-transform duration-500" />
                    <div className="relative text-center text-white">
                      <Users className="w-10 h-10 text-[#e5c158] mx-auto mb-2" />
                      <span className="text-xs uppercase tracking-[0.16em] text-white/85">
                        View Class Gallery
                      </span>
                    </div>
                  </div>
                  <div className="p-5 flex items-center justify-between">
                    <div>
                      <h3 className="font-serif text-lg font-bold text-[#1e1e1e] group-hover:text-[#800000] transition-colors">
                        {batch.year}
                      </h3>
                      <p className="text-xs text-[#666] mt-0.5">
                        {batch.count} registered graduates
                      </p>
                    </div>
                    <GraduationCap className="w-5 h-5 text-[#800000]/70" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Institutional Call-to-Action Band */}
        <section className="bg-[#800000] text-white py-16">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c158] mb-3">
              Mula Sa Iyo, Para Sa Bayan
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold mb-4">
              Stay Connected with Your Fellow PUP Engineers
            </h2>
            <p className="text-sm sm:text-base text-[#f0e6e6] max-w-2xl mx-auto mb-8 font-light">
              Update your alumni record to receive invitations to College of
              Engineering reunions, career fairs, and mentorship opportunities.
            </p>
            <Button
              size="lg"
              onClick={() => setShowRegistration(true)}
              className="bg-[#c99700] hover:bg-[#b08400] text-[#1e1e1e] font-bold rounded-none px-10 py-6 text-xs uppercase tracking-[0.16em] cursor-pointer"
            >
              Register as an Alumnus
            </Button>
          </div>
        </section>
      </main>

      {/* Harvard-style Dark Institutional Footer with PUP Maroon & Gold Branding */}
      <footer
        id="contact"
        className="bg-[#1e1e1e] text-[#d4d4d4] border-t-4 border-[#c99700]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image
                  src="/logo.png"
                  alt="PUP Logo"
                  width={44}
                  height={44}
                  className="shrink-0"
                />
                <div>
                  <h3 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                    PUP Alumni Network
                  </h3>
                  <p className="text-xs text-[#e5c158]">
                    College of Engineering
                  </p>
                </div>
              </div>
              <p className="text-sm text-[#b0b0b0] leading-relaxed">
                Connecting engineering graduates and fostering lifelong
                relationships within the Polytechnic University of the
                Philippines community.
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Quick Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="#updates"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Programs &amp; Events
                  </a>
                </li>
                <li>
                  <a
                    href="#officers"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Alumni Officers
                  </a>
                </li>
                <li>
                  <a
                    href="#timeline"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Heritage &amp; Timeline
                  </a>
                </li>
                <li>
                  <a
                    href="#gallery"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Batch Archive
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Resources
              </h4>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <a
                    href="https://www.facebook.com/groups/pupalumni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Alumni Facebook Group
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph/layag"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    Layag Magazine
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e5c158] transition-colors"
                  >
                    PUP Official Website
                  </a>
                </li>
                <li>
                  <button
                    onClick={() => setShowChat(true)}
                    className="hover:text-[#e5c158] transition-colors cursor-pointer"
                  >
                    Alumni Support
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-white mb-4">
                Contact
              </h4>
              <ul className="space-y-3 text-sm text-[#b0b0b0]">
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#e5c158] shrink-0 mt-0.5" />
                  <span>
                    Polytechnic University of the Philippines
                    <br />
                    College of Engineering, Sta. Mesa, Manila
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#e5c158] shrink-0" />
                  <a
                    href="mailto:alumni@pup.edu.ph"
                    className="hover:text-white transition-colors"
                  >
                    alumni@pup.edu.ph
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8f8f8f]">
            <p>
              &copy; {new Date().getFullYear()} PUP College of Engineering
              Alumni Network. All rights reserved.
            </p>
            <p className="text-[#e5c158]/80 font-display tracking-wider uppercase">
              Polytechnic University of the Philippines
            </p>
          </div>
        </div>
      </footer>

      {/* Alumni Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md max-h-[90vh] overflow-y-auto border-t-4 border-[#800000] shadow-2xl">
            <div className="p-6 border-b border-[#e5e2dc] flex items-start justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#800000] mb-1">
                  PUPCE Alumni Network
                </p>
                <h2 className="font-serif text-2xl font-bold text-[#1e1e1e]">
                  Alumni Registration
                </h2>
              </div>
              <button
                onClick={() => setShowRegistration(false)}
                aria-label="Close registration modal"
                className="p-1 text-[#666] hover:text-[#1e1e1e] cursor-pointer"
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
                    className="w-full h-9 px-3 border border-input bg-transparent text-sm rounded-none focus:outline-none focus:ring-1 focus:ring-[#800000]"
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
                  className="w-full bg-[#800000] hover:bg-[#5c0000] text-white rounded-none uppercase tracking-wider text-xs font-bold py-5 cursor-pointer"
                >
                  Submit Registration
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
            className="bg-[#800000] hover:bg-[#5c0000] text-white h-13 w-13 rounded-full shadow-lg border-2 border-[#c99700] flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        ) : (
          <div className="w-88 sm:w-96 h-[480px] bg-white border border-[#e5e2dc] shadow-2xl flex flex-col">
            <div className="bg-[#800000] text-white px-4 py-3.5 flex items-center justify-between border-b-2 border-[#c99700]">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-white/15 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#e5c158]" />
                </div>
                <div>
                  <p className="text-sm font-bold leading-tight">
                    PUP Alumni Assistant
                  </p>
                  <p className="text-[11px] text-white/75">
                    College of Engineering
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowChat(false)}
                aria-label="Close chat"
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#f7f6f2]">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-2.5 ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.type === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-[#800000]/10 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-[#800000]" />
                    </div>
                  )}
                  <div
                    className={`max-w-[78%] px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.type === "user"
                        ? "bg-[#800000] text-white"
                        : "bg-white border border-[#e5e2dc] text-[#1e1e1e]"
                    }`}
                  >
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-3 border-t border-[#e5e2dc] bg-white flex gap-2">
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
                className="bg-[#800000] hover:bg-[#5c0000] text-white rounded-none cursor-pointer"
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
