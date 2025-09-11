"use client";
import Image from "next/image";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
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
  MessageCircle,
  X,
  Send,
  User,
  Users,
  Image as ImageIcon,
  Bot,
} from "lucide-react";

export default function Home() {
  const [showRegistration, setShowRegistration] = useState(false);
  const [showChat, setShowChat] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    {
      type: "bot",
      message:
        "Hello! I'm your PUP Alumni Assistant. How can I help you today?",
    },
  ]);
  const [chatInput, setChatInput] = useState("");

  const slides = [
    {
      title: "Welcome to the",
      subtitle: "PUP CE Alumni Network",
      description:
        "Connect with fellow graduates, access career opportunities, and stay engaged with the Polytechnic University of the Philippines College of Engineering community.",
      primaryButton: "Join Alumni Network",
      secondaryButton: "Explore Directory",
      background: "from-red-50 to-[#800000]/10",
    },
    {
      title: "Build Your",
      subtitle: "Professional Network",
      description:
        "Access our comprehensive alumni directory and connect with thousands of engineering graduates across various industries and career levels.",
      primaryButton: "Browse Directory",
      secondaryButton: "Learn More",
      background: "from-[#800000]/5 to-red-100/80",
    },
    {
      title: "Advance Your",
      subtitle: "Engineering Career",
      description:
        "Discover exclusive job opportunities, mentorship programs, and career development resources tailored for PUPCE engineering alumni.",
      primaryButton: "Find Opportunities",
      secondaryButton: "View Jobs",
      background: "from-red-100/60 to-[#800000]/15",
    },
  ];

  const alumniOfficers = [
    {
      name: "Dr. Manuel M. Muhi",
      position: "President",
      year: "Class of 19**",
      image: "/api/placeholder/150/150",
    },
    {
      name: "Dr. Remedios G. Ado",
      position: "Vice President",
      year: "Class of 19**",
      image: "/api/placeholder/150/150",
    },
    {
      name: "Engr. ****",
      position: "Secretary",
      year: "Class of 20**",
      image: "/api/placeholder/150/150",
    },
    {
      name: "Engr. ****",
      position: "Treasurer",
      year: "Class of 19**",
      image: "/api/placeholder/150/150",
    },
  ];

  const timelineEvents = [
    {
      year: 1994,
      event: "First Engineering Graduation",
      image: "/api/placeholder/200/150",
    },
    {
      year: 2000,
      event: "Millennium Batch Celebration",
      image: "/api/placeholder/200/150",
    },
    {
      year: 2010,
      event: "Alumni Association Founding",
      image: "/api/placeholder/200/150",
    },
    {
      year: 2020,
      event: "Digital Alumni Platform Launch",
      image: "/api/placeholder/200/150",
    },
    {
      year: 2024,
      event: "30th Anniversary Celebration",
      image: "/api/placeholder/200/150",
    },
  ];

  const batchPhotos = [
    { year: "Class of 2024", count: 45, image: "/api/placeholder/300/200" },
    { year: "Class of 2023", count: 52, image: "/api/placeholder/300/200" },
    { year: "Class of 2022", count: 38, image: "/api/placeholder/300/200" },
    { year: "Class of 2021", count: 41, image: "/api/placeholder/300/200" },
    { year: "Class of 2020", count: 47, image: "/api/placeholder/300/200" },
    { year: "Class of 2019", count: 55, image: "/api/placeholder/300/200" },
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
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-[#800000]/10 relative">
      {/* Navigation Header */}
      <nav className="bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-3">
              <Image src="/logo.png" alt="PUP Logo" width={40} height={40} />
              <div>
                <h1 className="text-xl font-bold text-foreground">
                  ALUMNI NETWORK
                </h1>
                <p className="text-sm text-muted-foreground">
                  College of Engineering
                </p>
              </div>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#"
                className="text-[#800000] border-b-2 border-[#800000] pb-1 font-medium"
              >
                Home
              </a>
              <a
                href="https://www.pup.edu.ph"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                PUP Website
              </a>
              <a
                href="https://www.pup.edu.ph/layag"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Layag Magazine
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Events
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                News
              </a>
              <a
                href="#"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Contact
              </a>
              <Button
                onClick={() => setShowRegistration(true)}
                className="bg-[#800000] text-white px-4 py-2 rounded-md hover:bg-[#600000] transition-colors"
              >
                Register Now
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Carousel */}
      <section className="relative overflow-hidden">
        <Carousel className="w-full" opts={{ align: "start", loop: true }}>
          <CarouselContent>
            {slides.map((slide, index) => (
              <CarouselItem key={index}>
                <div
                  className={`bg-gradient-to-br ${slide.background} transition-all duration-700 ease-in-out`}
                >
                  <div className="relative py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                      <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6 transition-all duration-500">
                          {slide.title}
                          <span className="block text-[#800000]">
                            {slide.subtitle}
                          </span>
                        </h1>
                        <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto transition-all duration-500">
                          {slide.description}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                          <Button
                            size="lg"
                            onClick={() => setShowRegistration(true)}
                            className="bg-gradient-to-r from-[#800000] to-[#600000] text-white px-8 py-4 font-semibold hover:from-[#600000] hover:to-[#400000] transition-all duration-300 shadow-lg"
                          >
                            {slide.primaryButton}
                          </Button>
                          <Button
                            variant="outline"
                            size="lg"
                            className="px-8 py-4 font-semibold border-2 border-[#800000] text-[#800000] hover:bg-[#800000] hover:text-white transition-colors"
                          >
                            {slide.secondaryButton}
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 border-none" />
          <CarouselNext className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-white/80 hover:bg-white rounded-full p-3 shadow-lg transition-all duration-200 border-none" />
        </Carousel>
      </section>

      {/* Alumni Officers Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Alumni Officers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {alumniOfficers.map((officer, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-lg transition-all duration-300 border border-[#800000]/10"
              >
                <CardHeader className="pb-4">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-[#800000] to-[#600000]">
                    <div className="w-full h-full flex items-center justify-center">
                      <User className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  <CardTitle className="text-lg">{officer.name}</CardTitle>
                  <CardDescription className="text-[#800000] font-medium">
                    {officer.position}
                  </CardDescription>
                  <p className="text-sm text-muted-foreground">
                    {officer.year}
                  </p>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Timeline */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-red-50 to-[#800000]/5">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Our Journey Through Time
          </h2>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px h-full w-0.5 bg-gradient-to-b from-[#800000] to-[#600000]"></div>
            {timelineEvents.map((event, index) => (
              <div
                key={index}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "justify-start" : "justify-end"
                } mb-8`}
              >
                <div
                  className={`w-5/12 ${
                    index % 2 === 0 ? "pr-8 text-right" : "pl-8 text-left"
                  }`}
                >
                  <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-3 mb-3">
                        <ImageIcon className="w-5 h-5 text-[#800000]" />
                        <Badge className="bg-[#800000] text-white">
                          {event.year}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-2">
                        {event.event}
                      </h3>
                      <div className="w-full h-20 bg-gradient-to-br from-[#800000]/10 to-[#600000]/10 rounded-lg flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-[#800000]/50" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#800000] rounded-full border-4 border-white shadow-lg"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Batch Photos Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Batch Photos
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {batchPhotos.map((batch, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-all duration-300 cursor-pointer hover:scale-105 overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-[#800000]/20 to-[#600000]/20 flex items-center justify-center">
                  <div className="text-center">
                    <Users className="w-12 h-12 text-[#800000] mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">
                      Click to view photos
                    </p>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-lg text-[#800000]">
                    {batch.year}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {batch.count} graduates
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Updates */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">
            Latest Updates
          </h2>
          <div className="space-y-6">
            <Card className="border-l-4 border-[#800000]">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    March 08, 2025
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-[#800000]/10 text-[#800000]"
                  >
                    Event
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  2025 Career Fest (Part 1)
                </h3>
                <p className="text-muted-foreground">
                  Join us for our annual career festival featuring top employers
                  and networking opportunities.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-[#600000]">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    November 11, 2024
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-[#600000]/10 text-[#600000]"
                  >
                    Workshop
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Labor Laws and Standards Orientation
                </h3>
                <p className="text-muted-foreground">
                  Comprehensive online orientation covering current labor laws
                  and workplace standards.
                </p>
              </CardContent>
            </Card>
            <Card className="border-l-4 border-[#400000]">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    June 13, 2024
                  </span>
                  <Badge
                    variant="secondary"
                    className="bg-[#400000]/10 text-[#400000]"
                  >
                    Career
                  </Badge>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Career Development Talk 2024
                </h3>
                <p className="text-muted-foreground">
                  Professional development session focusing on industry trends
                  and career advancement strategies.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#800000] text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Image src="/logo.png" alt="PUP Logo" width={40} height={40} />
                <div>
                  <h3 className="text-lg font-bold">ALUMNI NETWORK</h3>
                  <p className="text-red-100 text-sm">College of Engineering</p>
                </div>
              </div>
              <p className="text-red-100">
                Connecting engineering graduates and fostering lifelong
                relationships within the PUP community.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-red-100">
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Events
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    News
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Career Services
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Resources</h4>
              <ul className="space-y-2 text-red-100">
                <li>
                  <a
                    href="https://www.facebook.com/groups/pupalumni"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Alumni Facebook Group
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph/layag"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    Layag Magazine
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.pup.edu.ph"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    PUP Official Website
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition-colors">
                    Support
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-red-100 mb-2">
                Polytechnic University of the Philippines
              </p>
              <p className="text-red-100 mb-2">College of Engineering</p>
              <p className="text-red-100">alumni@pup.edu.ph</p>
            </div>
          </div>
          <div className="border-t border-red-300 mt-8 pt-8 text-center text-red-100">
            <p>
              &copy; 2025 PUP College of Engineering Alumni Network. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Alumni Registration Modal */}
      {showRegistration && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-2xl text-[#800000]">
                  Alumni Registration
                </CardTitle>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowRegistration(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <CardDescription>
                Join the PUP College of Engineering Alumni Network
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleRegistration} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="graduationYear">Graduation Year</Label>
                  <Input
                    id="graduationYear"
                    type="number"
                    placeholder="e.g., 2020"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="program">Engineering Program</Label>
                  <select
                    id="program"
                    className="w-full p-2 border rounded-md"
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
                <div className="space-y-2">
                  <Label htmlFor="currentJob">Current Position/Company</Label>
                  <Input id="currentJob" placeholder="Enter your current job" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="linkedin">LinkedIn Profile (Optional)</Label>
                  <Input
                    id="linkedin"
                    placeholder="https://linkedin.com/in/yourprofile"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-[#800000] hover:bg-[#600000] text-white"
                >
                  Register Now
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      )}

      {/* AI Chat Box */}
      <div className="fixed bottom-4 right-4 z-50">
        {!showChat ? (
          <Button
            onClick={() => setShowChat(true)}
            className="bg-gradient-to-r from-[#800000] to-[#600000] text-white h-14 w-14 rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 animate-pulse flex items-center justify-center"
          >
            <MessageCircle className="w-12 h-12" />
          </Button>
        ) : (
          <Card className="w-96 h-[500px] flex flex-col shadow-2xl rounded-xl p-0">
            {/* Header section */}
            <CardHeader className="bg-gradient-to-r from-[#800000] to-[#600000] text-white rounded-t-xl p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* Enlarged Bot Icon */}
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <Bot className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-lg font-semibold">
                    PUP Alumni Assistant
                  </CardTitle>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowChat(false)}
                  className="text-white hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </CardHeader>

            {/* Chat messages */}
            <CardContent className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 ${
                    msg.type === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  {msg.type === "bot" && (
                    <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                      <Bot className="w-5 h-5 text-slate-600" />
                    </div>
                  )}
                  <div
                    className={`max-w-xs p-3 rounded-2xl text-sm ${
                      msg.type === "user"
                        ? "bg-[#800000] text-white rounded-br-none"
                        : "bg-gray-200 text-gray-800 rounded-bl-none"
                    }`}
                  >
                    {msg.message}
                  </div>
                  {msg.type === "user" && (
                    <div className="w-8 h-8 rounded-full bg-slate-600 text-white flex items-center justify-center flex-shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                  )}
                </div>
              ))}
            </CardContent>

            {/* Chat input */}
            <div className="p-4 border-t bg-white rounded-b-xl">
              <div className="flex space-x-2">
                <Input
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Ask me anything..."
                  className="flex-1"
                  onKeyPress={(e) => e.key === "Enter" && handleChatSend()}
                />
                <Button
                  onClick={handleChatSend}
                  size="icon"
                  className="bg-[#800000] hover:bg-[#600000]"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
