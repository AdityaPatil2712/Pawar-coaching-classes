import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { 
  BookOpen, GraduationCap, Users, Trophy, Target, CheckCircle2, ArrowRight,
  Menu, X, ChevronRight, Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Youtube,
  Quote, Star, ChevronUp, CheckCircle, Lightbulb, TrendingUp, ShieldCheck, Map,
  PlayCircle, Medal, HeartHandshake, Sparkles, BookMarked, Maximize2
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

const TopperCard = ({ name, score, exam, initials, year, color }: { name: string; score: string; exam: string; initials: string; year: string; color: string }) => (
  <motion.div variants={fadeUp} className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center relative overflow-hidden group">
    <div className={`absolute top-0 w-full h-24 ${color} opacity-10`}></div>
    <div className={`w-20 h-20 rounded-full ${color} flex items-center justify-center text-white font-display font-bold text-2xl shadow-lg mb-4 z-10 border-4 border-white`}>
      {initials}
    </div>
    <div className="absolute top-4 right-4 bg-yellow-100 text-yellow-700 text-xs font-bold px-2 py-1 rounded-full flex items-center gap-1 z-10">
      <Star className="w-3 h-3 fill-yellow-700" /> Top
    </div>
    <h4 className="text-xl font-display font-bold text-primary mb-1">{name}</h4>
    <div className="text-secondary font-bold text-2xl mb-1">{score}</div>
    <div className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">{exam} {year}</div>
  </motion.div>
);

const FacultyCard = ({ name, subject, exp, image, color }: { name: string; subject: string; exp: string; image: string; color: string }) => (
  <motion.div variants={fadeUp} className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300 overflow-hidden">
    <div className="relative w-24 h-24 rounded-full mb-4 border-4 border-white ring-4 ring-gray-100 shadow-lg overflow-hidden group-hover:scale-110 transition-transform duration-300">
      <img
        src={image}
        alt={name}
        className="w-full h-full object-cover"
        loading="lazy"
        onError={(e) => {
          const el = e.currentTarget as HTMLImageElement;
          el.style.display = "none";
          const parent = el.parentElement;
          if (parent) {
            parent.classList.add(color, "flex", "items-center", "justify-center");
            parent.innerHTML = `<span class="text-white font-bold text-3xl">${name.split(" ").map((n: string) => n[0]).join("")}</span>`;
          }
        }}
      />
    </div>
    <h4 className="text-xl font-display font-bold text-primary mb-1">{name}</h4>
    <div className="text-secondary font-semibold text-sm mb-3">{subject} Expert</div>
    <div className="flex items-center gap-2 text-sm text-muted-foreground bg-gray-50 px-3 py-1.5 rounded-full">
      <GraduationCap className="w-4 h-4 text-primary" />
      {exp} Experience
    </div>
  </motion.div>
);

const GalleryImage = ({ category, title, image, color }: { category: string; title: string; image: string; color: string }) => (
  <motion.div variants={fadeUp} className="relative group rounded-3xl overflow-hidden aspect-[4/3] cursor-pointer">
    <img
      src={image}
      alt={title}
      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      loading="lazy"
      onError={(e) => {
        const el = e.currentTarget as HTMLImageElement;
        el.style.display = "none";
        const parent = el.parentElement;
        if (parent) {
          const fallback = document.createElement("div");
          fallback.className = `absolute inset-0 ${color} flex items-center justify-center`;
          fallback.innerHTML = `<span class="text-white font-bold text-xl">${title}</span>`;
          parent.appendChild(fallback);
        }
      }}
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-opacity duration-300 group-hover:opacity-90" />
    <div className="absolute inset-0 flex flex-col items-center justify-end p-6 text-center">
      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white mb-3 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-4 group-hover:translate-y-0">
        <Maximize2 className="w-5 h-5" />
      </div>
      <h4 className="text-white font-display font-bold text-xl drop-shadow-md">{title}</h4>
    </div>
    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full">
      {category}
    </div>
  </motion.div>
);

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [demoSubmitted, setDemoSubmitted] = useState(false);
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [demoName, setDemoName] = useState("");
  const [demoPhone, setDemoPhone] = useState("");
  const [inquiryName, setInquiryName] = useState("");
  const [inquiryPhone, setInquiryPhone] = useState("");

  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });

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

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoName.trim() || !demoPhone.trim()) return;
    setDemoSubmitted(true);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName.trim() || !inquiryPhone.trim()) return;
    setInquirySubmitted(true);
  };

  return (
    <div className="min-h-screen bg-background font-sans overflow-hidden">
      {/* Navbar */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center text-white font-display font-bold text-xl transform group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
              P
            </div>
            <div>
              <span className="block font-display font-bold text-xl leading-none text-primary">Pawar</span>
              <span className="block text-[10px] font-bold tracking-widest text-secondary uppercase mt-1">Coaching Classes</span>
            </div>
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
          
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-2xl">
                <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white text-secondary font-bold text-sm mb-6 shadow-sm border border-secondary/20">
                  <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
                  Admissions Open for 2026-27
                </motion.div>
                
                <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl lg:text-[4.5rem] font-display font-bold text-primary leading-[1.05] mb-6 tracking-tight">
                  Building Future <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-orange-400">Toppers</span> Since Day One
                </motion.h1>
                
                <motion.p variants={fadeUp} className="text-lg md:text-xl text-primary/70 mb-8 leading-relaxed max-w-lg font-medium">
                  Expert guidance for School Boards, JEE, CET, and NEET aspirants in Nashik. We don't just teach; we engineer success.
                </motion.p>
                
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-8 h-14 text-base font-bold shadow-xl shadow-secondary/30 group">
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
                    alt="Students in classroom at Pawar Coaching Classes"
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
                <motion.div animate={{ y: [0, -15, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute -left-4 md:-left-12 top-24 glass-card rounded-2xl p-4 shadow-xl flex items-center gap-4 border border-white bg-white/95 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-2xl text-primary font-display">5000+</div>
                    <div className="text-xs font-bold text-primary/60 uppercase tracking-wide">Students</div>
                  </div>
                </motion.div>
                
                <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute -right-4 md:-right-8 bottom-32 glass-card rounded-2xl p-4 shadow-xl flex items-center gap-4 border border-white bg-white/95 backdrop-blur-sm">
                  <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <CheckCircle2 className="w-6 h-6" />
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
                { number: "10+", label: "Years Experience" },
                { number: "5000+", label: "Students Mentored" },
                { number: "95%", label: "Board Success Rate" },
                { number: "25+", label: "Expert Faculty" },
              ].map((stat, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center px-4">
                  <h3 className="text-4xl md:text-5xl font-display font-extrabold text-primary mb-2">{stat.number}</h3>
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
                <div className="aspect-square rounded-[3rem] overflow-hidden relative shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=700&h=700&fit=crop&auto=format"
                    alt="Classroom at Pawar Coaching Classes Nashik"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-transparent" />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl border border-gray-100 max-w-xs">
                  <Quote className="w-8 h-8 text-secondary/40 mb-3" />
                  <p className="text-primary font-medium italic">"Education is the passport to the future, for tomorrow belongs to those who prepare for it today."</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
                <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                  About Our Institute
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                  Empowering minds, <br/>shaping futures.
                </h2>
                <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Located in the heart of Nashik near Ashok Stambh, Pawar Coaching Classes has been the trusted destination for academic excellence. We believe in providing structured, personalized, and result-oriented coaching.
                </p>
                
                <div className="space-y-4 mb-8">
                  {[
                    "Small batch sizes for personalized attention",
                    "Regular mock tests and performance tracking",
                    "Transparent communication with parents",
                    "Doubt clearing sessions after regular classes"
                  ].map((point, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                      </div>
                      <span className="font-medium text-primary/80">{point}</span>
                    </div>
                  ))}
                </div>

                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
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
                  subtitle: "8th, 9th & 10th Standard",
                  icon: <BookOpen className="w-8 h-8 text-white" />,
                  color: "bg-blue-600",
                  features: ["State & CBSE Boards", "Concept Building", "Regular Assessment", "Career Guidance"],
                  description: "Building a strong academic foundation is critical. We focus on clarity of concepts and exam readiness."
                },
                {
                  slug: "higher-secondary",
                  title: "Higher Secondary",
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
                  description: "Rigorous preparation for engineering and medical entrance exams with specialized test series."
                }
              ].map((course, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-white rounded-3xl p-8 shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group flex flex-col">
                  <div className={`absolute top-0 right-0 w-32 h-32 ${course.color} rounded-bl-[100px] opacity-10 transition-transform group-hover:scale-110`}></div>
                  
                  <div className={`w-16 h-16 rounded-2xl ${course.color} flex items-center justify-center mb-8 shadow-lg`}>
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
                          <CheckCircle2 className="w-3 h-3" />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                  
                  <Link href={`/courses/${course.slug}`}>
                    <Button variant="outline" className="w-full rounded-xl py-6 border-2 hover:bg-primary hover:text-white hover:border-primary transition-colors font-bold">
                      Learn More <ChevronRight className="ml-1 w-4 h-4" />
                    </Button>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none text-primary">
            <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-[calc(100%+1.3px)] h-[50px] relative block">
              <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-current"></path>
            </svg>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-24 bg-primary relative overflow-hidden">
          <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-[100px]"></div>

          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
                Why Students Trust Us
              </h2>
              <p className="text-lg text-white/70">
                We go beyond standard teaching methods to ensure every student reaches their full potential.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { icon: <Users className="w-6 h-6"/>, title: "Expert Faculty", desc: "Highly qualified teachers" },
                { icon: <BookOpen className="w-6 h-6"/>, title: "Study Material", desc: "Comprehensive notes" },
                { icon: <Lightbulb className="w-6 h-6"/>, title: "Doubt Solving", desc: "1-on-1 sessions" },
                { icon: <CheckCircle className="w-6 h-6"/>, title: "Weekly Tests", desc: "Regular assessment" },
                { icon: <TrendingUp className="w-6 h-6"/>, title: "Performance Track", desc: "Detailed analysis" },
                { icon: <ShieldCheck className="w-6 h-6"/>, title: "Parent Updates", desc: "Regular PTMs" },
                { icon: <Map className="w-6 h-6"/>, title: "Career Guidance", desc: "Future planning" },
                { icon: <Trophy className="w-6 h-6"/>, title: "Scholarships", desc: "Merit-based support" }
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                  <div className="w-12 h-12 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="text-white font-bold mb-2">{item.title}</h3>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* RESULTS SHOWCASE */}
        <section id="results" className="py-24 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider">
                  Our Pride
                </div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-4">
                  Results That Speak
                </h2>
                <p className="text-lg text-muted-foreground">
                  Consistent top ranks across Board Exams, JEE, and NEET year after year.
                </p>
              </div>
              <Button variant="outline" className="shrink-0 rounded-full font-bold border-2 border-primary/20 text-primary hover:bg-primary hover:text-white">
                View All Results
              </Button>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-4 gap-6"
            >
              <TopperCard name="Rohan Patil" score="98.5%" exam="12th Science" initials="RP" year="2024" color="bg-blue-600" />
              <TopperCard name="Sneha Deshmukh" score="99.2 PR" exam="JEE Main" initials="SD" year="2024" color="bg-indigo-600" />
              <TopperCard name="Aryan Kadam" score="650/720" exam="NEET" initials="AK" year="2024" color="bg-emerald-600" />
              <TopperCard name="Priya Jadhav" score="97.8%" exam="10th Board" initials="PJ" year="2024" color="bg-orange-500" />
            </motion.div>
          </div>
        </section>

        {/* FACULTY SECTION */}
        <section id="faculty" className="py-24 bg-slate-50 relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                Expert Mentors
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Learn from the Best
              </h2>
              <p className="text-lg text-muted-foreground">
                Our core strength lies in our highly qualified and experienced teaching faculty.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid md:grid-cols-4 gap-6"
            >
              <FacultyCard
                name="Rahul Pawar"
                subject="Mathematics"
                exp="15+ Years"
                image="https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=400&h=400&fit=crop&auto=format"
                color="bg-blue-900"
              />
              <FacultyCard
                name="Amit Sharma"
                subject="Physics"
                exp="12+ Years"
                image="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&auto=format"
                color="bg-indigo-700"
              />
              <FacultyCard
                name="Pooja Joshi"
                subject="Chemistry"
                exp="10+ Years"
                image="https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&auto=format"
                color="bg-emerald-700"
              />
              <FacultyCard
                name="Kiran Desai"
                subject="Biology"
                exp="8+ Years"
                image="https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?w=400&h=400&fit=crop&auto=format"
                color="bg-orange-600"
              />
            </motion.div>
          </div>
        </section>

        {/* GALLERY SECTION */}
        <section id="gallery" className="py-24 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider">
                Life at Pawar Coaching
              </div>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                Institute Gallery
              </h2>
              <p className="text-lg text-muted-foreground">
                Glimpses of our classrooms, seminars, and student activities.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <div className="lg:col-span-2">
                <GalleryImage
                  category="Classroom"
                  title="Interactive Sessions"
                  image="https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=900&h=600&fit=crop&auto=format"
                  color="bg-gradient-to-br from-blue-500 to-indigo-700"
                />
              </div>
              <GalleryImage
                category="Seminar"
                title="Career Guidance"
                image="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=500&fit=crop&auto=format"
                color="bg-gradient-to-br from-emerald-500 to-teal-700"
              />
              <GalleryImage
                category="Activities"
                title="Doubt Clearing"
                image="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?w=600&h=500&fit=crop&auto=format"
                color="bg-gradient-to-br from-orange-400 to-red-500"
              />
              <div className="lg:col-span-2">
                <GalleryImage
                  category="Campus"
                  title="Modern Infrastructure"
                  image="https://images.unsplash.com/photo-1509062522246-3755977927d7?w=900&h=500&fit=crop&auto=format"
                  color="bg-gradient-to-br from-primary to-blue-900"
                />
              </div>
            </motion.div>
            
            <div className="mt-12 text-center">
              <Button variant="outline" className="rounded-full px-8 h-12 text-base font-bold border-2 border-primary/20 text-primary hover:border-primary">
                View Full Gallery
              </Button>
            </div>
          </div>
        </section>

        {/* SMART LEARNING / FEATURES */}
        <section className="py-24 bg-slate-50 relative border-y border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                  Smart Learning for <br/>Modern Education
                </h2>
                <p className="text-lg text-muted-foreground mb-10">
                  We blend traditional teaching methods with modern technology to provide an unparalleled learning experience.
                </p>
                <div className="space-y-8">
                  {[
                    { title: "Digital Classrooms", desc: "Interactive smart boards for visual learning.", icon: <PlayCircle className="w-6 h-6"/> },
                    { title: "Personal Mentorship", desc: "1-on-1 guidance for academic and emotional support.", icon: <HeartHandshake className="w-6 h-6"/> },
                    { title: "Comprehensive Notes", desc: "Printed & digital study material curated by experts.", icon: <BookMarked className="w-6 h-6"/> },
                  ].map((feat, i) => (
                    <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                        {feat.icon}
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-primary mb-1">{feat.title}</h4>
                        <p className="text-muted-foreground text-sm leading-relaxed">{feat.desc}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative">
                <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100">
                  <img
                    src="https://images.unsplash.com/photo-1588072432836-e10032774350?w=700&h=700&fit=crop&auto=format"
                    alt="Smart classroom at Pawar Coaching Classes"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
                      <Sparkles className="w-8 h-8 text-secondary flex-shrink-0" />
                      <div>
                        <div className="font-bold text-primary text-sm">Modern Infrastructure</div>
                        <div className="text-xs text-muted-foreground">Equipped for success</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* ADMISSION PROCESS */}
        <section className="py-24 bg-primary relative text-white">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Simple Admission Process</h2>
              <p className="text-lg text-white/70">Start your journey to excellence in 4 easy steps.</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-white/10 -translate-y-1/2"></div>
              
              {[
                { step: "01", title: "Inquiry", desc: "Fill the form or call us to understand our courses." },
                { step: "02", title: "Counseling", desc: "Attend a free session to find the right fit." },
                { step: "03", title: "Enrollment", desc: "Submit documents and secure your seat." },
                { step: "04", title: "Learning", desc: "Begin your classes and path to success." }
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="relative z-10 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center text-white font-bold text-xl mb-6 shadow-[0_0_0_8px_rgba(255,255,255,0.1)]">
                    {item.step}
                  </div>
                  <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                  <p className="text-white/60 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="py-24 bg-slate-50 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-4xl md:text-5xl font-display font-bold text-primary mb-6">
                What Parents & Students Say
              </h2>
            </div>
            
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex gap-6 -ml-4 pl-4">
                {[
                  { name: "Sanjay Deshmukh", role: "Parent", text: "The personalized attention my daughter received helped her score 95% in 10th boards. Highly recommend Pawar Classes." },
                  { name: "Aditi Sharma", role: "JEE Aspirant", text: "The doubt solving sessions and mock tests are exactly what you need for JEE. The teachers are always available to help." },
                  { name: "Ramesh Patil", role: "Parent", text: "Very professional environment. The regular parent-teacher meetings kept us informed about our son's progress." },
                  { name: "Vikram Singh", role: "Medical Student", text: "Biology concepts were made so easy. The NEET test series simulated the real exam perfectly." }
                ].map((testimonial, i) => (
                  <div key={i} className="flex-[0_0_85%] min-w-0 md:flex-[0_0_400px] pl-4">
                    <div className="bg-white p-8 rounded-3xl shadow-lg border border-gray-100 h-full flex flex-col justify-between">
                      <div>
                        <div className="flex text-yellow-400 mb-6">
                          {[1,2,3,4,5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                        </div>
                        <p className="text-muted-foreground italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                          {testimonial.name.split(' ').map(n=>n[0]).join('')}
                        </div>
                        <div>
                          <div className="font-bold text-primary">{testimonial.name}</div>
                          <div className="text-sm text-secondary font-medium">{testimonial.role}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FAQ & CONTACT FORMS */}
        <section id="contact" className="py-24 bg-white relative">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid lg:grid-cols-2 gap-16">
              
              {/* FAQs */}
              <div>
                <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider">
                  Got Questions?
                </div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-primary mb-8">
                  Frequently Asked Questions
                </h2>
                
                <Accordion type="single" collapsible className="w-full">
                  {[
                    { q: "What are the batch timings?", a: "We have both morning and evening batches to suit school timings. Specific batch timings will be shared during counseling." },
                    { q: "Do you provide study material?", a: "Yes, comprehensive study material, printed notes, and question banks are provided for all subjects." },
                    { q: "What is the batch size?", a: "We strictly maintain small batch sizes of 30-40 students to ensure personalized attention." },
                    { q: "Can I take a demo lecture?", a: "Yes, you can attend up to 2 free demo lectures before making a decision." },
                    { q: "How are parents updated about progress?", a: "We conduct regular Parent-Teacher Meetings (PTMs) and send SMS updates regarding attendance and test scores." }
                  ].map((faq, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-b border-gray-100 py-2">
                      <AccordionTrigger className="text-left font-bold text-primary hover:text-secondary data-[state=open]:text-secondary">
                        {faq.q}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground leading-relaxed pt-2 pb-4">
                        {faq.a}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                
                {/* Find Us */}
                <div className="mt-12">
                  <h3 className="text-xl font-bold text-primary mb-6">Find Us</h3>
                  <div className="space-y-4">
                    <div className="flex items-start gap-4 bg-slate-50 rounded-2xl p-4 border border-gray-100">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm mb-0.5">Address</p>
                        <p className="text-muted-foreground text-sm">Near Ashok Stambh, Nashik,<br />Maharashtra, India — 422001</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-4 border border-gray-100">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <Phone className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm mb-0.5">Phone</p>
                        <p className="text-muted-foreground text-sm">+91 98765 43210</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-4 border border-gray-100">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm mb-0.5">Email</p>
                        <p className="text-muted-foreground text-sm">info@pawarcoaching.com</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 bg-slate-50 rounded-2xl p-4 border border-gray-100">
                      <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                        <Clock className="w-5 h-5 text-secondary" />
                      </div>
                      <div>
                        <p className="font-bold text-primary text-sm mb-0.5">Timings</p>
                        <p className="text-muted-foreground text-sm">Monday – Saturday: 7:00 AM – 10:00 PM</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contact Form Box (Tabbed) */}
              <div className="bg-slate-50 p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-2xl h-fit">
                <Tabs defaultValue="demo" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 mb-8 bg-white rounded-xl p-1 shadow-sm">
                    <TabsTrigger value="demo" className="rounded-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Free Demo</TabsTrigger>
                    <TabsTrigger value="inquiry" className="rounded-lg font-bold data-[state=active]:bg-primary data-[state=active]:text-white">Admission Inquiry</TabsTrigger>
                  </TabsList>
                  
                  {/* Demo Form */}
                  <TabsContent value="demo">
                    {demoSubmitted ? (
                      <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-10">
                        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                          <CheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>
                        <h3 className="text-2xl font-display font-bold text-green-700 mb-2">Demo Class Booked!</h3>
                        <p className="text-muted-foreground mb-1">Thank you, <strong>{demoName}</strong>!</p>
                        <p className="text-sm text-muted-foreground">We'll confirm your free demo session via call within 24 hours.</p>
                        <button onClick={() => { setDemoSubmitted(false); setDemoName(""); setDemoPhone(""); }} className="mt-6 text-sm text-secondary font-semibold hover:underline">Book another demo</button>
                      </motion.div>
                    ) : (
                      <>
                        <h3 className="text-2xl font-display font-bold text-primary mb-2">Book a Free Demo</h3>
                        <p className="text-muted-foreground text-sm mb-8">Experience our teaching methodology before you join.</p>
                        
                        <form className="space-y-5" onSubmit={handleDemoSubmit}>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Student Name *</label>
                            <Input value={demoName} onChange={e => setDemoName(e.target.value)} placeholder="Enter student name" className="rounded-xl h-12 bg-white" required />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Phone Number *</label>
                            <Input value={demoPhone} onChange={e => setDemoPhone(e.target.value)} placeholder="Enter mobile number" className="rounded-xl h-12 bg-white" required />
                          </div>
                          <div className="grid grid-cols-2 gap-5">
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Class</label>
                              <Select>
                                <SelectTrigger className="rounded-xl h-12 bg-white">
                                  <SelectValue placeholder="Select class" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="8">8th Standard</SelectItem>
                                  <SelectItem value="9">9th Standard</SelectItem>
                                  <SelectItem value="10">10th Standard</SelectItem>
                                  <SelectItem value="11">11th Science</SelectItem>
                                  <SelectItem value="12">12th Science</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Course</label>
                              <Select>
                                <SelectTrigger className="rounded-xl h-12 bg-white">
                                  <SelectValue placeholder="Select course" />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="boards">State/CBSE Boards</SelectItem>
                                  <SelectItem value="jee">JEE Main & Adv</SelectItem>
                                  <SelectItem value="neet">NEET Preparation</SelectItem>
                                  <SelectItem value="cet">MHT-CET</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </div>

                          <Button type="submit" className="w-full h-14 rounded-xl text-base font-bold bg-secondary hover:bg-secondary/90 shadow-xl shadow-secondary/20 mt-4">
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
                        <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-5">
                          <CheckCircle2 className="w-10 h-10 text-blue-600" />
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
                              <Input value={inquiryName} onChange={e => setInquiryName(e.target.value)} placeholder="Your name" className="rounded-xl h-12 bg-white" required />
                            </div>
                            <div className="space-y-2">
                              <label className="text-sm font-semibold text-primary">Phone *</label>
                              <Input value={inquiryPhone} onChange={e => setInquiryPhone(e.target.value)} placeholder="Your number" className="rounded-xl h-12 bg-white" required />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Email Address</label>
                            <Input type="email" placeholder="Your email" className="rounded-xl h-12 bg-white" />
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Interested Course</label>
                            <Select>
                              <SelectTrigger className="rounded-xl h-12 bg-white">
                                <SelectValue placeholder="Select course" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="foundation">Foundation (8th-10th)</SelectItem>
                                <SelectItem value="boards">11th-12th Boards</SelectItem>
                                <SelectItem value="jee">JEE Preparation</SelectItem>
                                <SelectItem value="neet">NEET Preparation</SelectItem>
                                <SelectItem value="cet">MHT-CET</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <label className="text-sm font-semibold text-primary">Message</label>
                            <Textarea placeholder="How can we help?" className="rounded-xl min-h-[100px] bg-white resize-none" />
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
                <a href="#" className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center text-white font-display font-bold text-xl">
                    P
                  </div>
                  <div>
                    <span className="block font-display font-bold text-xl leading-none text-white">Pawar</span>
                    <span className="block text-[10px] font-bold tracking-widest text-secondary uppercase mt-1">Coaching Classes</span>
                  </div>
                </a>
                <p className="text-slate-400 text-sm leading-relaxed mb-6">
                  Providing expert academic guidance and engineering success stories in Nashik since day one.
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
                    <span>Near Ashok Stambh, Nashik, Maharashtra, India - 422001</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>+91 98765 43210</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
                    <span>info@pawarcoaching.com</span>
                  </li>
                </ul>
              </div>
            </div>
            
            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-slate-500 text-sm">
                &copy; {new Date().getFullYear()} Pawar Coaching Classes. All Rights Reserved.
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
              className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-secondary text-white shadow-xl shadow-secondary/30 flex items-center justify-center hover:bg-secondary/90 transition-colors"
            >
              <ChevronUp className="w-6 h-6" />
            </motion.button>
          )}
        </AnimatePresence>

      </main>
    </div>
  );
}
