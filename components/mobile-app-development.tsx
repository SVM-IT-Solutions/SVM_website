"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Rocket,
  ShieldCheck,
  Headphones,
  CheckCircle2,
  Component,
  MessageCircleHeart,
  Bot,
  Cloud,
  ShoppingCart,
  Building2,
  Settings,
  Users,
  Gauge,
  TrendingUp,
  Search,
  MonitorSmartphone,
  Code2,
  BadgeCheck,
  Quote,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingBag,
  Plane,
  Wallet,
  Star,
} from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import LeadForm from "@/components/LeadForm";

/* ------------------------------------------------------------------ */
/* Content                                                              */
/* ------------------------------------------------------------------ */

const heroPoints = [
  { icon: Rocket, label: "Fast & Reliable Development" },
  { icon: ShieldCheck, label: "Secure & Scalable Solutions" },
  { icon: Headphones, label: "Ongoing Support" },
];

const appTypes = ["Android", "iOS", "Both (Android & iOS)", "Cross-Platform (Flutter / React Native)", "Not Sure Yet"];
const projectTypes = [
  "Business App",
  "E-commerce App",
  "Booking / On-demand App",
  "Education App",
  "Healthcare App",
  "Other",
];

const serviceChecks = [
  "Android App Development",
  "E-commerce Apps",
  "iOS App Development",
  "Business & Enterprise Apps",
  "Cross-Platform Apps",
  "App Maintenance & Support",
];

type ServiceCard = { title: string; text: string; logo?: string; icon?: typeof Component; iconClass?: string };
const services: ServiceCard[] = [
  { title: "Android App Development", text: "Build high-performing Android apps.", logo: "/techStack/android.svg" },
  { title: "iOS App Development", text: "Create stunning iOS applications.", logo: "/techStack/apple.svg" },
  { title: "Cross-Platform App Development", text: "One app. Multiple platforms.", icon: Component, iconClass: "fill-blue-600 text-blue-600" },
  { title: "E-commerce Apps Development", text: "Grow your business with mobile apps.", icon: ShoppingCart, iconClass: "fill-blue-600 text-blue-600" },
  { title: "Business Apps Development", text: "Boost productivity and efficiency.", icon: Building2, iconClass: "text-blue-600 [stroke-width:2.5]" },
  { title: "App Maintenance & Support", text: "Keep your app updated and secure.", icon: Settings, iconClass: "text-blue-600 [stroke-width:2.5]" },
]

const features = [
  { icon: Users, iconClass: "fill-blue-600 text-blue-600", title: "User-Centric Design", text: "Intuitive & engaging apps" },
  { icon: Gauge, iconClass: "text-blue-600 [stroke-width:2.75]", title: "High Performance", text: "Fast & smooth experience" },
  { icon: ShieldCheck, iconClass: "fill-blue-600 text-white", title: "Secure & Reliable", text: "Your data stays safe" },
  { icon: TrendingUp, iconClass: "text-blue-600 [stroke-width:2.75]", title: "Scalable Solutions", text: "Grow without limits" },
  { icon: MonitorSmartphone, iconClass: "text-blue-600 [stroke-width:2.5]", title: "Cross-Platform Support", text: "Reach more users" },
  { icon: BadgeCheck, iconClass: "fill-blue-600 text-white", title: "Timely Delivery", text: "On-time project delivery" },
]

const processSteps = [
  { icon: Search, step: "01", title: "Discovery & Planning", text: "Understand your requirements" },
  { icon: MonitorSmartphone, step: "02", title: "UI/UX Design", text: "Create engaging designs" },
  { icon: Code2, step: "03", title: "Development", text: "Build your app" },
  { icon: BadgeCheck, step: "04", title: "Testing & QA", text: "Ensure quality and performance" },
  { icon: Rocket, step: "05", title: "Launch", text: "Go live with confidence" },
  { icon: Headphones, step: "06", title: "Support", text: "Get ongoing assistance" },
];

const technologies = [
  { name: "Flutter", src: "/techStack/flutter.svg" },
  { name: "React Native", src: "/techStack/react.svg" },
  { name: "Swift", src: "/techStack/swift.svg" },
  { name: "Kotlin", src: "/techStack/kotlin.svg" },
  { name: "Firebase", src: "/techStack/firebase-color.svg" },
  { name: "Node.js", src: "/techStack/nodeJs.svg" },
];

