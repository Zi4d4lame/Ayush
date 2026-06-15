"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "919999999999";
const PHONE_NUMBER = process.env.NEXT_PUBLIC_PHONE_NUMBER ?? "+91 99999 99999";
const COMPANY_ADDRESS =
  process.env.NEXT_PUBLIC_COMPANY_ADDRESS ?? "Ojas Enterprises, Industrial Area, India";
const COMPANY_GSTIN = process.env.NEXT_PUBLIC_GSTIN ?? "Not Available";
const COMPANY_EMAIL = process.env.NEXT_PUBLIC_COMPANY_EMAIL ?? "info@ojasenterprises.in";
const SOCIAL_LINKEDIN = process.env.NEXT_PUBLIC_LINKEDIN_URL ?? "https://www.linkedin.com";
const SOCIAL_INSTAGRAM = process.env.NEXT_PUBLIC_INSTAGRAM_URL ?? "https://www.instagram.com";
const SOCIAL_YOUTUBE = process.env.NEXT_PUBLIC_YOUTUBE_URL ?? "https://www.youtube.com";
const WHATSAPP_MESSAGE =
  "Hello Ojas Enterprises, I would like to receive a quotation regarding your industrial services.";
const CALL_LINK = `tel:${PHONE_NUMBER.replaceAll(" ", "")}`;

const services = [
  {
    title: "Power Plant & Utility Area Dismantling",
    icon: "⚙️",
    details:
      "Specialized dismantling support for power plants and utility areas with disciplined planning, controlled execution, and asset-focused handling.",
  },
  {
    title: "Rental Solutions – DG & Gas Engine",
    icon: "🔋",
    details:
      "Reliable rental availability for DG sets and gas engines tailored for temporary, emergency, and project-based operational demands.",
  },
  {
    title: "Safe & Engineered Execution",
    icon: "🛡️",
    details:
      "Execution guided by technical methods, site safety protocols, and experienced teams to deliver performance with low operational risk.",
  },
] as const;

const products = [
  { name: "Gas Engine", image: "/images/gas-engine.svg" },
  { name: "Chiller", image: "/images/chiller.svg" },
  { name: "VAM Machine", image: "/images/vam-machine.svg" },
  { name: "Transformer", image: "/images/transformer.svg" },
  { name: "DG Set", image: "/images/dg-set.svg" },
  { name: "Turbine", image: "/images/turbine.svg" },
] as const;

const faqs: Record<string, string> = {
  "what services does ojas enterprises provide":
    "We provide power plant and utility dismantling, DG and gas engine rental solutions, and safe engineered industrial execution.",
  "do you provide dg set rentals":
    "Yes. Ojas Enterprises provides DG set rentals for project and operational requirements.",
  "do you undertake power plant dismantling":
    "Yes. We undertake power plant and utility area dismantling with structured planning and safety-first execution.",
  "what industries do you serve":
    "We support industrial operations requiring reliable equipment, dismantling services, and utility-focused execution.",
  "how can i get a quotation":
    "Use the Get Instant Quote button to open WhatsApp with a prefilled quotation request, or call us directly from the contact section.",
  "where is ojas enterprises located":
    "Please refer to the contact section for the office location and map reference from the company brochure.",
  "what safety measures are followed":
    "We follow trained workforce protocols, safety procedures, risk assessments, and health & environmental safeguards.",
  "do you provide after-sales support":
    "Yes. We provide continued post-delivery and after-sales assistance for dependable long-term operations.",
};

const counters = [
  { label: "Projects Completed", value: "300+" },
  { label: "Industrial Clients", value: "120+" },
  { label: "Equipment Delivered", value: "500+" },
  { label: "Years of Expertise", value: "15+" },
] as const;

const whyChoose = [
  "Quality Service",
  "Safety First",
  "Reliable Equipment",
  "Customer Satisfaction",
  "Technical Expertise",
  "After-Sales Support",
] as const;

const safetyPoints = [
  "Trained Workforce",
  "Safety Procedures",
  "Risk Assessment",
  "Health & Environment",
] as const;

const processSteps = [
  "Consultation",
  "Site Assessment",
  "Planning",
  "Execution",
  "Quality Check",
  "Delivery",
] as const;

type ChatMessage = {
  sender: "user" | "bot";
  text: string;
};

