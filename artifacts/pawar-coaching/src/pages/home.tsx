import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Link } from "wouter";
import { 
  BookOpen, GraduationCap, Users, Trophy, Target, ArrowRight,
  Menu, X, ChevronRight, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube,
  Quote, Star, ChevronUp, CheckCircle, Lightbulb, TrendingUp,
  Medal, Sparkles, BookMarked, Maximize2, ChevronLeft
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import useEmblaCarousel from "embla-carousel-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const AnimatedCounter = ({ from = 0, to, duration = 2, decimals = 0 }: { from?: number; to: number; duration?: number; decimals?: number }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (inView) {
      let start = from;
      const end = to;
      const totalMiliseconds = duration * 1000;
      const incrementTime = 16;
      const steps = Math.max(1, Math.floor(totalMiliseconds / incrementTime));
      const increment = (end - start) / steps;
      
      const timer = setInterval(() => {
        start += increment;
        if ((increment > 0 && start >= end) || (increment < 0 && start <= end)) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Number(start.toFixed(decimals)));
        }
      }, incrementTime);
      return () => clearInterval(timer);
    }
  }, [inView, to, from, duration, decimals]);

  return <span ref={ref}>{count.toFixed(decimals)}</span>;
};

const TopperCard = ({ name, score, exam, initials, year, color }: { name: string; score: string; exam: string; initials: string; year: string; color: string }) => (
  <motion.div variants={fadeUp} className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center relative overflow-hidden group min-w-[280px] shrink-0 border-t-4" style={{ borderTopColor: color }}>
    <div className="absolute top-0 w-full h-24 bg-gradient-to-b opacity-10" style={{ backgroundImage: `linear-gradient(to bottom, ${color}, transparent)` }}></div>
    <div className={`w-20 h-20 rounded-full flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg mb-4 z-10 border-4 border-white`} style={{ backgroundColor: color }}>
      {initials}
    </div>
    <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 z-10">
      <Star className="w-3 h-3 fill-yellow-700" /> Top
      <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="ml-1">
        <Sparkles className="w-3 h-3 text-yellow-500" />
      </motion.div>
    </div>
    <h4 className="text-xl font-display font-bold text-primary mb-1">{name}</h4>
    <div className="text-secondary font-bold text-2xl mb-1">{score}</div>
    <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{exam} {year}</div>
  </motion.div>
);

const FacultyCard = ({ name, subject, exp, initials, gradient }: { name: string; subject: string; exp: string; initials: string; gradient: string }) => (
  <motion.div variants={fadeUp} className="bg-white rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300 overflow-hidden relative pb-6 h-full">
    <div className={`w-full h-32 bg-gradient-to-br ${gradient} relative overflow-hidden transition-all duration-500 group-hover:scale-105 origin-top`}>
      <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.8)_0,transparent_50%)]"></div>
      <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
      <div className="absolute top-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg"></div>
    </div>
    <div className="relative -mt-12 w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden group-hover:scale-110 transition-transform duration-300 z-10 flex items-center justify-center text-3xl font-display font-bold text-white">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        {initials}
      </div>
    </div>
    <div className="mt-4 px-6 relative z-10">
      <h4 className="text-xl font-display font-bold text-primary mb-1 group-hover:text-secondary transition-colors">{name}</h4>
      <div className="text-secondary font-semibold text-sm mb-3">{subject} Expert</div>
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground bg-gray-50 px-4 py-2 rounded-full mx-auto w-max border border-gray-100 shadow-sm">
        <GraduationCap className="w-4 h-4 text-primary" />
        {exp}
      </div>
    </div>
    <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-secondary/20 rounded-3xl transition-all duration-300 pointer-events-none"></div>
  </motion.div>
);

const GalleryImage = ({ category, title, image, color }: { category: string; title: string; image: string; color: string }) => (
  <motion.div variants={fadeUp} className="relative group rounded-3xl overflow-hidden w-full h-full cursor-pointer">
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-100" />
    <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center z-10">
      <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-white mb-4 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-y-8 group-hover:translate-y-0 shadow-lg">
        <Maximize2 className="w-6 h-6" />
      </div>
      <h4 className="text-white font-display font-bold text-2xl drop-shadow-md translate-y-4 group-hover:translate-y-0 transition-transform duration-300">{title}</h4>
    </div>
    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-primary text-xs font-extrabold px-4 py-2 rounded-full shadow-lg z-10 uppercase tracking-wider">
      {category}
    </div>
  </motion.div>
);