// Same client reviews already used on the site (components/testimonials.tsx).
const testimonials = [
  {
    name: "Emily Rodriguez",
    position: "Marketing Director, RetailPlus",
    content:
      "Outstanding mobile app development! The team created an intuitive app that our customers love. The project was delivered on time and within budget.",
  },
  {
    name: "Sarah Johnson",
    position: "CEO, TechStart Inc.",
    content:
      "SVM IT SOLUTIONS transformed our online presence completely. Their team delivered a stunning website that increased our conversions by 150%. Highly recommended!",
  },
  {
    name: "David Thompson",
    position: "CTO, FinanceFlow",
    content:
      "Exceptional backend development services. They built a scalable API that handles millions of requests daily. Their technical expertise is unmatched.",
  },
  {
    name: "Lisa Wang",
    position: "Owner, LocalBiz",
    content:
      "The UI/UX design work was phenomenal. They created a user experience that our customers find intuitive and engaging. Sales have increased significantly.",
  },
];

const faqs = [
  {
    q: "How much does it cost to develop a mobile app?",
    a: "The cost depends on the platforms (Android, iOS or both), the number of screens, features, integrations and design complexity. Share your idea with us and we will send a clear, project-specific estimate.",
  },
  {
    q: "How long does it take to build an app?",
    a: "A simple app usually takes 4–8 weeks, while feature-rich business or e-commerce apps can take 2–4 months. We share a timeline after understanding your requirements.",
  },
  {
    q: "Do you provide app maintenance?",
    a: "Yes. We offer maintenance and support plans covering bug fixes, OS updates, performance monitoring, security patches and new feature releases.",
  },
  {
    q: "Can you develop apps for both Android and iOS?",
    a: "Yes. We build native Android (Kotlin) and iOS (Swift) apps, as well as cross-platform apps with Flutter or React Native that run on both from one codebase.",
  },
  {
    q: "Will you help publish the app on Play Store and App Store?",
    a: "Yes. We prepare the store listing, screenshots and builds, and handle the submission process for Google Play Store and Apple App Store.",
  },
  {
    q: "Will I own the source code of my app?",
    a: "Yes. Once the project is complete and paid for, the source code and app assets belong to you.",
  },
];

/* ------------------------------------------------------------------ */
/* Pieces                                                               */
/* ------------------------------------------------------------------ */