export default function Home() {
  const [activeService, setActiveService] = useState<(typeof services)[number] | null>(
    null,
  );
  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: "bot",
      text: "Hello! I am Ojas Industrial Assistant. Ask me about services, rentals, safety, quotation, or support.",
    },
  ]);
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const floatingWhatsapp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    WHATSAPP_MESSAGE,
  )}`;
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(
    COMPANY_ADDRESS,
  )}&output=embed`;

  const replyFor = (question: string) => {
    const normalized = question.trim().toLowerCase();
    const match = Object.entries(faqs).find(([key]) => normalized.includes(key));
    return (
      match?.[1] ??
      "Thanks for your query. Please click Get Instant Quote on WhatsApp or call us for immediate assistance."
    );
  };

  const askBot = (question: string) => {
    const userText = question.trim();
    if (!userText) return;
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: userText },
      { sender: "bot", text: replyFor(userText) },
    ]);
    setQuery("");
  };

  const handleAsk = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    askBot(query);
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const contactMessage = `Hello Ojas Enterprises, I would like to receive a quotation regarding your industrial services.\n\nName: ${contactForm.name || "Not provided"}\nPhone: ${contactForm.phone || "Not provided"}\nMessage: ${contactForm.message || "Not provided"}`;
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(contactMessage)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <div className="bg-white text-slate-800">
      <a
        href={floatingWhatsapp}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-24 right-5 z-50 rounded-full bg-[#0D47A1] px-5 py-3 text-sm font-semibold text-white shadow-lg hover:opacity-95"
      >
        WhatsApp
      </a>
      <a
        href={CALL_LINK}
        className="fixed bottom-8 right-5 z-50 rounded-full bg-[#FBC02D] px-5 py-3 text-sm font-semibold text-[#0D47A1] shadow-lg hover:opacity-95"
      >
        Call Now
      </a>

      <section className="relative isolate overflow-hidden bg-gradient-to-b from-[#0D47A1] to-[#1565C0] text-white">
        <Image
          src="/images/hero-industrial.svg"
          alt="Industrial engineering background"
          fill
          priority
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(13,71,161,0.85),rgba(251,192,45,0.35))]" />
        <div className="relative mx-auto max-w-6xl px-6 py-28 md:py-36">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm backdrop-blur"
          >
            Ojas Enterprises • Industrial Engineering Solutions
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl"
          >
            Powering Performance. Delivering Reliability.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-5 max-w-2xl text-lg text-blue-50"
          >
            Premium industrial solutions across dismantling, rental equipment, and safe engineered execution for critical operations.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href={floatingWhatsapp}
              target="_blank"
              rel="noreferrer"
              className="rounded-xl bg-[#FBC02D] px-6 py-3 font-semibold text-[#0D47A1]"
            >
              Get Instant Quote
            </a>
            <a href="#services" className="rounded-xl border border-white/50 px-6 py-3 font-semibold">
              Explore Services
            </a>
          </motion.div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-3xl font-bold text-[#0D47A1]">About Ojas Enterprises</h2>
            <p className="mt-4 text-slate-600">
              Ojas Enterprises supports industrial clients with engineering-focused dismantling, reliable rental solutions, and execution discipline built on safety and consistency.
            </p>
            <div className="mt-7 grid grid-cols-2 gap-4">
              {counters.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ y: -4 }}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="text-2xl font-bold text-[#0D47A1]">{item.value}</p>
                  <p className="text-sm text-slate-600">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-white/70 bg-white/60 p-3 shadow-2xl backdrop-blur">
            <Image
              src="/images/about-industrial.svg"
              alt="Industrial assets and equipment"
              width={720}
              height={480}
              className="h-auto w-full rounded-2xl"
            />
          </div>
        </div>
      </section>

      <section id="services" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Services</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <motion.button
                key={service.title}
                whileHover={{ y: -8 }}
                onClick={() => setActiveService(service)}
                className="group rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition"
              >
                <p className="text-3xl">{service.icon}</p>
                <h3 className="mt-4 text-xl font-semibold text-[#0D47A1]">{service.title}</h3>
                <p className="mt-3 text-slate-600">Click to view detailed service scope.</p>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-[#0D47A1]">Product Range</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <motion.article
              key={product.name}
              whileHover={{ y: -6 }}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <Image
                src={product.image}
                alt={product.name}
                width={640}
                height={360}
                className="h-44 w-full rounded-xl object-cover"
              />
              <h3 className="mt-4 text-lg font-semibold text-[#0D47A1]">{product.name}</h3>
              <p className="mt-2 text-sm text-slate-600">
                Industrial-grade {product.name.toLowerCase()} solution designed for dependable performance and utility support.
              </p>
              <a href="#contact" className="mt-4 inline-flex rounded-lg bg-[#0D47A1] px-4 py-2 text-sm font-semibold text-white">
                Request Details
              </a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Why Choose Ojas</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {whyChoose.map((point) => (
              <motion.div
                key={point}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="font-semibold text-[#0D47A1]">{point}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-[#0D47A1]">Safety Commitment</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-4">
          {safetyPoints.map((point) => (
            <motion.div
              key={point}
              whileHover={{ scale: 1.04 }}
              className="rounded-2xl bg-[#0D47A1] p-5 text-center text-white shadow-lg"
            >
              <p className="mx-auto mb-3 h-8 w-8 rounded-full bg-[#FBC02D]" />
              <p className="font-semibold">{point}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-3xl font-bold text-[#0D47A1]">Client Process</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-6">
            {processSteps.map((step, index) => (
              <div key={step} className="rounded-xl border border-slate-200 bg-white p-4 text-center text-sm font-semibold text-slate-700">
                {step}
                {index < processSteps.length - 1 ? <p className="mt-2 text-[#FBC02D]">→</p> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl font-bold text-[#0D47A1]">FAQ Assistant</h2>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="space-y-3">
            {messages.slice(-6).map((message, index) => (
              <div
                key={`${message.sender}-${index}`}
                className={`max-w-xl rounded-xl px-4 py-2 text-sm ${
                  message.sender === "user"
                    ? "ml-auto bg-[#0D47A1] text-white"
                    : "bg-slate-100 text-slate-700"
                }`}
              >
                {message.text}
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.keys(faqs).map((question) => (
              <button
                key={question}
                onClick={() => askBot(question)}
                className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-700"
              >
                {question}
              </button>
            ))}
          </div>
          <form onSubmit={handleAsk} className="mt-4 flex gap-2">
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Ask your question..."
              className="flex-1 rounded-xl border border-slate-300 px-4 py-2 text-sm outline-none focus:border-[#0D47A1]"
            />
            <button type="submit" className="rounded-xl bg-[#0D47A1] px-4 py-2 text-sm font-semibold text-white">
              Send
            </button>
          </form>
        </div>
      </section>

      <section id="contact" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-[#0D47A1]">Contact Us</h2>
            <p className="mt-4 text-slate-600">Address: {COMPANY_ADDRESS}</p>
            <p className="mt-2 text-slate-600">Mobile: {PHONE_NUMBER}</p>
            <p className="mt-2 text-slate-600">GSTIN: {COMPANY_GSTIN}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={CALL_LINK} className="rounded-lg bg-[#0D47A1] px-4 py-2 text-sm font-semibold text-white">
                Click to Call
              </a>
              <a href={floatingWhatsapp} target="_blank" rel="noreferrer" className="rounded-lg bg-[#FBC02D] px-4 py-2 text-sm font-semibold text-[#0D47A1]">
                WhatsApp
              </a>
            </div>
            <form onSubmit={handleContactSubmit} className="mt-6 space-y-3 rounded-2xl border border-slate-200 bg-white p-5">
              <input
                value={contactForm.name}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, name: event.target.value }))
                }
                placeholder="Name"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <input
                value={contactForm.phone}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, phone: event.target.value }))
                }
                placeholder="Phone"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <textarea
                value={contactForm.message}
                onChange={(event) =>
                  setContactForm((prev) => ({ ...prev, message: event.target.value }))
                }
                placeholder="Message"
                rows={4}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
              />
              <button type="submit" className="rounded-lg bg-[#0D47A1] px-4 py-2 text-sm font-semibold text-white">
                Submit Enquiry
              </button>
            </form>
          </div>
          <iframe
            title="Ojas Enterprises Location"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-[430px] w-full rounded-2xl border border-slate-200"
            src={mapSrc}
          />
        </div>
      </section>

      <footer className="bg-[#0D47A1] py-12 text-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
          <div>
            <p className="text-2xl font-bold">Ojas Enterprises</p>
            <p className="mt-2 text-sm text-blue-100">Premium Industrial Engineering Solutions</p>
          </div>
          <div>
            <p className="font-semibold">Quick Links</p>
            <ul className="mt-2 space-y-1 text-sm text-blue-100">
              <li><a href="#about">About</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold">Contact</p>
            <p className="mt-2 text-sm text-blue-100">{PHONE_NUMBER}</p>
            <a href={`mailto:${COMPANY_EMAIL}`} className="text-sm text-blue-100 underline-offset-2 hover:underline">{COMPANY_EMAIL}</a>
          </div>
          <div>
            <p className="font-semibold">Social</p>
            <div className="mt-2 flex gap-3 text-sm text-blue-100">
              <a href={SOCIAL_LINKEDIN} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">LinkedIn</a>
              <a href={SOCIAL_INSTAGRAM} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">Instagram</a>
              <a href={SOCIAL_YOUTUBE} target="_blank" rel="noreferrer" className="underline-offset-2 hover:underline">YouTube</a>
            </div>
          </div>
        </div>
        <p className="mt-8 text-center text-xs text-blue-100">© {new Date().getFullYear()} Ojas Enterprises. All Rights Reserved.</p>
      </footer>

      {activeService ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/45 p-4">
          <div className="max-w-xl rounded-2xl bg-white p-6">
            <h3 className="text-2xl font-bold text-[#0D47A1]">{activeService.title}</h3>
            <p className="mt-4 text-slate-600">{activeService.details}</p>
            <button
              onClick={() => setActiveService(null)}
              className="mt-6 rounded-lg bg-[#0D47A1] px-4 py-2 text-sm font-semibold text-white"
            >
              Close
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
