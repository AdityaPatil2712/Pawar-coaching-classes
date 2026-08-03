import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link, useParams } from "wouter";
import {
  ArrowLeft, BookOpen, GraduationCap, Target, CheckCircle,
  Clock, Users, Trophy, Medal, ChevronRight, Phone, Mail,
  CalendarDays, Layers, Atom, FlaskConical, Calculator, Dna,
  BookMarked, Star, ArrowRight, TrendingUp, Brain, Zap
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};
const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const courseData: Record<string, {
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  color: string;
  accentColor: string;
  icon: React.ReactNode;
  overview: string;
  highlights: { label: string; value: string }[];
  subjects: { name: string; icon: React.ReactNode; topics: string[] }[];
  features: { title: string; desc: string; icon: React.ReactNode }[];
  batches: { time: string; days: string; seats: number }[];
  outcomes: string[];
}> = {
  foundation: {
    slug: "foundation",
    title: "Foundation Board Program",
    subtitle: "Class 5th to 10th",
    tagline: "Build an unshakeable academic base — master concepts before the pressure begins.",
    color: "from-blue-600 to-indigo-700",
    accentColor: "blue",
    icon: <BookOpen className="w-10 h-10 text-white" />,
    overview:
      "The Foundation Board Program is designed to give students from Class 5th to 10th a rock-solid conceptual base across all major subjects. We follow both State Board and CBSE curricula, ensuring every student is exam-ready and confident. Our approach blends clarity of concepts, regular revision, and structured assessment so that no student is left behind.",
    highlights: [
      { label: "Classes", value: "5th to 10th" },
      { label: "Boards Covered", value: "State Board & CBSE" },
      { label: "Batch Size", value: "Max 30 Students" },
      { label: "Duration", value: "Academic Year" },
      { label: "Tests / Month", value: "4 Unit Tests" },
      { label: "Fee Structure", value: "Affordable & Transparent" }
    ],
    subjects: [
      {
        name: "Mathematics",
        icon: <Calculator className="w-5 h-5" />,
        topics: ["Algebra & Polynomials", "Geometry & Trigonometry", "Statistics & Probability", "Number Systems", "Coordinate Geometry"]
      },
      {
        name: "Science",
        icon: <Atom className="w-5 h-5" />,
        topics: ["Physics — Force, Light, Electricity", "Chemistry — Acids, Bases, Carbon Compounds", "Biology — Life Processes, Reproduction", "Environmental Science", "Practical Skills"]
      },
      {
        name: "English & Languages",
        icon: <BookMarked className="w-5 h-5" />,
        topics: ["Grammar & Composition", "Literature Analysis", "Essay & Letter Writing", "Comprehension Skills", "Communication Skills"]
      },
      {
        name: "Social Science",
        icon: <Layers className="w-5 h-5" />,
        topics: ["History & Political Science", "Geography", "Economics Basics", "Civics", "Current Affairs"]
      }
    ],
    features: [
      { title: "Small Batch Sizes", desc: "Max 30 students per batch ensuring every child gets individual attention from the teacher.", icon: <Users className="w-6 h-6" /> },
      { title: "Concept-First Teaching", desc: "We never rush to finish the syllabus. Strong concepts ensure students solve new problems with ease.", icon: <Brain className="w-6 h-6" /> },
      { title: "Weekly Unit Tests", desc: "Regular assessments identify weak areas early so corrections happen before exams — not during.", icon: <Trophy className="w-6 h-6" /> },
      { title: "Parent Progress Reports", desc: "Monthly written reports and PTMs keep parents informed and involved in their child's journey.", icon: <TrendingUp className="w-6 h-6" /> },
      { title: "Doubt Clearing Sessions", desc: "Dedicated doubt sessions after regular class timings — no question goes unanswered.", icon: <Zap className="w-6 h-6" /> },
      { title: "Printed Study Material", desc: "Curated notes, practice sheets, and previous year papers provided with every admission.", icon: <BookMarked className="w-6 h-6" /> }
    ],
    batches: [
      { time: "7:00 AM – 9:00 AM", days: "Mon to Sat", seats: 8 },
      { time: "4:00 PM – 6:00 PM", days: "Mon to Sat", seats: 12 },
      { time: "6:30 PM – 8:30 PM", days: "Mon to Sat", seats: 6 }
    ],
    outcomes: [
      "Score 90%+ in Board Examinations consistently",
      "Develop strong logical reasoning and analytical skills",
      "Build habits of discipline, time-management, and self-study",
      "Competitive exam readiness for the next level",
      "Confidence in all major subjects including Math and Science"
    ]
  },
  "higher-secondary": {
    slug: "higher-secondary",
    title: "Integrated 11th and 12th Batch",
    subtitle: "Class 11th & 12th Science",
    tagline: "Conquer your boards and lay the groundwork for elite entrance exams.",
    color: "from-indigo-600 to-violet-700",
    accentColor: "indigo",
    icon: <GraduationCap className="w-10 h-10 text-white" />,
    overview:
      "The Higher Secondary Science Program prepares Class 11th and 12th students for both Maharashtra HSC Board and the foundations of JEE/NEET. Our integrated teaching approach ensures students don't have to choose between board marks and entrance prep — we deliver both. With expert faculty in Physics, Chemistry, Mathematics, and Biology, every session is crafted for depth and exam precision.",
    highlights: [
      { label: "Classes", value: "11th & 12th Science" },
      { label: "Streams", value: "PCM & PCB" },
      { label: "Batch Size", value: "Max 35 Students" },
      { label: "Duration", value: "2-Year Program" },
      { label: "Tests / Month", value: "6 Chapter Tests" },
      { label: "Board Coverage", value: "HSC Maharashtra & CBSE" }
    ],
    subjects: [
      {
        name: "Physics",
        icon: <Atom className="w-5 h-5" />,
        topics: ["Mechanics & Laws of Motion", "Electricity & Magnetism", "Optics & Wave Optics", "Thermodynamics", "Modern Physics & Semiconductor"]
      },
      {
        name: "Chemistry",
        icon: <FlaskConical className="w-5 h-5" />,
        topics: ["Physical Chemistry — Thermodynamics, Equilibrium", "Organic Chemistry — Mechanisms, Named Reactions", "Inorganic Chemistry — Periodic Table, Coordination", "Electrochemistry & Surface Chemistry", "Practical & Numerical Chemistry"]
      },
      {
        name: "Mathematics",
        icon: <Calculator className="w-5 h-5" />,
        topics: ["Calculus — Differentiation & Integration", "Algebra — Matrices, Determinants, Complex Numbers", "Coordinate Geometry & Vectors", "Probability & Statistics", "Trigonometry & Applications"]
      },
      {
        name: "Biology",
        icon: <Dna className="w-5 h-5" />,
        topics: ["Cell Biology & Biotechnology", "Genetics & Evolution", "Plant Physiology", "Human Physiology & Reproduction", "Ecology & Environmental Biology"]
      }
    ],
    features: [
      { title: "Board + Entrance Integration", desc: "Syllabus mapped to both HSC boards and JEE/NEET so students get dual benefit from every lecture.", icon: <Layers className="w-6 h-6" /> },
      { title: "Chapter-wise Test Series", desc: "6 tests per month including MCQ rounds modeled on JEE/NEET pattern alongside board-style questions.", icon: <Trophy className="w-6 h-6" /> },
      { title: "Expert Subject Faculty", desc: "Each subject taught by a dedicated expert — not a general teacher trying to cover everything.", icon: <Users className="w-6 h-6" /> },
      { title: "Practical Lab Support", desc: "Practical exam preparation and lab sessions to score full marks in practical components of HSC.", icon: <FlaskConical className="w-6 h-6" /> },
      { title: "Revision Strategy", desc: "Structured last-3-month revision plan ensuring board exam readiness without stress.", icon: <CalendarDays className="w-6 h-6" /> },
      { title: "Career Counseling", desc: "Stream selection, college options, and entrance strategy counseled by experienced mentors.", icon: <TrendingUp className="w-6 h-6" /> }
    ],
    batches: [
      { time: "7:00 AM – 10:00 AM", days: "Mon to Sat", seats: 5 },
      { time: "3:00 PM – 6:00 PM", days: "Mon to Sat", seats: 10 },
      { time: "6:30 PM – 9:30 PM", days: "Mon to Sat", seats: 4 }
    ],
    outcomes: [
      "Score 90%+ in HSC Board (Physics, Chemistry, Math/Bio)",
      "Build strong entrance exam fundamentals for JEE & NEET",
      "Master concept application — not just rote learning",
      "Develop exam temperament and time management under pressure",
      "College admission guidance for top engineering and medical colleges"
    ]
  },
  competitive: {
    slug: "competitive",
    title: "Competitive Exam Program",
    subtitle: "JEE Main & Advanced · NEET · MHT-CET",
    tagline: "Elite preparation for India's toughest entrance exams — precision over shortcuts.",
    color: "from-orange-500 to-red-600",
    accentColor: "orange",
    icon: <Target className="w-10 h-10 text-white" />,
    overview:
      "The Competitive Exam Program is our flagship offering — built specifically for students aiming for IITs, NITs, AIIMS, and top government engineering and medical colleges. We combine conceptual depth, rigorous problem-solving, and test-series strategy to ensure students are battle-ready. Our faculty have guided students to top percentiles in JEE, impressive NEET scores, and MHT-CET ranks.",
    highlights: [
      { label: "Exams Covered", value: "JEE / NEET / MHT-CET" },
      { label: "Batch Size", value: "Max 40 Students" },
      { label: "Test Series", value: "Full Mock Tests Weekly" },
      { label: "Duration", value: "1 or 2 Year Intensive" },
      { label: "Study Material", value: "Comprehensive + Digital" },
      { label: "Success Rate", value: "95% in Target Exams" }
    ],
    subjects: [
      {
        name: "Physics (JEE/NEET/CET)",
        icon: <Atom className="w-5 h-5" />,
        topics: ["Mechanics — Rotational, SHM, Waves", "Electrostatics & Electrodynamics", "Optics, Modern & Nuclear Physics", "JEE Advanced Level Problems", "NEET-specific Conceptual Questions"]
      },
      {
        name: "Chemistry (All Exams)",
        icon: <FlaskConical className="w-5 h-5" />,
        topics: ["Physical Chemistry — Numericals, Equilibrium", "Organic Chemistry — Mechanisms, GOC", "Inorganic Chemistry — NCERT Deep Dive", "JEE Advanced Organic Problems", "NEET Inorganic Mastery"]
      },
      {
        name: "Mathematics (JEE/CET)",
        icon: <Calculator className="w-5 h-5" />,
        topics: ["Calculus — Advanced Differentiation & Integration", "Algebra & Complex Numbers", "Conic Sections & Coordinate Geometry", "Probability & Permutation/Combination", "JEE Advanced Level Proof Problems"]
      },
      {
        name: "Biology (NEET)",
        icon: <Dna className="w-5 h-5" />,
        topics: ["NCERT-based Intensive Coverage", "Genetics, Molecular Biology", "Human Physiology — System-wise Deep Dive", "Ecology & Environment", "NEET Previous Year Analysis"]
      }
    ],
    features: [
      { title: "Weekly Full Mock Tests", desc: "Timed mock tests mirroring JEE/NEET/CET paper patterns, followed by detailed solution walkthroughs.", icon: <Trophy className="w-6 h-6" /> },
      { title: "Advanced Problem Solving", desc: "Daily problem-solving sessions targeting JEE Advanced and NEET 680+ difficulty questions.", icon: <Brain className="w-6 h-6" /> },
      { title: "Personalized Rank Analysis", desc: "After every mock test, students receive detailed rank analysis and weak-area improvement plans.", icon: <TrendingUp className="w-6 h-6" /> },
      { title: "Previous Year Papers", desc: "10 years of JEE/NEET/CET papers dissected topic-by-topic — trends, patterns, and shortcut methods.", icon: <BookMarked className="w-6 h-6" /> },
      { title: "Crash Course & Revision", desc: "Targeted 45-day revision sprints before each exam with high-yield topic prioritization.", icon: <Zap className="w-6 h-6" /> },
      { title: "Doubt Marathon Sessions", desc: "2-hour marathon doubt sessions every Sunday to clear accumulated questions from the entire week.", icon: <CalendarDays className="w-6 h-6" /> }
    ],
    batches: [
      { time: "7:00 AM – 11:00 AM", days: "Mon to Sat", seats: 6 },
      { time: "2:00 PM – 6:00 PM", days: "Mon to Sat", seats: 9 },
      { time: "6:00 PM – 10:00 PM", days: "Mon to Sat", seats: 3 }
    ],
    outcomes: [
      "Qualify JEE Main with 95+ percentile / JEE Advanced selection",
      "Score 650+ in NEET for MBBS in government medical colleges",
      "MHT-CET rank in top 1000 for premier Maharashtra engineering colleges",
      "Develop the problem-solving mindset required for competitive exams",
      "Exam strategy mastery — time allocation, attempt selection, and accuracy"
    ]
  }
};