const Badge = ({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) => (
  <span
    className={`inline-block rounded-full border px-3 py-1 text-[11px] font-bold ${
      dark ? "border-sky-300/50 bg-white/10 text-sky-200" : "border-blue-300 bg-white text-blue-700"
    }`}
  >
    {children}
  </span>
);

function PhoneMockup() {
  const tiles = [
    { icon: Heart, label: "Health", bg: "bg-blue-100 text-blue-600" },
    { icon: ShoppingBag, label: "Shopping", bg: "bg-orange-100 text-orange-500" },
    { icon: Plane, label: "Travel", bg: "bg-sky-100 text-sky-600" },
    { icon: Wallet, label: "Finance", bg: "bg-emerald-100 text-emerald-600" },
  ];
  return (
    <div className="relative mx-auto h-[440px] w-[300px]">
      {/* glow */}
      <div className="absolute inset-6 rounded-full bg-blue-400/30 blur-3xl" />

      {/* phone */}
      <div className="absolute left-1/2 top-4 w-[220px] -translate-x-1/2 rotate-[10deg] rounded-[38px] border-[10px] border-slate-900 bg-slate-900 shadow-[0_30px_60px_-15px_rgba(15,31,61,0.55)]">
        <div className="relative h-[420px] overflow-hidden rounded-[28px] bg-gradient-to-b from-[#eaf2ff] to-white">
          <div className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-slate-900" />
          <div className="px-4 pt-10">
            <p className="text-[10px] font-semibold text-blue-600">Hello 👋</p>
            <p className="mt-2 text-xl font-extrabold leading-tight text-[#0f1f3d]">
              Better Life
              <br />
              With Our App
            </p>
            <p className="mt-1 text-[9px] text-slate-500">Everything you need, in one place.</p>
            <span className="mt-3 inline-block rounded-full bg-blue-600 px-4 py-1.5 text-[9px] font-semibold text-white">
              Get Started
            </span>
            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {tiles.map(({ icon: Icon, label, bg }) => (
                <div key={label} className="rounded-xl bg-white p-2.5 shadow-sm">
                  <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${bg}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-1.5 text-[9px] font-semibold text-slate-700">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* floating badges */}
      <div className="absolute left-0 top-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-xl">
        <img src="/techStack/apple.svg" alt="iOS" className="h-8 w-8" />
      </div>
      <div className="absolute -left-4 top-32 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-green-400 to-green-600 shadow-xl">
        <img src="/techStack/android.svg" alt="Android" className="h-8 w-8 brightness-0 invert" />
      </div>
      <div className="absolute -right-2 bottom-24 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-xl">
        <Code2 className="h-8 w-8 text-white" />
      </div>
    </div>
  );
}

function SmallPhone() {
  const apps = ["bg-blue-500", "bg-orange-400", "bg-emerald-500", "bg-violet-500", "bg-sky-400", "bg-rose-400", "bg-amber-400", "bg-teal-500"];
  return (
    <div className="relative h-44 w-28 shrink-0">
      <div className="absolute right-3 top-0 h-44 w-24 rotate-[12deg] rounded-[20px] border-[5px] border-slate-900 bg-gradient-to-b from-blue-50 to-white p-2 shadow-2xl">
        <div className="mx-auto mb-2 h-1.5 w-8 rounded-full bg-slate-900" />
        <div className="grid grid-cols-2 gap-1.5">
          {apps.map((c) => (
            <div key={c} className={`h-6 rounded-md ${c} shadow-sm`} />
          ))}
        </div>
      </div>
      <div className="absolute left-0 top-6 flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 shadow-lg">
        <Rocket className="h-3.5 w-3.5 text-white" />
      </div>
      <Settings className="absolute -bottom-1 right-0 h-12 w-12 fill-blue-600 text-blue-700" />
    </div>
  );
}

function Testimonials() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);
  const t = testimonials[i];
  const initials = t.name
    .split(" ")
    .map((n) => n[0])
    .join("");
  return (
    <div>
      <div className="flex items-center gap-3">
        <div className="flex-1 rounded-xl bg-white p-6 text-slate-700 shadow-xl">
          <Quote className="h-6 w-6 fill-blue-600 text-blue-600" />
          <p className="mt-2 min-h-[72px] text-sm leading-relaxed">{t.content}</p>
          <div className="mt-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
              {initials}
            </div>
            <div>
              <p className="text-sm font-bold text-[#0f1f3d]">{t.name}</p>
              <p className="text-xs text-slate-500">{t.position}</p>
            </div>
            <div className="ml-auto flex gap-0.5">
              {[0, 1, 2, 3, 4].map((s) => (
                <Star key={s} className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <button
            aria-label="Previous review"
            onClick={() => setI((v) => (v - 1 + testimonials.length) % testimonials.length)}
            className="rounded-full p-1.5 text-sky-200 transition hover:bg-white/10"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            aria-label="Next review"
            onClick={() => setI((v) => (v + 1) % testimonials.length)}
            className="rounded-full p-1.5 text-sky-200 transition hover:bg-white/10"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-2">
        {testimonials.map((_, d) => (
          <button
            key={d}
            aria-label={`Show review ${d + 1}`}
            onClick={() => setI(d)}
            className={`h-2 rounded-full transition-all ${d === i ? "w-5 bg-sky-300" : "w-2 bg-white/40"}`}
          />
        ))}
      </div>
    </div>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {faqs.map((f, i) => (
        <div key={f.q} className="rounded-md border border-white/20 bg-white/5">
          <button
            onClick={() => setOpen(open === i ? null : i)}
            aria-expanded={open === i}
            className="flex w-full items-center justify-between gap-4 px-4 py-2.5 text-left text-[13px] font-medium text-white"
          >
            <h3>{f.q}</h3>
            <span className="text-lg leading-none text-sky-200">{open === i ? "−" : "+"}</span>
          </button>
          {open === i && <p className="px-4 pb-3 text-[13px] leading-relaxed text-blue-100">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

export default function MobileAppDevelopmentPage() {
  const wrap = "mx-auto w-full max-w-[1320px] px-4 lg:px-8";
  const scrollToForm = () =>
    document.getElementById("app-consultation-form")?.scrollIntoView({ behavior: "smooth", block: "center" });

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-800">
      <Navbar />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />

      {/* ================= HERO ================= */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#f5f9ff] to-[#dde9ff] pb-12 pt-28">
        <div className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-blue-500/20 blur-3xl" />
        {/* flowing blue waves behind the phone and form, like the design */}
        <svg
          className="pointer-events-none absolute right-0 top-0 hidden h-full w-[62%] lg:block"
          viewBox="0 0 900 700"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="appWaveA" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#60a5fa" stopOpacity="0.55" />
              <stop offset="1" stopColor="#1d4ed8" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="appWaveB" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#bfdbfe" stopOpacity="0.2" />
              <stop offset="1" stopColor="#3b82f6" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path d="M520 0 C 430 140 560 260 470 400 C 400 510 520 620 600 700 L 900 700 L 900 0 Z" fill="url(#appWaveB)" />
          <path d="M650 0 C 560 120 700 250 620 380 C 560 480 660 600 740 700 L 900 700 L 900 0 Z" fill="url(#appWaveA)" />
          <path d="M300 0 C 360 120 260 220 340 330" stroke="#93c5fd" strokeOpacity="0.5" strokeWidth="2" fill="none" />
        </svg>
        {/* dot grid */}
        <div className="pointer-events-none absolute bottom-8 left-[50%] hidden h-16 w-28 bg-[radial-gradient(#3b82f6_1.5px,transparent_1.5px)] [background-size:12px_12px] opacity-60 lg:block" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />
        {/* darker band at the very top so the site's white header text stays readable */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0b2a6b]/55 to-transparent" />

        <div className={`${wrap} relative grid items-center gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-5">
            <Badge>Innovative &amp; Scalable Solutions</Badge>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.08] text-[#0f1f3d] md:text-5xl xl:text-[56px]">
              Mobile App Development
            </h1>
            <p className="mt-3 text-2xl font-bold text-blue-600 md:text-[30px]">Turn Ideas into Powerful Apps</p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-slate-700">
              We build modern, high-performance and user-friendly mobile applications for Android &amp; iOS. Whether you
              need a business app, e-commerce app or custom solution, we&apos;ve got you covered.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <button
                onClick={scrollToForm}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
              >
                Get Your Free Consultation <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href="#app-services"
                className="rounded-lg border border-blue-600 bg-white/70 px-6 py-3 text-sm font-semibold text-blue-700 transition hover:bg-white"
              >
                Explore Our Services
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
              {heroPoints.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                  <Icon className="h-7 w-7 shrink-0 text-blue-600" />
                  <span className="max-w-[110px]">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hidden lg:col-span-3 lg:block">
            <PhoneMockup />
          </div>

          <div className="lg:col-span-4">
            <LeadForm
              id="app-consultation-form"
              title="Let's Build Your Mobile App"
              subtitle="Tell us about your project. Our team will get back to you shortly."
              submitLabel="Request My Free Proposal"
              servicePrefix="Mobile App"
              selects={[
                { name: "appType", label: "App Type", placeholder: "App Type *", options: appTypes },
                { name: "projectType", label: "Project Type", placeholder: "Project Type *", options: projectTypes },
              ]}
              messagePlaceholder="Project Details * — Tell us about your app idea..."
            />
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section id="app-services" className="relative overflow-hidden bg-gradient-to-r from-[#f5f8ff] via-[#f8fbff] to-[#eef4ff] py-8">
        {/* blue blob + photo running to the right edge (desktop) */}
        <div className="pointer-events-none absolute bottom-6 right-0 top-6 hidden w-[27%] rounded-l-[90px] bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 lg:block" />
        <img
          src="/appdev/woman-phone-smile.jpg"
          alt="Smiling woman using a mobile app on her phone"
          className="pointer-events-none absolute bottom-6 right-0 top-6 hidden w-[23%] rounded-l-[80px] object-cover object-[50%_18%] mix-blend-multiply lg:block"
        />

        <div className={`${wrap} relative grid items-center gap-10 lg:grid-cols-12`}>
          <div className="lg:col-span-4">
            <Badge>Our Services</Badge>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#0f1f3d] xl:text-[28px]">
              Comprehensive Mobile App Development Services
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
              From concept to launch, we offer end-to-end mobile app development solutions tailored to your business
              needs.
            </p>
            <ul className="mt-5 grid gap-x-3 gap-y-3 sm:grid-cols-2">
              {serviceChecks.map((c) => (
                <li key={c} className="flex items-center gap-1.5 whitespace-nowrap text-[12.5px] text-slate-700">
                  <CheckCircle2 className="h-5 w-5 shrink-0 fill-blue-600 text-white" /> {c}
                </li>
              ))}
            </ul>
            <button
              onClick={scrollToForm}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Get Started Today <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:col-span-5">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="rounded-xl bg-white p-4 shadow-[0_10px_30px_-12px_rgba(30,64,175,0.28)] transition hover:-translate-y-1"
                >
                  <div className="flex justify-center">
                    {s.logo ? (
                      <img src={s.logo} alt="" className="h-9 w-9" />
                    ) : (
                      Icon && <Icon className={`h-9 w-9 ${s.iconClass}`} />
                    )}
                  </div>
                  <h3 className="mt-2 text-[14px] font-bold leading-snug text-[#0f1f3d]">{s.title}</h3>
                  <p className="mt-2 text-[12px] leading-snug text-slate-600">{s.text}</p>
                </div>
              );
            })}
          </div>

          {/* floating app icons next to the photo */}
          <div className="relative hidden h-[300px] lg:col-span-3 lg:block">
            <div className="absolute left-[8%] top-[8%] flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-xl">
              <MessageCircleHeart className="h-7 w-7 fill-blue-600 text-white" />
            </div>
            <div className="absolute left-0 top-[38%] flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xl">
              <Bot className="h-6 w-6 text-blue-600" />
            </div>
            <div className="absolute left-[20%] top-[34%] flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-lg">
              <Cloud className="h-4 w-4 fill-blue-300 text-blue-400" />
            </div>
            <div className="absolute left-[6%] top-[64%] flex h-12 w-12 items-center justify-center rounded-2xl bg-white shadow-xl">
              <ShoppingBag className="h-6 w-6 text-teal-500" />
            </div>
          </div>

          {/* mobile / tablet photo */}
          <img
            src="/appdev/woman-phone-smile.jpg"
            alt=""
            aria-hidden="true"
            className="mx-auto h-72 w-full max-w-sm rounded-[40px] object-cover object-[50%_20%] lg:hidden"
          />
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#f3f7ff] via-[#f7faff] to-[#eef4ff] border-t border-blue-100 py-7">
        <div className={`${wrap} relative grid items-center gap-8 lg:grid-cols-12`}>
          {/* laptop photo bleeds to the left edge on desktop */}
          <div className="lg:col-span-4">
            <img
              src="/appdev/laptop-code-bright.jpg"
              alt="Laptop showing mobile app source code"
              className="h-56 w-full rounded-2xl object-cover shadow-lg lg:-ml-[calc((100vw-min(100vw,1320px))/2+2rem)] lg:h-64 lg:w-[calc(100%+(100vw-min(100vw,1320px))/2+5rem)] lg:rounded-none lg:shadow-none lg:[mask-image:linear-gradient(to_right,black_70%,transparent)]"
            />
          </div>
          <div className="lg:col-span-3">
            <Badge>Why Choose Us</Badge>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#0f1f3d] xl:text-[26px]">
              Powerful Features for Your Mobile App
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-700">
              We focus on delivering high-quality apps with the latest technology and a great user experience.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Learn More <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:col-span-5">
            {features.map(({ icon: Icon, iconClass, title, text }) => (
              <div
                key={title}
                className="rounded-xl bg-white px-3 py-4 text-center shadow-[0_10px_30px_-12px_rgba(30,64,175,0.28)] transition hover:-translate-y-0.5"
              >
                <Icon className={`mx-auto h-7 w-7 ${iconClass}`} />
                <h3 className="mt-2 text-[12.5px] font-bold text-[#0f1f3d]">{title}</h3>
                <p className="mt-0.5 text-[11px] text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <section className="bg-gradient-to-r from-[#f8fbff] to-[#f1f6ff] border-t border-blue-100 py-7">
        <div className={`${wrap} grid items-center gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-3">
            <Badge>Our Development Process</Badge>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#0f1f3d] xl:text-[26px]">
              A Simple &amp; Transparent Development Process
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-700">
              We follow a structured approach to ensure your app is delivered on time with the highest quality.
            </p>
            <button
              onClick={scrollToForm}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Start Your Project <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 pt-8 sm:grid-cols-3 lg:col-span-9 lg:grid-cols-6">
            {processSteps.map(({ icon: Icon, step, title, text }, i) => (
              <div key={step} className="relative">
                {/* icon circle sits half above the card */}
                <div className="absolute left-1/2 top-0 z-10 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_8px_24px_-8px_rgba(37,99,235,0.45)] ring-1 ring-blue-100">
                  <Icon className="h-7 w-7 text-blue-600 [stroke-width:2.5]" />
                </div>
                <div className="h-full rounded-2xl bg-white px-3 pb-4 pt-11 text-center shadow-[0_10px_30px_-12px_rgba(30,64,175,0.25)]">
                  <p className="text-xs font-bold text-[#0f1f3d]">{step}.</p>
                  <h3 className="text-[13px] font-bold leading-tight text-[#0f1f3d]">{title}</h3>
                  <p className="mt-1 text-[11px] leading-snug text-slate-600">{text}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <ArrowRight className="absolute -right-3.5 top-0 z-10 hidden h-4 w-4 -translate-y-1/2 text-blue-600 lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGIES ================= */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#f3f7ff] via-[#f7faff] to-[#f3f7ff] border-t border-blue-100 py-7">
        {/* light-blue panel behind the "Your App Idea" card, running to the right edge */}
        <div className="pointer-events-none absolute bottom-6 right-0 top-6 hidden w-[25%] rounded-l-3xl bg-gradient-to-br from-blue-100 to-blue-200 lg:block" />
        <div className={`${wrap} relative grid items-center gap-8 lg:grid-cols-12`}>
          <div className="lg:col-span-3">
            <Badge>Technologies We Use</Badge>
            <h2 className="mt-3 text-2xl font-extrabold leading-tight text-[#0f1f3d] xl:text-[26px]">
              Modern Technologies for Future-Ready Apps
            </h2>
            <p className="mt-3 text-[13px] leading-relaxed text-slate-700">
              We use the latest tools and frameworks to build scalable, secure and high-performance applications.
            </p>
            <Link
              href="/services"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Explore Technologies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 lg:col-span-6">
            {technologies.map((t) => (
              <div
                key={t.name}
                className="flex h-32 flex-col items-center justify-center gap-3 rounded-xl bg-white shadow-[0_10px_30px_-12px_rgba(30,64,175,0.28)] transition hover:-translate-y-1"
              >
                <img src={t.src} alt={t.name} className="h-12 w-12 object-contain" />
                <span className="text-[13px] font-semibold text-[#0f1f3d]">{t.name}</span>
              </div>
            ))}
          </div>
          <div className="lg:col-span-3">
            <div className="flex items-center gap-2 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-6 lg:bg-none lg:p-2 lg:pl-6">
              <div className="flex-1">
                <h3 className="text-lg font-extrabold leading-tight text-[#0f1f3d]">Your App Idea, Our Expertise</h3>
                <p className="mt-2 text-[12px] leading-snug text-slate-700">
                  Let&apos;s create something amazing together. Get in touch with our team today!
                </p>
                <Link
                  href="/contact"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
                >
                  Contact Us <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <SmallPhone />
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS + FAQ ================= */}
      <section className="bg-gradient-to-br from-[#0a1f5c] via-[#0d2f86] to-[#0a1f5c] py-10 text-white">
        <div className={`${wrap} grid gap-12 lg:grid-cols-12`}>
          <div className="lg:col-span-3">
            <Badge dark>Client Testimonials</Badge>
            <h2 className="mt-3 text-2xl font-extrabold xl:text-[26px]">What Our Clients Say</h2>
            <p className="mt-3 text-sm text-blue-100">
              Our clients trust us for reliable, innovative and scalable app development services.
            </p>
            <Link
              href="/portfolio"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-blue-600 shadow-lg shadow-blue-600/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
            >
              View More Reviews <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="lg:col-span-4">
            <Testimonials />
          </div>
          <div className="lg:col-span-5">
            <Badge dark>FAQs</Badge>
            <h2 className="mb-4 mt-3 text-2xl font-extrabold xl:text-[26px]">Frequently Asked Questions</h2>
            <FAQ />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
