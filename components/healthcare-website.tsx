"use client";

import { useRef, useState, type FormEvent, type ChangeEvent } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import {
  ArrowRight,
  Smartphone,
  CalendarCheck,
  ShieldCheck,
  BarChart3,
  CalendarClock,
  Search,
  HeartPulse,
  BadgeCheck,
  CheckCircle2,
  Lightbulb,
  Palette,
  Code2,
  Rocket,
  Headphones,
  ChevronDown,
  Phone,
  Lock,
  Handshake,
  Loader2,
  UserRound,
  Stethoscope,
  MapPin,
  MessageCircle,
  LayoutTemplate,
  Plug,
  LineChart,
  Gauge,
  Navigation,
  MousePointerClick,
  Accessibility,
  Globe,
  FileCode2,
  Server,
  Cloud,
  EyeOff,
  KeyRound,
  FileCheck2,
  Mail,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Turnstile, { verifyTurnstile, type TurnstileHandle } from "@/components/Turnstile";


/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */

const trustPoints = [
  { icon: Smartphone, label: "Mobile-Friendly Design" },
  { icon: CalendarCheck, label: "Easy Appointment Enquiries" },
  { icon: ShieldCheck, label: "Secure Website Implementation" },
  { icon: BarChart3, label: "SEO-Friendly Structure" },
];

const challenges = [
  {
    icon: CalendarClock,
    title: "Outdated Website Design",
    text: "An old-fashioned website may not reflect the professionalism and quality of your medical practice.",
  },
  {
    icon: CalendarCheck,
    title: "Difficult Appointment Enquiries",
    text: "Patients need a simple way to request appointments without navigating complicated forms.",
  },
  {
    icon: Smartphone,
    title: "Poor Mobile Experience",
    text: "A website that does not work properly on smartphones can frustrate visitors and make important information difficult to access.",
  },
  {
    icon: Search,
    title: "Limited Online Visibility",
    text: "Poor site structure, missing content and technical issues can make it harder for potential patients to discover your practice through search engines.",
  },
  {
    icon: HeartPulse,
    title: "Unclear Medical Services",
    text: "Visitors should be able to understand your specialties, treatments, facilities and consultation options.",
  },
  {
    icon: BadgeCheck,
    title: "Lack of Website Trust Signals",
    text: "Missing doctor profiles, clinic information, contact details and transparent policies can leave visitors with unanswered questions.",
  },
];

const services = [
  {
    image: "/healthcare/hospital-building.jpg",
    title: "Hospital Website Development",
    text: "Create a professional hospital website with dedicated pages for departments, medical specialties, doctors, facilities and patient information.",
    features: [
      "Department and specialty pages",
      "Doctor profile directories",
      "Hospital facilities and infrastructure",
      "Appointment enquiry forms",
      "Location and contact information",
    ],
  },
  {
    image: "/healthcare/clinic-consultation.jpg",
    title: "Clinic Website Design",
    text: "Establish a professional online presence for your clinic with an organized layout that helps visitors understand your services and consultation process.",
    features: [
      "Clinic introduction",
      "Treatment and service pages",
      "Doctor information",
      "Appointment request forms",
      "Opening hours and location",
    ],
  },
  {
    image: "/healthcare/doctor-portrait.jpg",
    title: "Doctor Website Development",
    text: "Build a personal professional website where doctors can introduce their qualifications, experience, specialties and consultation services.",
    features: [
      "Professional doctor profiles",
      "Qualifications and credentials",
      "Areas of specialization",
      "Consultation information",
      "Contact and appointment enquiries",
    ],
  },
  {
    image: "/healthcare/dental-clinic.jpg",
    title: "Dental Website Design",
    text: "Present your dental practice with dedicated treatment information, dentist profiles and convenient appointment enquiry options.",
    features: ["Dental treatment pages", "Dentist profiles", "Clinic gallery", "Appointment requests", "Patient information"],
  },
  {
    image: "/healthcare/diagnostic-lab.jpg",
    title: "Diagnostic Centre Website",
    text: "Make laboratory services, diagnostic facilities and important visitor information accessible through a well-organized website.",
    features: ["Diagnostic test information", "Laboratory services", "Centre locations", "Enquiry forms", "Operating hours"],
  },
  {
    image: "/healthcare/healthcare-portal.jpg",
    title: "Healthcare Portal Development",
    text: "Develop custom digital platforms for healthcare businesses that require advanced functionality and integrated workflows.",
    features: [
      "Patient and staff portals",
      "Role-based access",
      "Appointment management",
      "Third-party API integrations",
      "Custom dashboards",
    ],
  },
];

const patientFeatures = [
  {
    icon: CalendarCheck,
    title: "Online Appointment Request",
    text: "Allow visitors to submit appointment enquiries through an easy-to-use form. Requests can be routed to your designated team for confirmation.",
  },
  {
    icon: UserRound,
    title: "Doctor Profiles and Specialties",
    text: "Display doctor qualifications, professional experience, specialties and consultation details in organized profile pages.",
  },
  {
    icon: Stethoscope,
    title: "Medical Services and Treatment Pages",
    text: "Present your departments, diagnostic services and treatment information through clear, accessible content.",
  },
  {
    icon: MapPin,
    title: "Contact and Location Integration",
    text: "Help visitors find your clinic using maps, contact information, directions and operating hours.",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp and Phone Integration",
    text: "Make it easier for visitors to contact your reception or enquiry team using appropriate communication links.",
  },
  {
    icon: LayoutTemplate,
    title: "Content Management System",
    text: "Update website content, images, service information and announcements through a suitable content management system.",
  },
];

const technicalFeatures = [
  {
    icon: ShieldCheck,
    title: "Secure Website Architecture",
    text: "Implement SSL, appropriate access controls and security measures based on the website's functionality and data requirements.",
  },
  {
    icon: Plug,
    title: "Third-Party Integrations",
    text: "Connect suitable external services such as appointment platforms, payment gateways and healthcare management systems.",
  },
  {
    icon: LineChart,
    title: "Website Analytics",
    text: "Integrate appropriate analytics and enquiry tracking while respecting applicable privacy requirements.",
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    text: "Optimize images, scripts, layouts and page resources to support a smooth browsing experience.",
  },
];

const uxPoints = [
  {
    icon: Navigation,
    title: "Mobile-Friendly Navigation",
    text: "Simple menus, readable text and touch-friendly buttons help visitors navigate your website comfortably.",
  },
  {
    icon: MousePointerClick,
    title: "Clear Appointment Actions",
    text: "Strategically placed enquiry options help visitors contact your practice when they need assistance.",
  },
  {
    icon: Accessibility,
    title: "Accessible Content Layout",
    text: "Organized headings, readable typography, suitable contrast and descriptive links improve content accessibility.",
  },
];

const seoStructure = [
  "Clean and descriptive URLs",
  "Proper heading hierarchy",
  "Unique page titles and descriptions",
  "XML sitemap",
  "Robots.txt configuration",
  "Canonical tags",
  "Internal linking structure",
];

const technicalSeo = [
  "Mobile-friendly development",
  "Image optimization and descriptive alt text",
  "Structured data where appropriate",
  "Core Web Vitals optimization",
  "HTTPS implementation",
  "Crawlability and indexability checks",
];

const processSteps = [
  {
    icon: Lightbulb,
    step: "01",
    title: "Discovery and Requirements",
    text: "We understand your healthcare business, target audience, services and website objectives.",
  },
  {
    icon: Palette,
    step: "02",
    title: "UI/UX Design",
    text: "Our team plans the website layout, navigation and visual experience around your brand and audience.",
  },
  {
    icon: Code2,
    step: "03",
    title: "Website Development",
    text: "We develop the approved design with suitable technologies and required functionality.",
  },
  {
    icon: CheckCircle2,
    step: "04",
    title: "Testing and Quality Assurance",
    text: "We check the website across devices, browsers, forms, navigation and essential technical elements.",
  },
  {
    icon: Rocket,
    step: "05",
    title: "Website Launch",
    text: "We prepare the website for deployment and verify its key functionality after launch.",
  },
  {
    icon: Headphones,
    step: "06",
    title: "Maintenance and Support",
    text: "We can provide ongoing updates, technical maintenance and assistance based on your selected support arrangement.",
  },
];

const techLogos = [
  { name: "WordPress", src: "/techStack/wordPress.svg" },
  { name: "React", src: "/techStack/react.svg" },
  { name: "Next.js", src: "/techStack/nextJs.svg" },
  { name: "Node.js", src: "/techStack/nodeJs.svg" },
  { name: "MySQL", src: "/techStack/mySql.svg" },
];

const techGroups = [
  { icon: Globe, title: "Development Platforms", items: ["WordPress", "React", "Next.js", "Custom Web Development"] },
  { icon: FileCode2, title: "Frontend Technologies", items: ["HTML5", "CSS3", "JavaScript", "TypeScript", "Tailwind CSS"] },
  { icon: Server, title: "Backend and Database", items: ["Node.js", "Express.js", "MongoDB", "PostgreSQL", "API Integrations"] },
  {
    icon: Cloud,
    title: "Infrastructure and Deployment",
    items: ["Cloud Hosting", "SSL Configuration", "Website Backup Solutions", "Performance Monitoring"],
  },
];

const whyUs = [
  {
    title: "Customized Development",
    text: "We develop website layouts and functionality according to your practice, services and project goals.",
  },
  {
    title: "User-Focused Design",
    text: "We prioritize clear navigation, accessible information and straightforward enquiry journeys.",
  },
  {
    title: "SEO-Friendly Development",
    text: "We implement essential on-page and technical SEO elements during the development process.",
  },
  {
    title: "Scalable Solutions",
    text: "We build websites with future improvements and additional functionality in mind.",
  },
  {
    title: "Transparent Communication",
    text: "We keep you informed about project requirements, development progress and delivery milestones.",
  },
  {
    title: "Ongoing Technical Support",
    text: "We offer maintenance and support options to help keep your website updated and functional.",
  },
];

const trustItems = [
  {
    icon: EyeOff,
    title: "Privacy-Conscious Development",
    text: "Forms and integrations should collect only the information necessary for their intended purpose.",
  },
  {
    icon: KeyRound,
    title: "Secure Access and Data Handling",
    text: "Where applicable, we implement appropriate authentication, access permissions, encryption and secure integrations.",
  },
  {
    icon: FileCheck2,
    title: "Transparent Medical Information",
    text: "Doctor qualifications, healthcare services and medical information should be accurate and reviewed by the relevant healthcare professionals.",
  },
];

const healthcareFaqs = [
  {
    q: "How much does it cost to develop a healthcare website?",
    a: "The cost depends on your website size, design requirements, functionality, integrations and content requirements. Contact our team for a project-specific estimate.",
  },
  {
    q: "How long does it take to build a medical website?",
    a: "The timeline depends on the number of pages, design complexity, required features and availability of content. We provide an estimated schedule after understanding your requirements.",
  },
  {
    q: "Can you develop a website for an individual doctor?",
    a: "Yes. We can create professional websites for individual doctors, consultants and medical specialists, including profiles, services and appointment enquiry options.",
  },
  {
    q: "Can patients request appointments through the website?",
    a: "Yes. We can integrate appointment enquiry forms or suitable scheduling systems based on your workflow.",
  },
  {
    q: "Will the website work on mobile phones?",
    a: "Yes. We develop responsive layouts that adapt to smartphones, tablets and desktop screens.",
  },
  {
    q: "Can you redesign my existing hospital or clinic website?",
    a: "Yes. We can review your existing website and redesign its layout, navigation, content structure and technical functionality.",
  },
  {
    q: "Do you provide website maintenance after launch?",
    a: "Yes. Maintenance options can include software updates, backups, security checks, performance monitoring and technical assistance.",
  },
  {
    q: "Can you optimize my website for Google?",
    a: "We implement technical and on-page SEO foundations. Ongoing search visibility depends on content quality, competition, authority and other ranking factors.",
  },
  {
    q: "Can you integrate online payments and healthcare software?",
    a: "Yes. Third-party integrations can be considered according to the selected platform, software capabilities and security requirements.",
  },
  {
    q: "Do you develop custom healthcare portals?",
    a: "Yes. We can discuss custom portals, dashboards, access management and other advanced functionality according to your project scope.",
  },
];

const businessTypes = [
  "Hospital",
  "Multi-Specialty Clinic",
  "Dental Clinic",
  "Dermatology Clinic",
  "Diagnostic Centre",
  "Physiotherapy Centre",
  "Individual Doctor",
  "Other",
];
const requirements = [
  "New Website Development",
  "Existing Website Redesign",
  "Appointment Booking Integration",
  "Healthcare Portal Development",
  "Website Maintenance",
];
const budgets = ["Under ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "₹3,00,000+"];

/* ------------------------------------------------------------------ */
/* Pieces                                                               */
/* ------------------------------------------------------------------ */

function ConsultationForm() {
  const empty = { name: "", email: "", phone: "", businessType: "", requirement: "", budget: "", message: "", website: "" };
  const [form, setForm] = useState(empty);
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const captchaRef = useRef<TurnstileHandle>(null);
  const [captchaToken, setCaptchaToken] = useState("");

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    // Honeypot: bots fill the hidden "website" field, humans never see it.
    if (form.website) {
      setStatus("success");
      return;
    }
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!consent) {
      setError("Please agree to be contacted about your enquiry.");
      return;
    }

    setSubmitting(true);
    setStatus("idle");
    if (!(await verifyTurnstile(captchaToken))) {
      setError("Please complete the security check and try again.");
      captchaRef.current?.reset();
      setSubmitting(false);
      return;
    }
    try {
      await emailjs.send(
        "service_cpimxvx",
        "template_1jx7d4f",
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          phone: form.phone.trim(),
          company: form.businessType,
          service: `Healthcare Website - ${form.requirement}`,
          budget: form.budget,
          message: form.message.trim(),
        },
        "p9vpnTJbkTsiHCJi5"
      );
      setStatus("success");
      setForm(empty);
      setConsent(false);
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus("error");
    } finally {
      setSubmitting(false);
      captchaRef.current?.reset();
    }
  };

  const inputCls =
    "w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-[13px] text-gray-800 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100";

  const Select = ({ name, value, placeholder, options, required = true }: {
    name: string; value: string; placeholder: string; options: string[]; required?: boolean;
  }) => (
    <div className="relative">
      <select name={name} value={value} onChange={onChange} required={required} className={`${inputCls} appearance-none pr-9 ${value ? "" : "text-gray-400"}`}>
        <option value="" disabled={required}>{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o} className="text-gray-800">{o}</option>
        ))}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-3 h-4 w-4 text-gray-500" />
    </div>
  );

  return (
    <div id="consultation-form" className="rounded-xl bg-white p-6 md:p-7 shadow-[0_20px_60px_-15px_rgba(30,64,175,0.35)] ring-1 ring-slate-100">
      <h2 className="text-2xl font-bold leading-tight text-[#0f1f3d]">Let&apos;s Build Your Healthcare Website</h2>
      <p className="mt-2 text-sm text-gray-600">
        Tell us about your medical practice. Our team will discuss your requirements and suggest a suitable website
        solution.
      </p>

      {status === "success" ? (
        <div className="mt-6 rounded-xl bg-green-50 p-6 text-center">
          <CheckCircle2 className="mx-auto h-10 w-10 text-green-600" />
          <p className="mt-3 font-semibold text-green-700">Thank you! Your enquiry has been sent.</p>
          <p className="mt-1 text-sm text-green-700/80">Our team will get back to you shortly.</p>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-5 space-y-3" noValidate={false}>
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="name" value={form.name} onChange={onChange} required minLength={2} maxLength={80} placeholder="Full Name *" className={inputCls} />
            <input name="phone" type="tel" value={form.phone} onChange={onChange} required maxLength={18} placeholder="Phone Number *" className={inputCls} />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <input name="email" type="email" value={form.email} onChange={onChange} required maxLength={120} placeholder="Work Email Address *" className={inputCls} />
            {Select({ name: "businessType", value: form.businessType, placeholder: "Business Type *", options: businessTypes })}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {Select({ name: "requirement", value: form.requirement, placeholder: "Requirement *", options: requirements })}
            {Select({ name: "budget", value: form.budget, placeholder: "Estimated Budget *", options: budgets })}
          </div>
          <textarea name="message" value={form.message} onChange={onChange} required minLength={10} maxLength={2000} rows={2} placeholder="Project Details * — Tell us about your project..." className={inputCls} />

          {/* Honeypot (hidden from people) */}
          <input name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <label className="flex items-start gap-2 text-xs text-gray-600">
            <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 rounded border-gray-300 accent-blue-600" />
            I agree to be contacted by SVM IT Solution regarding this enquiry.
          </label>

          <Turnstile ref={captchaRef} onVerify={setCaptchaToken} />

          {error && <p className="text-xs text-red-600">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-70"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            {submitting ? "Sending..." : "Request My Free Consultation"}
            {!submitting && <ArrowRight className="h-4 w-4" />}
          </button>
          {status === "error" && (
            <p className="text-center text-xs text-red-600">Something went wrong. Please try again or call +91 6388744723.</p>
          )}
          <p className="flex items-start justify-center gap-1.5 text-center text-[11px] leading-snug text-gray-500">
            <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            Your project information will be used to respond to your enquiry. No medical or patient information is required.
          </p>
        </form>
      )}
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {healthcareFaqs.map((f, i) => (
        <div key={f.q} className="rounded-md border border-slate-200 bg-white transition hover:border-blue-300">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-[13px] font-medium text-slate-800"
            aria-expanded={open === i}
          >
            <h3>{f.q}</h3>
            <span className="text-xl leading-none text-blue-600">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="px-4 pb-3 text-[13px] leading-relaxed text-slate-600">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

const Bar = () => <span className="mb-4 block h-1 w-12 rounded-full bg-blue-600" />;

const Check = ({ children }: { children: React.ReactNode }) => (
  <li className="flex items-start gap-2 text-sm text-gray-700">
    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
    <span>{children}</span>
  </li>
);

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

/* Desktop + tablet + mobile frames built in code; swap the photos inside via `screens` below. */
const screens = {
  desktop: "/healthcare/screen-desktop.jpg",
  tablet: "/healthcare/screen-tablet.jpg",
  mobile: "/healthcare/screen-mobile.jpg",
};

function MiniSite({ image, size }: { image: string; size: "lg" | "md" | "sm" }) {
  const big = size === "lg";
  return (
    <div className="flex h-full flex-col bg-white">
      <div className={`flex items-center justify-between border-b border-slate-100 ${big ? "px-3 py-1.5" : "px-2 py-1"}`}>
        <div className="flex items-center gap-1">
          <HeartPulse className={`${big ? "h-3 w-3" : "h-2 w-2"} text-blue-600`} />
          <span className={`${big ? "text-[7px]" : "text-[5px]"} font-bold text-[#0f1f3d]`}>CityCare</span>
        </div>
        {size !== "sm" && (
          <div className="flex gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className={`${big ? "h-1 w-4" : "h-0.5 w-2.5"} rounded bg-slate-200`} />
            ))}
          </div>
        )}
        <span className={`${big ? "px-1.5 py-0.5 text-[5px]" : "px-1 text-[4px]"} rounded bg-blue-600 font-semibold text-white`}>Book</span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 to-transparent" />
        <div className={`relative ${big ? "p-4" : "p-2"}`}>
          <p className={`${big ? "text-[13px]" : size === "md" ? "text-[9px]" : "text-[8px]"} font-extrabold leading-tight text-[#0f1f3d]`}>
            Better Care.
            <br />
            Healthier Tomorrow.
          </p>
          <span className={`${big ? "mt-2 px-2 py-1 text-[6px]" : "mt-1 px-1 py-0.5 text-[4px]"} inline-block rounded bg-blue-600 font-semibold text-white`}>
            Book Appointment
          </span>
        </div>
      </div>
      <div className={`grid grid-cols-3 gap-1 bg-slate-50 ${big ? "p-2" : "p-1"}`}>
        {[Stethoscope, UserRound, CalendarCheck].map((Icon, i) => (
          <div key={i} className={`flex items-center justify-center rounded bg-white shadow-sm ${big ? "h-6" : "h-3.5"}`}>
            <Icon className={`${big ? "h-3 w-3" : "h-2 w-2"} text-blue-600`} />
          </div>
        ))}
      </div>
    </div>
  );
}

function DeviceMockup() {
  return (
    <div className="relative mx-auto aspect-[4/3] w-full max-w-[460px]">
      {/* desktop */}
      <div className="absolute left-[12%] top-0 w-[80%]">
        <div className="rounded-lg border-[6px] border-slate-800 bg-slate-800 shadow-2xl">
          <div className="aspect-[16/10] overflow-hidden rounded-sm">
            <MiniSite image={screens.desktop} size="lg" />
          </div>
        </div>
        <div className="mx-auto h-6 w-[18%] bg-gradient-to-b from-slate-400 to-slate-300" />
        <div className="mx-auto h-1.5 w-[36%] rounded-full bg-slate-300" />
      </div>
      {/* tablet */}
      <div className="absolute bottom-[4%] left-0 w-[27%] rounded-xl border-[5px] border-slate-800 bg-slate-800 shadow-2xl">
        <div className="aspect-[3/4] overflow-hidden rounded-md">
          <MiniSite image={screens.tablet} size="md" />
        </div>
      </div>
      {/* mobile */}
      <div className="absolute bottom-0 right-[2%] w-[18%] rounded-[14px] border-[4px] border-slate-800 bg-slate-800 shadow-2xl">
        <div className="aspect-[9/19] overflow-hidden rounded-[10px]">
          <MiniSite image={screens.mobile} size="sm" />
        </div>
      </div>
    </div>
  );
}

export default function HealthcareWebsitePage() {
  const [openService, setOpenService] = useState<number | null>(null);
  const scrollToForm = () =>
    document.getElementById("consultation-form")?.scrollIntoView({ behavior: "smooth", block: "center" });

  const wrap = "mx-auto w-full max-w-[1320px] px-4 lg:px-8";

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-800">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: healthcareFaqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ================= 1. HERO ================= */}
      <section
        id="healthcare-hero"
        className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#f5f9ff] to-[#e2ecff] pb-24 pt-32 lg:pb-28"
      >
        {/* doctor at laptop: sits between the text and the form on desktop */}
        <img
          src="/healthcare/hero-doctor-laptop.jpg"
          alt="Smiling doctor working on a laptop in a modern clinic"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[65%_center] opacity-30 lg:inset-auto lg:bottom-14 lg:left-[37%] lg:top-28 lg:w-[44%] lg:object-right lg:opacity-100 lg:[-webkit-mask-composite:source-in] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,black_22%,black_80%,transparent),linear-gradient(to_bottom,black_82%,transparent)]"
        />
        {/* soft light overlay behind the text */}
        <div className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(90deg,#eef4ff_0%,#eef4ff_30%,rgba(238,244,255,0.7)_40%,rgba(238,244,255,0)_50%)] lg:block" />
        {/* darker band at the very top so the site's white header text stays readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0b2a6b]/55 to-transparent" />
        {/* bottom wave */}
        <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
          <path fill="currentColor" d="M0,60 C320,110 640,10 960,40 C1180,60 1320,80 1440,50 L1440,90 L0,90 Z" />
        </svg>

        <div className={`${wrap} relative grid items-start gap-10 lg:grid-cols-12`}>
          <div className="relative pt-4 lg:col-span-6 xl:col-span-5">
            <span className="inline-block rounded-full border border-blue-300 bg-white/80 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0f1f3d]">
              Digital Solutions for Healthcare Professionals
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] text-[#0f1f3d] md:text-[44px] xl:text-[50px]">
              Healthcare Website Development That Builds <span className="text-blue-600">Patient Trust</span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-700">
              Give your hospital, clinic or medical practice a professional online presence with a website designed
              around patient needs. We create responsive, easy-to-navigate healthcare websites with essential features
              that help patients explore your services, find important information and request appointments.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                onClick={scrollToForm}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
              >
                Get Your Free Consultation <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#healthcare-services"
                className="rounded-lg border border-blue-600 bg-white/70 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-white"
              >
                Explore Our Solutions
              </a>
            </div>
            <div className="mt-9 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:w-[128%]">
              {trustPoints.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <Icon className="h-7 w-7 shrink-0 text-blue-600" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:col-span-6 xl:col-span-5 xl:col-start-8">
            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* ================= 2. CHALLENGES ================= */}
      <section id="healthcare-challenges" className="py-14">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-3">
            <Bar />
            <h2 className="text-2xl font-bold leading-snug text-[#0f1f3d]">
              Does Your Healthcare Business Have a Strong Online Presence?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-700">
              Patients often visit a healthcare website before deciding where to seek care. An outdated design, difficult
              navigation or missing information can make it harder for them to understand your services and contact your
              practice.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              We help healthcare businesses create professional digital experiences that make important information easier
              to find and enquiries easier to submit.
            </p>
            <button
              onClick={scrollToForm}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Let&apos;s Discuss Your Needs <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="lg:col-span-6">
            <h3 className="sr-only">Common Website Challenges</h3>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {challenges.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="rounded-lg border border-slate-200 bg-white p-4 shadow-[0_4px_14px_-6px_rgba(15,31,61,0.15)] transition hover:-translate-y-0.5 hover:border-blue-200"
                >
                  <Icon className="h-6 w-6 text-blue-600" />
                  <h4 className="mt-2 text-[13px] font-bold leading-snug text-[#0f1f3d]">{title}</h4>
                  <p className="mt-1 text-[11.5px] leading-snug text-slate-600">{text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            <img
              src="/healthcare/hospital-reception.jpg"
              alt="Modern hospital reception with patients"
              className="h-64 w-full rounded-lg object-cover lg:h-[300px]"
            />
          </div>
        </div>
      </section>

      {/* ================= 3. SERVICES ================= */}
      <section id="healthcare-services" className="bg-gradient-to-b from-[#f3f7ff] to-white py-14">
        <div className={wrap}>
          <div className="text-center">
            <h2 className="flex items-center justify-center gap-4 text-2xl font-bold text-[#0f1f3d] md:text-[28px]">
              <span className="hidden h-0.5 w-10 shrink-0 bg-blue-600 md:block" />
              Complete Website Solutions for Healthcare Businesses
              <span className="hidden h-0.5 w-10 shrink-0 bg-blue-600 md:block" />
            </h2>
            <p className="mx-auto mt-2 max-w-3xl text-sm text-slate-700">
              Every healthcare business has different digital requirements. We develop tailored websites that present your
              services clearly, support patient enquiries and provide a convenient browsing experience.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {services.map((s, i) => {
              const open = openService === i;
              return (
                <div
                  key={s.title}
                  onMouseLeave={() => setOpenService(null)}
                  className="group relative overflow-hidden rounded-lg bg-white shadow-[0_4px_18px_-6px_rgba(15,31,61,0.18)] ring-1 ring-slate-100"
                >
                  <img src={s.image} alt={s.title} className="h-36 w-full object-cover object-top" />
                  <div className="flex min-h-[104px] flex-col items-center justify-between px-3 py-3 text-center">
                    <h3 className="text-sm font-bold leading-snug text-[#0f1f3d]">{s.title}</h3>
                    <button
                      onClick={() => setOpenService(open ? null : i)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline"
                    >
                      Know More <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>

                  {/* details overlay (hover on desktop, tap "Know More" on mobile) */}
                  <div
                    className={`absolute inset-0 flex flex-col overflow-y-auto bg-blue-700/95 p-4 text-white transition duration-300 ${
                      open ? "opacity-100" : "pointer-events-none opacity-0 lg:group-hover:pointer-events-auto lg:group-hover:opacity-100"
                    }`}
                  >
                    <h3 className="text-sm font-bold">{s.title}</h3>
                    <p className="mt-1 text-[11px] leading-snug text-blue-100">{s.text}</p>
                    <ul className="mt-2 space-y-1">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-start gap-1.5 text-[11px]">
                          <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-sky-200" /> {f}
                        </li>
                      ))}
                    </ul>
                    <button onClick={scrollToForm} className="mt-auto pt-2 text-left text-xs font-semibold underline">
                      Enquire Now →
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= 4 + 5. FEATURES & DEVICES ================= */}
      <section id="healthcare-features" className="relative py-14">
        <div className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-[#eef4ff] to-transparent" />
        <div className={`${wrap} relative grid items-center gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Bar />
            <h2 className="text-2xl font-bold leading-snug text-[#0f1f3d] md:text-[28px]">
              Essential Features for a Modern Medical Website
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              A successful medical website should make it easy for visitors to access relevant information and connect with
              the right healthcare professionals. We focus on functionality, usability and technical reliability.
            </p>
            <h3 className="sr-only">Patient-Focused Website Features</h3>
            <ul className="mt-5 grid gap-x-4 gap-y-3 sm:grid-cols-2">
              {patientFeatures.map((f) => (
                <li key={f.title} title={f.text} className="flex items-start gap-2 text-[13px] text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 fill-blue-600 text-white" />
                  {f.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <DeviceMockup />
          </div>

          <div id="healthcare-ux" className="lg:col-span-4">
            <h2 className="text-2xl font-bold leading-snug text-[#0f1f3d] md:text-[28px]">
              A Seamless Experience Across Every Device
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-700">
              Patients may visit your website from smartphones, tablets, laptops or desktop computers. We design flexible
              layouts that keep important information accessible across different screen sizes.
            </p>
            <ul className="mt-5 space-y-3">
              {uxPoints.map((p) => (
                <li key={p.title} className="flex items-start gap-2 text-[13px] text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 fill-blue-600 text-white" />
                  <span>
                    <h3 className="inline font-semibold text-[#0f1f3d]">{p.title}</h3>
                    <span className="block text-xs text-slate-500">{p.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Advanced technical capabilities (from content doc) */}
        <div className={`${wrap} relative mt-10`}>
          <h3 className="text-base font-bold text-blue-700">Advanced Technical Capabilities</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {technicalFeatures.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-4">
                <Icon className="h-6 w-6 shrink-0 text-blue-600" />
                <div>
                  <h4 className="text-[13px] font-bold text-[#0f1f3d]">{title}</h4>
                  <p className="mt-1 text-xs leading-snug text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 6. SEO ================= */}
      <section id="healthcare-seo" className="bg-[#f3f7ff] py-14">
        <div className={wrap}>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-[#0f1f3d] md:text-[28px]">Built With Search Visibility and Performance in Mind</h2>
            <p className="mx-auto mt-2 max-w-3xl text-sm text-slate-700">
              Your website should be technically structured to help search engines understand its pages and help visitors
              access information efficiently. We follow established website development and SEO practices during
              implementation.
            </p>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              { title: "Search Engine-Friendly Structure", items: seoStructure },
              { title: "Technical SEO Implementation", items: technicalSeo },
            ].map((col) => (
              <div key={col.title} className="rounded-lg border border-slate-200 bg-white p-5">
                <h3 className="text-sm font-bold text-[#0f1f3d]">{col.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {col.items.map((x) => (
                    <Check key={x}>{x}</Check>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex flex-col rounded-lg border border-slate-200 bg-white p-5">
              <MapPin className="h-6 w-6 text-blue-600" />
              <h3 className="mt-2 text-sm font-bold text-[#0f1f3d]">Local Search Readiness</h3>
              <p className="mt-2 text-sm text-slate-600">
                Organize business contact information, service locations and relevant clinic content to support local
                search visibility.
              </p>
              <p className="mt-auto pt-4 text-[11px] italic text-slate-500">
                Note: Search rankings depend on multiple factors and cannot be guaranteed through website development alone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= 7 + 8. PROCESS & TECHNOLOGIES ================= */}
      <section className="py-14">
        <div className={`${wrap} grid gap-12 lg:grid-cols-2`}>
          <div id="healthcare-process">
            <h2 className="text-2xl font-bold text-blue-700 md:text-[26px]">Our Process for Building Your Website</h2>
            <p className="mt-1 text-sm text-slate-700">
              We follow a structured development process to understand your requirements, create the design, build the
              website and prepare it for launch.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-y-6 sm:grid-cols-6">
              {processSteps.map(({ icon: Icon, step, title, text }, i) => (
                <div key={step} title={text} className="relative flex flex-col items-center text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-[0_6px_18px_-6px_rgba(37,99,235,0.45)] ring-1 ring-blue-100">
                    <Icon className="h-6 w-6 text-blue-600" />
                  </div>
                  {i < processSteps.length - 1 && (
                    <ArrowRight className="absolute -right-2 top-5 hidden h-4 w-4 text-blue-500 sm:block" />
                  )}
                  <p className="mt-2 text-xs font-bold text-[#0f1f3d]">{step}</p>
                  <h3 className="text-[11px] leading-tight text-slate-700">{title}</h3>
                </div>
              ))}
            </div>
          </div>

          <div id="healthcare-technologies">
            <h2 className="text-2xl font-bold text-[#0f1f3d] md:text-[26px]">Technologies We Use to Build Modern Websites</h2>
            <p className="mt-1 text-sm text-slate-700">
              We select technologies according to your business requirements, functionality, scalability and maintenance
              needs.
            </p>
            <div className="mt-7 grid grid-cols-3 gap-3 sm:grid-cols-5">
              {techLogos.map((t) => (
                <div
                  key={t.name}
                  title={t.name}
                  className="flex h-20 items-center justify-center rounded-lg bg-white shadow-[0_4px_16px_-6px_rgba(15,31,61,0.18)] ring-1 ring-slate-100"
                >
                  <img src={t.src} alt={t.name} className="h-11 w-11 object-contain" />
                </div>
              ))}
            </div>
            <div className="mt-5 grid gap-x-6 gap-y-2 sm:grid-cols-2">
              {techGroups.map((g) => (
                <p key={g.title} className="text-xs text-slate-600">
                  <span className="font-semibold text-[#0f1f3d]">{g.title}:</span> {g.items.join(", ")}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= 9 + 12. WHY US & FAQ ================= */}
      <section className="pb-14">
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-2`}>
          <div id="healthcare-why-us" className="grid items-center gap-6 overflow-hidden rounded-xl bg-gradient-to-r from-white via-white to-[#e8f1ff] sm:grid-cols-[1.1fr_1fr_0.8fr]">
            <div>
              <h2 className="text-xl font-bold leading-snug text-[#0f1f3d] md:text-2xl">
                Your Digital Development Partner for Healthcare
              </h2>
              <p className="mt-3 text-sm text-slate-700">
                We combine website development, user-focused design and technical SEO practices to create digital
                solutions aligned with your business requirements.
              </p>
              <Link
                href="/about"
                className="mt-5 inline-flex items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                Why Choose SVM IT Solution <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="space-y-3">
              {whyUs.map((w) => (
                <li key={w.title} title={w.text} className="flex items-center gap-2 text-[13px] text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 fill-blue-600 text-white" />
                  <h3>{w.title}</h3>
                </li>
              ))}
            </ul>
            <img
              src="/healthcare/why-us-doctor.jpg"
              alt="Healthcare professional"
              className="mx-auto h-64 w-full max-w-[220px] self-end rounded-t-xl object-cover object-top"
            />
          </div>

          <div id="healthcare-faq">
            <h2 className="text-xl font-bold text-blue-700 md:text-2xl">Frequently Asked Questions</h2>
            <p className="mb-4 mt-1 text-sm text-slate-700">Quick answers to common questions about healthcare websites.</p>
            <FAQ />
          </div>
        </div>
      </section>

      {/* ================= 10. TRUST & COMPLIANCE ================= */}
      <section id="healthcare-trust" className="bg-[#f3f7ff] py-12">
        <div className={wrap}>
          <h2 className="text-center text-2xl font-bold text-[#0f1f3d] md:text-[26px]">
            Website Security, Privacy and Responsible Healthcare Content
          </h2>
          <p className="mx-auto mt-2 max-w-3xl text-center text-sm text-slate-700">
            Healthcare websites may display sensitive business and patient-related information. We consider privacy,
            security and responsible content presentation when planning the website architecture.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {trustItems.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-3 rounded-lg border border-slate-200 bg-white p-5">
                <Icon className="h-6 w-6 shrink-0 text-blue-600" />
                <div>
                  <h3 className="text-sm font-bold text-[#0f1f3d]">{title}</h3>
                  <p className="mt-1 text-xs leading-snug text-slate-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 13. FINAL CTA ================= */}
      <section id="healthcare-final-cta" className="py-12">
        <div className={wrap}>
          <div className="relative flex flex-col gap-6 overflow-hidden rounded-xl bg-gradient-to-r from-[#0b3fbf] via-[#1150d8] to-[#1d4ed8] px-6 py-8 text-white shadow-xl md:px-10 lg:flex-row lg:items-center lg:justify-between">
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10" />
            <div className="relative flex items-center gap-6">
              <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/10 md:flex">
                <Handshake className="h-12 w-12 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold md:text-2xl">
                  Ready to Build a Professional Online Presence for Your Healthcare Business?
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-blue-100">
                  Whether you are starting a new medical practice or upgrading an existing hospital or clinic website, SVM IT
                  Solution can help you plan and develop a digital experience that fits your requirements. Share your
                  project details with our team and take the first step towards your new website.
                </p>
              </div>
            </div>
            <div className="relative flex shrink-0 flex-wrap gap-3">
              <button
                onClick={scrollToForm}
                className="flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#0f1f3d] transition hover:bg-blue-50"
              >
                Discuss Your Website Project <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="tel:+916388744723"
                className="flex items-center gap-2 rounded-lg border border-white px-5 py-3 text-sm font-semibold transition hover:bg-white/10"
              >
                <Phone className="h-4 w-4" /> Call Our Team
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