const WEB3FORMS_ACCESS_KEY = "0cec8208-4200-4ba8-9195-9cf0b76073aa"; // Replace with your actual Web3Forms Access Key (e.g. from web3forms.com)

export default function CoursePage() {
  const params = useParams<{ slug: string }>();
  const slug = params.slug ?? "foundation";
  const course = courseData[slug];

  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [batch, setBatch] = useState("");

  if (!course) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8">
        <h1 className="text-3xl font-bold text-primary mb-4">Course Not Found</h1>
        <Link href="/">
          <Button className="bg-secondary text-white rounded-full">Back to Home</Button>
        </Link>
      </div>
    );
  }

  const handleEnroll = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;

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
          subject: `New Enrollment Request for ${course.title} - Arunav Classes`,
          from_name: "Arunav Classes Website",
          to_email: "adityapatil27122003@gmail.com",
          name: name,
          phone: phone,
          email: email || "Not provided",
          course: course.title,
          preferred_batch: batch || "Not selected"
        })
      });
    } catch (err) {
      console.error("Web3Forms submission failed:", err);
    }

    // Trigger WhatsApp Click-To-Chat
    const whatsappNumber = "8530745215";
    const message = `Hello Arunav Classes, I would like to enroll in the ${course.title} program.\n\n*Details*:\n- Name: ${name}\n- Phone: ${phone}\n- Email: ${email || "Not provided"}\n- Preferred Batch: ${batch || "Not selected"}`;
    window.open(`https://api.whatsapp.com/send?phone=91${whatsappNumber}&text=${encodeURIComponent(message)}`, "_blank");

    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Sticky Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 py-4">
        <div className="container mx-auto px-4 md:px-6 flex items-center gap-4">
          <Link href="/">
            <button className="flex items-center gap-2 text-primary hover:text-secondary transition-colors group">
              <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </div>
              <span className="font-semibold text-sm">Back to Home</span>
            </button>
          </Link>
          <div className="h-6 w-px bg-gray-200" />
          <a href="/" className="flex items-center gap-2">
            <img src="/logo.png" alt="Arunav Classes" className="h-8 w-auto object-contain" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className={`relative bg-gradient-to-br ${course.color} py-20 md:py-32 overflow-hidden`}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-3xl">
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/15 text-white text-sm font-bold mb-6 backdrop-blur-sm border border-white/20">
              <Star className="w-3 h-3 fill-current" /> Academic Program
            </motion.div>
            <motion.div variants={fadeUp} className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 flex items-center justify-center mb-6">
              {course.icon}
            </motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {course.title}
            </motion.h1>
            <motion.div variants={fadeUp} className="text-xl text-white/80 font-semibold mb-4">{course.subtitle}</motion.div>
            <motion.p variants={fadeUp} className="text-lg text-white/70 mb-8 max-w-xl leading-relaxed">
              {course.tagline}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4">
              <a href="#enroll">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 rounded-full px-8 h-13 font-bold shadow-xl">
                  Enroll Now <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </a>
              <a href="#curriculum">
                <Button size="lg" variant="outline" className="rounded-full px-8 h-13 font-bold border-2 border-white/30 text-white hover:bg-white/10">
                  View Curriculum
                </Button>
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Quick Highlights Bar */}
      <section className="bg-white border-b border-gray-100 py-8 shadow-sm">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {course.highlights.map((h, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="text-center">
                <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">{h.label}</div>
                <div className="text-sm font-bold text-primary">{h.value}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
                Program Overview
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
                Why this program delivers results
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                {course.overview}
              </p>
              <div className="space-y-3">
                {course.outcomes.map((o, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    </div>
                    <span className="text-primary/80 font-medium">{o}</span>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-2 gap-4">
              {[
                { icon: <Users className="w-7 h-7 text-blue-600" />, label: "Small Batches", bg: "bg-blue-50" },
                { icon: <Trophy className="w-7 h-7 text-orange-500" />, label: "Top Results", bg: "bg-orange-50" },
                { icon: <BookMarked className="w-7 h-7 text-purple-600" />, label: "Study Material", bg: "bg-purple-50" },
                { icon: <Medal className="w-7 h-7 text-green-600" />, label: "95% Success", bg: "bg-green-50" },
              ].map((item, i) => (
                <div key={i} className={`${item.bg} rounded-3xl p-6 flex flex-col items-center justify-center text-center aspect-square shadow-sm border border-white`}>
                  <div className="mb-3">{item.icon}</div>
                  <div className="font-bold text-primary text-sm">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Curriculum */}
      <section id="curriculum" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 rounded-full bg-secondary/10 text-secondary font-bold text-sm mb-4 uppercase tracking-wider">
              Curriculum
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary">Subject-wise Coverage</h2>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-2 gap-6">
            {course.subjects.map((subj, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-slate-50 rounded-3xl p-8 border border-gray-100 hover:-translate-y-1 transition-transform duration-300">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    {subj.icon}
                  </div>
                  <h3 className="text-xl font-bold text-primary">{subj.name}</h3>
                </div>
                <ul className="space-y-2.5">
                  {subj.topics.map((topic, ti) => (
                    <li key={ti} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <ChevronRight className="w-4 h-4 text-secondary mt-0.5 flex-shrink-0" />
                      {topic}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Makes This Program Different</h2>
            <p className="text-white/60 max-w-xl mx-auto">Every feature is designed with one goal — results that speak.</p>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid md:grid-cols-3 gap-6">
            {course.features.map((feat, i) => (
              <motion.div key={i} variants={fadeUp} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 text-secondary flex items-center justify-center mb-4">
                  {feat.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{feat.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Batch Timings */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <div className="inline-block px-4 py-1.5 rounded-full bg-primary/5 text-primary font-bold text-sm mb-4 uppercase tracking-wider">
              Batch Schedule
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Choose Your Batch Timing</h2>
            <p className="text-muted-foreground">Limited seats available — book early to secure your preferred slot.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {course.batches.map((batch, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className={`bg-white rounded-3xl p-8 border-2 shadow-lg text-center ${batch.seats <= 5 ? "border-secondary" : "border-gray-100"} relative`}>
                {batch.seats <= 5 && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary text-white text-xs font-bold px-3 py-1 rounded-full">
                    Almost Full
                  </div>
                )}
                <div className="w-12 h-12 rounded-full bg-primary/5 flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <div className="text-xl font-bold text-primary mb-1">{batch.time}</div>
                <div className="text-sm text-muted-foreground font-medium mb-4">{batch.days}</div>
                <div className={`text-sm font-bold px-3 py-1 rounded-full inline-block ${batch.seats <= 5 ? "bg-red-50 text-red-600" : "bg-green-50 text-green-600"}`}>
                  {batch.seats} Seats Left
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enroll CTA */}
      <section id="enroll" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Ready to Enroll?</h2>
              <p className="text-muted-foreground">Fill in your details and our team will contact you within 24 hours to confirm your enrollment.</p>
            </div>

            {submitted ? (
              <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-green-50 border-2 border-green-200 rounded-3xl p-12 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-800 mb-3">Enrollment Inquiry Received!</h3>
                <p className="text-green-700 mb-2">Thank you, <strong>{name}</strong>! Your enrollment request for <strong>{course.title}</strong> has been submitted.</p>
                <p className="text-green-600 text-sm mb-8">Our team will call you on <strong>{phone}</strong> within 24 hours to confirm your batch and complete the admission process.</p>
                <Link href="/">
                  <Button variant="outline" className="rounded-full border-green-300 text-green-700 hover:bg-green-100">
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back to Home
                  </Button>
                </Link>
              </motion.div>
            ) : (
              <div className="bg-slate-50 rounded-3xl p-8 md:p-12 border border-gray-100 shadow-xl">
                <form onSubmit={handleEnroll} className="space-y-5">
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Student Name *</label>
                      <Input value={name} onChange={e => setName(e.target.value)} placeholder="Full name" className="rounded-xl h-12 bg-white" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Phone Number *</label>
                      <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Mobile number" className="rounded-xl h-12 bg-white" required />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-5">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Email Address</label>
                      <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email (optional)" className="rounded-xl h-12 bg-white" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-primary">Preferred Batch</label>
                      <Select onValueChange={setBatch} value={batch}>
                        <SelectTrigger className="rounded-xl h-12 bg-white"><SelectValue placeholder="Select batch" /></SelectTrigger>
                        <SelectContent>
                          {course.batches.map((b, i) => (
                            <SelectItem key={i} value={b.time}>{b.time}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-primary">Course</label>
                    <Input value={course.title} readOnly className="rounded-xl h-12 bg-white/70 text-primary/70" />
                  </div>
                  <Button type="submit" className="w-full h-14 rounded-xl text-base font-bold bg-secondary hover:bg-secondary/90 shadow-xl shadow-secondary/20 mt-2">
                    Submit Enrollment Request <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                  <p className="text-center text-xs text-muted-foreground">We'll contact you within 24 hours. No spam, ever.</p>
                </form>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 py-10 border-t border-white/10">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <img src="/logo.png" alt="Arunav Classes" className="h-8 w-auto object-contain bg-white p-1 rounded" />
          </div>
          <div className="flex items-center justify-center gap-6 text-slate-400 text-sm mb-4">
            <div className="flex items-center gap-2"><Phone className="w-4 h-4 text-secondary" /><span>+91 79721 78566</span></div>
            <div className="flex items-center gap-2"><Mail className="w-4 h-4 text-secondary" /><span>info@arunavclasses.com</span></div>
          </div>
          <p className="text-slate-500 text-sm">&copy; {new Date().getFullYear()} Arunav Classes. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}