const WEB3FORMS_ACCESS_KEY = "0cec8208-4200-4ba8-9195-9cf0b76073aa"; // Replace with your actual Web3Forms Access Key (e.g. from web3forms.com)

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [demoPhoneError, setDemoPhoneError] = useState("");
  const [demoStandard, setDemoStandard] = useState("");
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");
  const [inquiryPhoneError, setInquiryPhoneError] = useState("");
  const [inquiryEmail, setInquiryEmail] = useState("");
  const [inquiryCourse, setInquiryCourse] = useState("");
  const [inquiryMessage, setInquiryMessage] = useState("");

  const indianPhoneRegex = /^[6-9]\d{9}$/;

  const handlePhoneInput = (value: string) => value.replace(/\D/g, "").slice(0, 10);

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    if (emblaApi) {
      emblaApi.on("select", () => {
        setActiveTestimonial(emblaApi.selectedScrollSnap());
      });
      const interval = setInterval(() => {
        emblaApi.scrollNext();
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [emblaApi]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      setShowTopBtn(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Courses", href: "#courses" },
    { name: "Results", href: "#results" },
    { name: "Faculty", href: "#faculty" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const handleDemoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoName.trim()) return;
    if (!indianPhoneRegex.test(demoPhone)) {
      setDemoPhoneError("Enter a valid 10-digit Indian mobile number (starts with 6–9).");
      return;
    }
    setDemoPhoneError("");

    // Submit to Web3Forms
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Free Demo Class Booking - Arunav Classes",
          from_name: "Arunav Classes Website",
          to_email: "adityapatil27122003@gmail.com",
          name: demoName,
          phone: demoPhone,
          standard: demoStandard || "Not selected"
        })
      });
    } catch (err) {
      console.error("Web3Forms submission failed:", err);
    }

    // Trigger WhatsApp Click-To-Chat
    const whatsappNumber = "8530745215";
    const message = `Hello Arunav Classes, I would like to book a Free Demo.\n\n*Details*:\n- Name: ${demoName}\n- Phone: ${demoPhone}\n- Standard: ${demoStandard || "Not selected"}`;
    window.open(`https://api.whatsapp.com/send?phone=91${whatsappNumber}&text=${encodeURIComponent(message)}`, "_blank");

    setDemoSubmitted(true);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim()) return;
    if (!indianPhoneRegex.test(inquiryPhone)) {
      setInquiryPhoneError("Enter a valid 10-digit Indian mobile number (starts with 6–9).");
      return;
    }
    setInquiryPhoneError("");

    // Submit to Web3Forms
    try {
      await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: "New Admission Inquiry - Arunav Classes",
          from_name: "Arunav Classes Website",
          to_email: "adityapatil27122003@gmail.com",
          name: inquiryName,
          phone: inquiryPhone,
          email: inquiryEmail || "Not provided",
          course: inquiryCourse || "Not selected",
          message: inquiryMessage || "No message"
        })
      });
    } catch (err) {
      console.error("Web3Forms submission failed:", err);
    }

    // Trigger WhatsApp Click-To-Chat
    const whatsappNumber = "8530745215";
    const message = `Hello Arunav Classes, I have an inquiry regarding admissions.\n\n*Details*:\n- Name: ${inquiryName}\n- Phone: ${inquiryPhone}\n- Email: ${inquiryEmail || "Not provided"}\n- Interested Course: ${inquiryCourse || "Not selected"}\n- Message: ${inquiryMessage || "No message"}`;
    window.open(`https://api.whatsapp.com/send?phone=91${whatsappNumber}&text=${encodeURIComponent(message)}`, "_blank");

    setInquirySubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-hidden">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <img src="/logo.png" alt="Arunav Classes" className="h-10 w-auto object-contain" />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a key={link.name} href={link.href} className="text-sm font-semibold text-primary/80 hover:text-secondary transition-colors">
                {link.name}
              </a>
            ))}
            <Button className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-6 font-semibold shadow-lg shadow-secondary/20 h-10">
              Enroll Now
            </Button>
          </nav>

          <button className="md:hidden text-primary" onClick={() => setMobileMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-white flex flex-col p-6"
          >
            <div className="flex justify-end mb-8">
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-full text-primary">
                <X className="w-6 h-6" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-center mt-10">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-2xl font-display font-bold text-primary hover:text-secondary transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <Button className="mt-8 bg-secondary hover:bg-secondary/90 text-white rounded-full py-6 text-lg w-full shadow-xl shadow-secondary/20">
                Enroll Now
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main>
        {/* HERO SECTION */}
        <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-primary/5 rounded-bl-[100px] -z-10 transform translate-x-1/4"></div>
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -z-10"></div>
          
          {/* Animated Orbs */}
          <motion.div 
            animate={{ y: [0, -30, 0], x: [0, 20, 0] }} 
            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }} 
            className="absolute top-40 left-10 w-40 h-40 bg-orange-400/20 rounded-full blur-3xl -z-10"
          ></motion.div>
          <motion.div 
            animate={{ y: [0, 40, 0], x: [0, -20, 0] }} 
            transition={{ repeat: Infinity, duration: 12, ease: "easeInOut" }} 
            className="absolute bottom-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"
          ></motion.div>

          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
                <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[4.5rem] font-display font-bold text-primary leading-[1.05] mb-6 tracking-tight">
                  Building Future <br/>
                  <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-secondary via-orange-400 to-secondary bg-[length:200%_auto] animate-shimmer">
                    Toppers
                  </span> Since Day One
                </motion.h1>
                
                <motion.p variants={fadeUp} className="text-lg md:text-xl text-primary/70 mb-8 leading-relaxed max-w-lg font-medium">
                  Expert guidance for 8th to 10th Standards, Boards, and competitive exams in Panchvati & Hirawadi, Nashik. We focus on concept clarity and personal attention.
                </motion.p>
                
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 h-14 text-base font-bold shadow-[0_8px_30px_rgb(234,88,12,0.3)] group">
                    Enroll Now <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                  <a href="#courses">
                    <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-base font-bold border-2 border-primary/20 hover:border-primary hover:bg-white text-primary w-full">
                      Explore Courses
                    </Button>
                  </a>
                </motion.div>
              </motion.div>
              
              <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }} className="relative h-[450px] md:h-[600px] w-full mt-10 md:mt-0">
                <div className="absolute inset-0 rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-white">
                  <img
                    src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800&h=700&fit=crop&auto=format"
                    alt="Students in classroom at Arunav Classes"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/10 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className="bg-white/15 backdrop-blur-md border border-white/20 rounded-2xl p-4 text-center">
                      <p className="text-white font-display font-bold text-xl">Aim High. Achieve Higher.</p>
                    </div>
                  </div>
                </div>
                
                {/* Floating Stats Cards */}
                <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-4 md:-left-12 top-24 glass-card rounded-2xl p-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex items-center gap-4 border border-white bg-white/95 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-primary font-display">5000+</div>
                    <div className="text-xs font-bold text-primary/60 uppercase tracking-wide">Students</div>
                  </div>
                </motion.div>
                
                <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -right-4 md:-right-8 bottom-32 glass-card rounded-2xl p-4 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.1)] flex items-center gap-4 border border-white bg-white/95 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-primary font-display">95%</div>
                    <div className="text-xs font-bold text-primary/60 uppercase tracking-wide">Success Rate</div>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TRUST INDICATORS */}
        <section className="bg-white py-12 border-b border-gray-100">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-gray-100">
              {[
                { number: 4.9, suffix: " ★", label: "Google Rating (166 Reviews)", decimals: 1 },
                { number: 10, suffix: "+", label: "Years Experience", decimals: 0 },
                { number: 3000, suffix: "+", label: "Students Mentored", decimals: 0 },
                { number: 95, suffix: "%", label: "Board Success Rate", decimals: 0 },
              ].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center px-4">
                  <h3 className="text-4xl md:text-5xl font-display font-extrabold text-primary mb-2 flex justify-center items-baseline">
                    <AnimatedCounter to={stat.number} decimals={stat.decimals} />{stat.suffix}
                  </h3>
                  <p className="text-sm md:text-base font-semibold text-muted-foreground uppercase tracking-wide">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
                <div className="grid grid-cols-2 grid-rows-2 gap-4 aspect-square rounded-[3rem] overflow-hidden relative p-2 shadow-2xl bg-white/50 border border-gray-100">
                   <div className="col-span-2 row-span-2 rounded-[2.5rem] overflow-hidden relative">
                     <img
                       src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=700&fit=crop&auto=format"
                       alt="Classroom at Arunav Classes Nashik"
                       className="w-full h-full object-cover"
                     />
                     <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent" />
                   </div>
                </div>
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 max-w-xs z-10">
                  <Quote className="w-8 h-8 text-secondary/40 mb-3" />
                  <p className="text-primary font-medium italic">"Education is the passport to the future, for tomorrow belongs to those who prepare for it today."</p>
                </motion.div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                  About Our Institute
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                  Empowering minds, <br/>shaping futures.
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Located at Hirawadi, Panchvati, Arunav Classes has been a trusted education center in Nashik for academic excellence. We believe in providing structured, personalized attention, and result-oriented coaching with highly educated teachers and a supportive ambience.
                </p>
                
                <div className="space-y-4 mb-8">
                  {[
                    "Personal attention and supportive guidance",
                    "Doubt clearing sessions after regular classes",
                    "Regular mock tests and progress monitoring",
                    "Confidence building & career guidance",
                    "Highly educated teachers and refreshing teaching style"
                  ].map((point, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-primary/80">{point}</span>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 shadow-lg shadow-primary/20">
                  Know More About Us
                </Button>
              </motion.div>
            </div>
          </div>
        </section>

        {/* COURSES SECTION */}
        <section id="courses" className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full overflow-hidden leading-none rotate-180 text-white">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-[calc(100%+1.3px)] h-[50px] relative block">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-current"></path>
            </svg>
          </div>
          <div className="container mx-auto px-4 md:px-6 pt-12 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider">
                Academic Programs
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Courses Designed for Excellence
              </h2>
              <p className="text-lg text-muted-foreground">
                Comprehensive coaching programs tailored to build strong foundations and conquer competitive exams.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  slug: "foundation",
                  title: "Foundation Board",
                  subtitle: "5th to 10th Standard",
                  icon: <BookOpen className="w-8 h-8 text-white" />,
                  color: "bg-blue-600",
                  features: ["Weekly Test", "Special Batches", "Personal Attention", "Dedicated Staff for each subject", "Monthly Progress Report"],
                  description: "Building a strong academic foundation is critical. We focus on clarity of concepts and exam readiness."
                },
                {
                  slug: "higher-secondary",
                  title: "Integrated 11th and 12th Batch",
                  subtitle: "11th & 12th Science",
                  icon: <GraduationCap className="w-8 h-8 text-white" />,
                  color: "bg-indigo-600",
                  features: ["Physics, Chem, Math, Bio", "Board Exam Strategy", "Practical Concepts", "Doubt Solving"],
                  description: "Intensive coaching for junior college students aiming for top scores in their board examinations."
                },
                {
                  slug: "competitive",
                  title: "Competitive Exams",
                  subtitle: "JEE / NEET / MHT-CET",
                  icon: <Target className="w-8 h-8 text-white" />,
                  color: "bg-secondary",
                  features: ["Expert Faculty", "Mock Test Series", "Time Management", "Advanced Study Material"],
                  description: "Rigorous preparation for engineering and medical entrance exams with specialized test series.",
                  badge: "Most Popular"
                }
              ].map((course, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(234,88,12,0.15)] transition-all duration-300 relative overflow-hidden group flex flex-col">
                  {course.badge && (
                    <div className="absolute top-4 right-4 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full animate-pulse shadow-md z-10">
                      {course.badge}
                    </div>
                  )}
                  <div className={`absolute top-0 right-0 w-32 h-32 ${course.color} rounded-bl-[100px] opacity-10 transition-transform group-hover:scale-110`}></div>
                  
                  <div className={`w-16 h-16 rounded-2xl ${course.color} flex items-center justify-center mb-8 shadow-lg relative`}>
                    {course.icon}
                  </div>
                  
                  <h3 className="text-2xl font-display font-bold text-primary mb-1">{course.title}</h3>
                  <div className="text-secondary font-bold mb-4">{course.subtitle}</div>
                  
                  <p className="text-muted-foreground mb-8 text-sm leading-relaxed flex-grow">
                    {course.description}
                  </p>
                  
                  <ul className="space-y-3 mb-8">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm font-medium text-primary/80">
                        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-primary shrink-0">
                          <CheckCircle className="w-3 h-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link href={`/courses/${course.slug}`}>
                    <Button variant="outline" className="w-full rounded-xl border-2 border-primary/10 hover:border-secondary hover:bg-secondary hover:text-white group-hover:shadow-lg transition-all text-primary font-bold">
                      View Details
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-24 bg-primary text-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Why Students Trust Us
              </h2>
              <p className="text-lg text-white/70">
                Our proven methodology and dedicated faculty make the difference between trying and succeeding.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { icon: <Trophy className="w-8 h-8" />, title: "Proven Results", desc: "Consistent track record of producing city and state toppers every year." },
                { icon: <Users className="w-8 h-8" />, title: "Expert Faculty", desc: "Learn from highly experienced teachers who are masters of their subjects." },
                { icon: <BookMarked className="w-8 h-8" />, title: "Study Material", desc: "Comprehensive, updated notes and question banks for all competitive exams." },
                { icon: <Target className="w-8 h-8" />, title: "Mock Tests", desc: "Regular testing with detailed analysis to identify and improve weak areas." }
              ].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-colors group relative overflow-hidden">
                  <div className="absolute -inset-4 bg-secondary/0 group-hover:bg-secondary/20 blur-xl rounded-full transition-colors duration-500 pointer-events-none"></div>
                  <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-6 text-white group-hover:-translate-y-2 transition-transform relative z-10">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-display font-bold mb-3 relative z-10">{feature.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed relative z-10">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none text-white">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-[calc(100%+1.3px)] h-[50px] relative block">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-current"></path>
            </svg>
          </div>
        </section>

        {/* RESULTS SECTION */}
        <section id="results" className="py-24 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <div className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-yellow-800 font-bold text-sm mb-4 uppercase tracking-wider flex items-center w-max gap-2">
                  <Medal className="w-4 h-4" /> Hall of Fame
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                  Our Pride. Our Achievers.
                </h2>
                <p className="text-lg text-muted-foreground">
                  The results speak for themselves. Meet our students who secured top ranks in various examinations.
                </p>
              </div>
              <Button variant="outline" className="rounded-full border-2 border-primary/20 text-primary font-bold shrink-0 hidden md:flex">
                View All Results
              </Button>
            </div>

            <div className="flex overflow-x-auto pb-8 -mx-4 px-4 snap-x snap-mandatory gap-6 scrollbar-hide">
              <div className="snap-center shrink-0">
                <TopperCard name="Aarav Patel" score="98.5%" exam="HSC Board" year="2023" initials="AP" color="#3b82f6" />
              </div>
              <div className="snap-center shrink-0">
                <TopperCard name="Neha Sharma" score="99.2%" exam="SSC Board" year="2023" initials="NS" color="#10b981" />
              </div>
              <div className="snap-center shrink-0">
                <TopperCard name="Rohan Deshmukh" score="99.8 PR" exam="MHT-CET" year="2023" initials="RD" color="#f97316" />
              </div>
              <div className="snap-center shrink-0">
                <TopperCard name="Priya Singh" score="685/720" exam="NEET" year="2023" initials="PS" color="#8b5cf6" />
              </div>
              <div className="snap-center shrink-0">
                <TopperCard name="Aditya Kumar" score="99.1 PR" exam="JEE Main" year="2023" initials="AK" color="#ec4899" />
              </div>
            </div>
            
            <div className="mt-8 text-center md:hidden">
              <Button variant="outline" className="rounded-full border-2 border-primary/20 text-primary font-bold w-full">
                View All Results
              </Button>
            </div>
          </div>
        </section>

        {/* FACULTY SECTION */}
        <section id="faculty" className="py-24 bg-slate-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                Our Mentors
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Learn from the Best
              </h2>
              <p className="text-lg text-muted-foreground">
                Our faculty members are highly qualified professionals dedicated to student success and academic excellence.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              <FacultyCard 
                name="Rahul Pawar" 
                subject="Mathematics" 
                exp="15+ Years" 
                initials="RP" 
                gradient="from-blue-500 to-indigo-600" 
              />
              <FacultyCard 
                name="Amit Sharma" 
                subject="Physics" 
                exp="12+ Years" 
                initials="AS" 
                gradient="from-purple-500 to-blue-600" 
              />
              <FacultyCard 
                name="Pooja Joshi" 
                subject="Chemistry" 
                exp="10+ Years" 
                initials="PJ" 
                gradient="from-emerald-500 to-teal-600" 
              />
              <FacultyCard 
                name="Kiran Desai" 
                subject="Biology" 
                exp="8+ Years" 
                initials="KD" 
                gradient="from-orange-500 to-red-500" 
              />
            </div>
          </div>
        </section>

        {/* SMART LEARNING SECTION */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider flex items-center w-max gap-2">
                  <Lightbulb className="w-4 h-4" /> Smart Methodology
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                  We focus on understanding, not cramming.
                </h2>
                <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                  Our teaching methodology is designed to build a strong conceptual foundation, making it easier for students to tackle any question, no matter how complex.
                </p>

                <div className="relative pl-12 space-y-10">
                  <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-gray-100 rounded-full">
                    <motion.div 
                      className="absolute top-0 w-full bg-secondary"
                      initial={{ height: "0%" }}
                      whileInView={{ height: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                    />
                  </div>

                  {[
                    { title: "Concept Clarity", desc: "Breaking down complex topics into easy-to-understand concepts." },
                    { title: "Application & Practice", desc: "Extensive problem-solving sessions to apply learned concepts." },
                    { title: "Performance Analysis", desc: "Regular testing and personalized feedback to improve scores." }
                  ].map((item, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[54px] top-1 w-8 h-8 rounded-full bg-white border-2 border-secondary text-secondary font-bold flex items-center justify-center text-sm shadow-[0_0_10px_rgba(234,88,12,0.3)] z-10">
                        {i + 1}
                      </div>
                      <h4 className="text-xl font-display font-bold text-primary mb-2">{item.title}</h4>
                      <p className="text-muted-foreground text-sm">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="relative">
                <div className="aspect-[4/3] rounded-3xl overflow-hidden relative shadow-2xl border-4 border-gray-50">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop&auto=format"
                    alt="Students studying"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="absolute -bottom-6 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-lg text-primary">Continuous Growth</div>
                    <div className="text-sm text-muted-foreground">Tracked Performance</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="py-24 bg-slate-900 text-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white font-bold text-sm mb-4 uppercase tracking-wider">
                Life at Arunav Classes
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
                Campus Gallery
              </h2>
              <p className="text-lg text-white/60">
                A glimpse into our modern classrooms, interactive sessions, and student life.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 h-auto min-h-[400px]">
              <div className="h-[300px]">
                <GalleryImage 
                  category="Classroom" 
                  title="Interactive Sessions" 
                  image="/classroom.png" 
                  color="bg-blue-500" 
                />
              </div>
              <div className="h-[300px]">
                <GalleryImage 
                  category="Mentorship" 
                  title="Career Guidance" 
                  image="/mentorship.png" 
                  color="bg-purple-500" 
                />
              </div>
              <div className="h-[300px]">
                <GalleryImage 
                  category="Awards" 
                  title="Awards & Honors" 
                  image="/awards.png" 
                  color="bg-orange-500" 
                />
              </div>
              <div className="h-[300px]">
                <GalleryImage 
                  category="Achievers" 
                  title="Bright Students" 
                  image="/bright_students.jpg" 
                  color="bg-emerald-500" 
                />
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                Student Stories
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Hear From Our Students
              </h2>
            </div>

            <div className="max-w-4xl mx-auto relative px-12">
               <button onClick={() => emblaApi?.scrollPrev()} className="absolute left-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-primary hover:bg-secondary hover:text-white transition-colors z-10">
                 <ChevronLeft className="w-5 h-5" />
               </button>
               <button onClick={() => emblaApi?.scrollNext()} className="absolute right-0 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-primary hover:bg-secondary hover:text-white transition-colors z-10">
                 <ChevronRight className="w-5 h-5" />
               </button>

              <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex touch-pan-y">
                  {[
                    {
                      name: "Diya Avare",
                      text: "Studying at Arunav Classes was an amazing experience. The teachers explain every topic in a very simple and clear way. The weekly tests and personal attention helped me score 96.60% in my 10th Std Board exams!",
                      role: "10th Std (96.60%)"
                    },
                    { 
                      name: "Mrunal Sarangdhar", 
                      text: "Arunav class is truly one of the best class. The teachers here are very supportive and always think about the students’ future. They explain every topic in a simple and effective way, making learning easy and interesting.", 
                      role: "Google Reviewer" 
                    },
                    { 
                      name: "Aruna Pawar", 
                      text: "The best class in Panchvati is this class, because of the faculty and staff. They not only teach, they teach how to implement that in our daily life. They also make trips for students' refreshment. If you want enjoyment with study, then this class is perfect for you!", 
                      role: "Google Reviewer" 
                    },
                    { 
                      name: "Pruthvi", 
                      text: "Arunav class is very friendly and supportive. Everyone helps each other in studies and activities. The teachers explain topics clearly and make learning interesting. I feel happy and comfortable in my class.", 
                      role: "Google Reviewer" 
                    }
                  ].map((testimonial, i) => (
                    <div key={i} className="flex-[0_0_100%] min-w-0 pl-4">
                      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl shadow-gray-200/50 border border-gray-100 text-center relative">
                        <Quote className="w-12 h-12 text-secondary/20 absolute top-8 left-8" />
                        <p className="text-xl md:text-2xl text-primary/80 font-medium italic mb-8 relative z-10 leading-relaxed">"{testimonial.text}"</p>
                        <div className="flex items-center justify-center gap-4">
                          <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-display text-lg">
                            {testimonial.name.split(" ").map(n => n[0]).join("")}
                          </div>
                          <div className="text-left">
                            <h4 className="font-bold text-primary">{testimonial.name}</h4>
                            <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center gap-2 mt-8">
                 {[0,1,2,3].map(i => (
                    <button 
                      key={i} 
                      onClick={() => emblaApi?.scrollTo(i)} 
                      className={`w-3 h-3 rounded-full transition-colors ${activeTestimonial === i ? 'bg-secondary' : 'bg-gray-300'}`}
                    />
                 ))}
              </div>

              {/* Google Review Quick Highlights */}
              <div className="mt-16 border-t border-gray-100 pt-12">
                <h4 className="text-center text-xs font-bold text-muted-foreground uppercase tracking-widest mb-8">Google Review Highlights</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    "Good teaching and experienced staff, explanation method is too good. 👌👌👌",
                    "Highly educated teachers, good ambience, personal assistance.",
                    "Professionalism leads to excellence and is the key quality of this coaching."
                  ].map((highlight, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col justify-between hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                      <div className="flex gap-1 text-yellow-500 mb-3">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4.5 h-4.5 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-primary/80 font-medium italic leading-relaxed">"{highlight}"</p>
                      <div className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider mt-4">Verified Google Review</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ADMISSION PROCESS */}
        <section className="py-24 bg-white border-y border-gray-100 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Simple Admission Process
              </h2>
              <p className="text-lg text-muted-foreground">
                Start your journey towards academic excellence in four simple steps.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
              <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-gray-100">
                <motion.div 
                  initial={{ width: "0%" }} 
                  whileInView={{ width: "100%" }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 1.5, ease: "easeInOut" }} 
                  className="h-full bg-secondary"
                />
              </div>

              {[
                { step: "01", title: "Counseling", desc: "Free career counseling session with experts." },
                { step: "02", title: "Assessment", desc: "Aptitude test to understand student's current level." },
                { step: "03", title: "Enrollment", desc: "Batch allocation and fee payment process." },
                { step: "04", title: "Commencement", desc: "Start attending classes and access materials." }
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative text-center group">
                  <div className="w-20 h-20 mx-auto bg-white border-4 border-gray-50 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-lg shadow-gray-200/50 group-hover:border-secondary transition-colors relative">
                    <motion.div 
                      initial={{ scale: 0.8, opacity: 0 }} 
                      whileInView={{ scale: 1, opacity: 1 }} 
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      className="absolute inset-0 bg-secondary/10 rounded-full animate-ping"
                    />
                    <span className="text-2xl font-display font-bold text-primary">{item.step}</span>
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ & CONTACT SECTION */}
        <section id="contact" className="py-24 bg-slate-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* FAQs */}
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                  Got Questions?
                </div>
                <h2 className="text-4xl font-display font-bold text-primary mb-8">
                  Frequently Asked Questions
                </h2>

                <Accordion type="single" collapsible className="w-full space-y-4">
                  {[
                    { q: "What are the batch timings?", a: "We offer both morning and evening batches to suit school/college timings. Specific batch timings are provided during enrollment." },
                    { q: "Is transportation facility available?", a: "We do not provide transportation, but our classes are located in Hirawadi, Panchvati and are easily accessible by public transport." },
                    { q: "Do you provide printed study material?", a: "Yes, comprehensive printed study material, notes, and question banks are provided to all enrolled students." },
                    { q: "How is the performance tracked?", a: "We conduct weekly tests and provide detailed performance analytics to parents via our student portal/app." },
                    { q: "Are demo classes available?", a: "Yes, we offer up to 2 days of free demo classes for students to experience our teaching methodology." }
                  ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="bg-white border border-gray-100 rounded-2xl px-6 py-2 shadow-sm overflow-hidden data-[state=open]:border-l-4 data-[state=open]:border-l-secondary transition-all">
                      <AccordionTrigger className="text-left font-bold text-primary hover:no-underline py-4 text-lg">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>

              {/* Forms */}
              <div className="bg-white rounded-[2.5rem] p-8 md:p-10 shadow-2xl border border-gray-100">
                <Tabs defaultValue="demo" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-8 bg-slate-100 p-1.5 rounded-2xl">
                    <TabsTrigger value="demo" className="rounded-xl font-bold py-3 data-[state=active]:bg-white data-[state=active]:text-secondary data-[state=active]:shadow-sm">Book Demo</TabsTrigger>
                    <TabsTrigger value="inquiry" className="rounded-xl font-bold py-3 data-[state=active]:bg-white data-[state=active]:text-primary data-[state=active]:shadow-sm">Inquiry</TabsTrigger>
                  </TabsList>
                  
                  {/* Demo Form */}
                  <TabsContent value="demo">
                    {demoSubmitted ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5 relative">
                          <CheckCircle className="w-10 h-10 text-green-600" />
                          <motion.div animate={{ rotate: 180, scale: [1, 1.2, 1] }} transition={{ duration: 1 }} className="absolute -top-2 -right-2">
                             <Sparkles className="w-6 h-6 text-green-400" />
                          </motion.div>
                        </div>
                        <h3 className="text-2xl font-display font-bold text-primary mb-2">Demo Request Received!</h3>
                        <p className="text-muted-foreground mb-1">Thank you, <strong>{demoName}</strong>!</p>
                        <p className="text-sm text-muted-foreground">We will contact you at <strong>{demoPhone}</strong> to schedule your demo class.</p>
                        <button onClick={() => { setDemoSubmitted(false); setDemoName(""); setDemoPhone(""); }} className="mt-6 text-sm text-secondary font-semibold hover:underline">Book another demo</button>
                      </motion.div>
                    ) : (
                      <>
                        <h3 className="text-2xl font-display font-bold text-primary mb-2">Request Free Demo</h3>
                        <p className="text-muted-foreground text-sm mb-8">Experience our teaching methodology before you enroll.</p>
                        
                        <form className="space-y-5" onSubmit={handleDemoSubmit}>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Student Name *</label>
                            <Input value={demoName} onChange={e => setDemoName(e.target.value)} placeholder="Enter full name" className="rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white" required />
                          </div>
                          
                          <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Phone Number *</label>
                              <Input
                                value={demoPhone}
                                onChange={e => { setDemoPhone(handlePhoneInput(e.target.value)); setDemoPhoneError(""); }}
                                placeholder=""
                                inputMode="numeric"
                                maxLength={10}
                                className={`rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white ${demoPhoneError ? "border-red-400 focus-visible:ring-red-300" : ""}`}
                                required
                              />
                              {demoPhoneError && <p className="text-xs text-red-500 mt-1">{demoPhoneError}</p>}
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Standard</label>
                              <Select onValueChange={setDemoStandard} value={demoStandard}>
                                <SelectTrigger className="rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white">
                                  <SelectValue placeholder="Select class" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="8th Standard">8th Standard</SelectItem>
                                  <SelectItem value="9th Standard">9th Standard</SelectItem>
                                  <SelectItem value="10th Standard">10th Standard</SelectItem>
                                  <SelectItem value="11th Science">11th Science</SelectItem>
                                  <SelectItem value="12th Science">12th Science</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <Button type="submit" className="w-full h-14 rounded-xl text-base font-bold bg-secondary hover:bg-secondary/90 shadow-[0_8px_30px_rgb(234,88,12,0.3)] mt-4">
                            Book Free Demo
                          </Button>
                        </form>
                      </>
                    )}
                  </TabsContent>
                  
                  {/* Inquiry Form */}
                  <TabsContent value="inquiry">
                    {inquirySubmitted ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-5 relative">
                          <CheckCircle className="w-10 h-10 text-blue-600" />
                          <motion.div animate={{ rotate: -180, scale: [1, 1.2, 1] }} transition={{ duration: 1 }} className="absolute -top-2 -right-2">
                             <Sparkles className="w-6 h-6 text-blue-400" />
                          </motion.div>
                        </div>
                        <h3 className="text-2xl font-display font-bold text-primary mb-2">Query Submitted!</h3>
                        <p className="text-muted-foreground mb-1">Thank you, <strong>{inquiryName}</strong>!</p>
                        <p className="text-sm text-muted-foreground">Our admissions team will reach you at <strong>{inquiryPhone}</strong> within 24 hours.</p>
                        <button onClick={() => { setInquirySubmitted(false); setInquiryName(""); setInquiryPhone(""); }} className="mt-6 text-sm text-secondary font-semibold hover:underline">Submit another inquiry</button>
                      </motion.div>
                    ) : (
                      <>
                        <h3 className="text-2xl font-display font-bold text-primary mb-2">Admission Inquiry</h3>
                        <p className="text-muted-foreground text-sm mb-8">Have questions about admissions or fees? We're here to help.</p>
                        
                        <form className="space-y-5" onSubmit={handleInquirySubmit}>
                          <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Name *</label>
                              <Input value={inquiryName} onChange={e => setInquiryName(e.target.value)} placeholder="Your name" className="rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white" required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Phone *</label>
                              <Input
                                value={inquiryPhone}
                                onChange={e => { setInquiryPhone(handlePhoneInput(e.target.value)); setInquiryPhoneError(""); }}
                                placeholder=""
                                inputMode="numeric"
                                maxLength={10}
                                className={`rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white ${inquiryPhoneError ? "border-red-400 focus-visible:ring-red-300" : ""}`}
                                required
                              />
                              {inquiryPhoneError && <p className="text-xs text-red-500 mt-1">{inquiryPhoneError}</p>}
                            </div>
                          </div>
                           <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Email Address</label>
                            <Input type="email" value={inquiryEmail} onChange={e => setInquiryEmail(e.target.value)} placeholder="Your email" className="rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Interested Course</label>
                            <Select onValueChange={setInquiryCourse} value={inquiryCourse}>
                              <SelectTrigger className="rounded-xl h-12 bg-slate-50 border-gray-200 focus:bg-white">
                                <SelectValue placeholder="Select course" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="Foundation Board (5th-10th)">Foundation Board (5th-10th)</SelectItem>
                                <SelectItem value="Integrated 11th & 12th Board">Integrated 11th & 12th Board</SelectItem>
                                <SelectItem value="JEE Preparation">JEE Preparation</SelectItem>
                                <SelectItem value="NEET Preparation">NEET Preparation</SelectItem>
                                <SelectItem value="MHT-CET">MHT-CET</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Message</label>
                            <Textarea value={inquiryMessage} onChange={e => setInquiryMessage(e.target.value)} placeholder="How can we help?" className="rounded-xl min-h-[100px] bg-slate-50 border-gray-200 focus:bg-white resize-none" />
                          </div>

                          <Button type="submit" className="w-full h-14 rounded-xl text-base font-bold bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20 mt-4">
                            Submit Inquiry
                          </Button>
                        </form>
                      </>
                    )}
                  </TabsContent>
                </Tabs>
              </div>

            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/10">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-4 gap-12 mb-16">
              <div className="col-span-1 md:col-span-1">
                <a href="#" className="flex items-center gap-2 mb-6 group">
                  <img src="/logo.png" alt="Arunav Classes" className="h-10 w-auto object-contain bg-white p-1 rounded" />
                </a>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Providing expert academic guidance, concept clarity, and student-focused coaching in Nashik.
                </p>
                <div className="flex items-center gap-4">
                  {[Facebook, Twitter, Instagram, Youtube].map((Icon, i) => (
                    <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-secondary hover:text-white transition-colors">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
              
              <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Quick Links</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><a href="#about" className="hover:text-secondary transition-colors">About Institute</a></li>
                  <li><a href="#courses" className="hover:text-secondary transition-colors">Our Courses</a></li>
                  <li><a href="#results" className="hover:text-secondary transition-colors">Topper Showcase</a></li>
                  <li><a href="#faculty" className="hover:text-secondary transition-colors">Expert Faculty</a></li>
                  <li><a href="#gallery" className="hover:text-secondary transition-colors">Gallery</a></li>
                  <li><a href="#contact" className="hover:text-secondary transition-colors">Contact Us</a></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Programs</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li><Link href="/courses/foundation" className="hover:text-secondary transition-colors">8th - 10th Foundation</Link></li>
                  <li><Link href="/courses/higher-secondary" className="hover:text-secondary transition-colors">11th - 12th Science</Link></li>
                  <li><Link href="/courses/competitive" className="hover:text-secondary transition-colors">JEE Main & Advanced</Link></li>
                  <li><Link href="/courses/competitive" className="hover:text-secondary transition-colors">NEET Preparation</Link></li>
                  <li><Link href="/courses/competitive" className="hover:text-secondary transition-colors">MHT-CET Coaching</Link></li>
                </ul>
              </div>

              <div>
                <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm">Contact Info</h4>
                <ul className="space-y-4 text-slate-400 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>1st Floor, Om Sai Sakshi Bunglow, near Rohini Saree Center, Gunjal Baba Nagar, Hirawadi, Nashik, Maharashtra 422003</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>+91 79721 78566</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>info@arunavclasses.com</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} Arunav Classes. All Rights Reserved.
              </p>
              <div className="flex gap-6 text-sm text-slate-500">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              </div>
            </div>
          </div>
        </footer>

        {/* Back to top */}
        <AnimatePresence>
          {showTopBtn && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={scrollToTop}
              className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-secondary text-white shadow-[0_0_20px_rgba(234,88,12,0.5)] flex items-center justify-center hover:bg-secondary/90 transition-colors group"
            >
              <div className="absolute inset-0 rounded-full animate-ping bg-secondary/30"></div>
              <ChevronUp className="w-6 h-6 group-hover:-translate-y-1 transition-transform relative z-10" />
            </motion.button>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
