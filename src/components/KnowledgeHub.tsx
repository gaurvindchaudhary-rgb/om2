import React, { useState } from "react";
import { Search, Mail, MessageSquare, PhoneCall, MapPin, Landmark, ShieldCheck, Calculator, Landmark as Bank, Check, ArrowRight } from "lucide-react";

interface FAQItem {
  id: string;
  category: "gst" | "tax" | "audits" | "registration";
  question: string;
  answer: string;
}

interface KnowledgeHubProps {
  onStatusUpdate: (message: string, isError: boolean) => void;
  authToken?: string | null;
}

const FAQ_DATA: FAQItem[] = [
  {
    id: "1",
    category: "gst",
    question: "What is the standard deadline for filing GST Annual Returns?",
    answer: "The standard statutory deadline for GSTR-9 (Annual Return) and GSTR-9C (Reconciliation Statement) is 31st December following the end of the corresponding fiscal year. However, specific extensions may be announced via official CBIC notifications which we monitor actively."
  },
  {
    id: "2",
    category: "gst",
    question: "Can Input Tax Credit (ITC) be claimed on Capital Goods used for corporate offices?",
    answer: "Yes, Input Tax Credit (ITC) can be fully claimed on capital goods directly used for business expansion, provided depreciation has not been calculated on the tax block component under the Income Tax Act."
  },
  {
    id: "3",
    category: "tax",
    question: "How are international associated transactions governed inside India?",
    answer: "Transfer pricing regulations under Sections 92 to 92F of the Income Tax Act require that international transactions between associated enterprises be assessed and reported strictly at an 'Arm’s Length Price' (ALP) using verified methods."
  },
  {
    id: "4",
    category: "tax",
    question: "What is the concessional Income Tax rate for newly incorporated domestic manufacturers?",
    answer: "Newly incorporated domestic manufacturing units starting operations on or after Oct 1, 2019, can opt for a highly beneficial concessional base tax rate of 15% (plus applicable surcharge of 10% and cess of 4%) under Section 115BAB."
  },
  {
    id: "5",
    category: "audits",
    question: "What criteria mandates a Statutory Audit for a private limited company?",
    answer: "Under the provisions of the Companies Act 2013, every incorporated company—regardless of its annual turnover, paid-up capitalization, or nature of business operations—must have its annual books audited by a practicing Chartered Accountant."
  },
  {
    id: "6",
    category: "audits",
    question: "How frequently should an Internal Risk Assurance Audit be conducted?",
    answer: "While statutory audits are annual, we recommend mid to large corporate clients conduct internal risk assurance reviews quarterly or semi-annually. This allows dynamic tracking of financial internal control (IFC) loops."
  },
  {
    id: "7",
    category: "registration",
    question: "What key incentives are available for MSME / Udyam registered startups?",
    answer: "Registered MSMEs enjoy direct lower interest rates, simple collateral-free credit availability, statutory mandate protection against delayed commercial payments, and substantial subsidies on patent and trademark filings."
  },
  {
    id: "8",
    category: "registration",
    question: "Is holding an Import Export Code (IEC) mandatory for digital service exporters?",
    answer: "Yes, obtaining an Import Export Code (IEC) from the DGFT is mandatory for any commercial entity exporting services or digital software out of India, unless specifically exempted by current reserve bank circulars."
  }
];

export default function KnowledgeHub({ onStatusUpdate, authToken }: KnowledgeHubProps) {
  const [activeCategory, setActiveCategory] = useState<"gst" | "tax" | "audits" | "registration">("gst");
  
  // Consultation form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("GST Advisory");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConsultationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      onStatusUpdate("Please fill out Name, Email, and message requirements.", true);
      return;
    }

    setLoading(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (authToken) {
        headers["Authorization"] = `Bearer ${authToken}`;
      }

      const res = await fetch("/api/client/consultations", {
        method: "POST",
        headers,
        body: JSON.stringify({ name, email, company, service, message })
      });

      const data = await res.json();
      if (res.ok) {
        onStatusUpdate(data.message, false);
        // Reset fields
        setName("");
        setEmail("");
        setCompany("");
        setMessage("");
      } else {
        onStatusUpdate(data.error || "Failed to submit consultation.", true);
      }
    } catch (err) {
      onStatusUpdate("Network error submitting invitation.", true);
    } finally {
      setLoading(false);
    }
  };

  const filteredFAQs = FAQ_DATA.filter(faq => faq.category === activeCategory);

  return (
    <div className="font-sans text-[#121c2a] bg-[#f8f9ff] pb-16">
      
      {/* Page header */}
      <section className="bg-[#0a2540] text-white pt-16 pb-16 relative overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 space-y-4">
          <span className="text-xs font-bold tracking-[0.2em] text-[#ffe088] uppercase block">OMEGA KNOWLEDGE PLATFORM</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold font-serif">Knowledge Hub &amp; Global Support</h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-2xl leading-relaxed">
            Access certified tax guides, regulatory FAQs, and submit live consultation tickets directly into our secure client audit database.
          </p>
        </div>
      </section>

      {/* Filterable FAQ Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-16">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-10">
          <span className="text-xs font-bold uppercase text-[#735c00] tracking-wider block">EXPERTISE REPOSITORY</span>
          <h2 className="text-2xl font-bold font-serif text-[#000f22]">Frequently Asked Questions</h2>
        </div>

        {/* Tab category selectors */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 max-w-3xl mx-auto text-xs font-semibold">
          <button
            onClick={() => setActiveCategory("gst")}
            className={`px-4 py-2 border rounded-full transition-all cursor-pointer ${
              activeCategory === "gst"
                ? "bg-[#ffe088]/80 text-[#000f22] border-[#ffe088] font-bold"
                : "bg-white border-slate-200 text-[#43474d] hover:border-slate-400"
            }`}
          >
            GST Compliance
          </button>
          <button
            onClick={() => setActiveCategory("tax")}
            className={`px-4 py-2 border rounded-full transition-all cursor-pointer ${
              activeCategory === "tax"
                ? "bg-[#ffe088]/80 text-[#000f22] border-[#ffe088] font-bold"
                : "bg-white border-slate-200 text-[#43474d] hover:border-slate-400"
            }`}
          >
            Corporate Income Tax
          </button>
          <button
            onClick={() => setActiveCategory("audits")}
            className={`px-4 py-2 border rounded-full transition-all cursor-pointer ${
              activeCategory === "audits"
                ? "bg-[#ffe088]/80 text-[#000f22] border-[#ffe088] font-bold"
                : "bg-white border-slate-200 text-[#43474d] hover:border-slate-400"
            }`}
          >
            Corporate Auditing
          </button>
          <button
            onClick={() => setActiveCategory("registration")}
            className={`px-4 py-2 border rounded-full transition-all cursor-pointer ${
              activeCategory === "registration"
                ? "bg-[#ffe088]/80 text-[#000f22] border-[#ffe088] font-bold"
                : "bg-white border-slate-200 text-[#43474d] hover:border-slate-400"
            }`}
          >
            Registrations/LLP
          </button>
        </div>

        {/* Dynamic FAQ list */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {filteredFAQs.map((faq) => (
            <div key={faq.id} className="bg-white p-6 rounded-lg border border-slate-200 hover:shadow-md transition-all duration-300 space-y-3">
              <h3 className="font-bold text-sm tracking-tight text-[#000f22] font-serif flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#735c00] shrink-0 mt-2" />
                <span>{faq.question}</span>
              </h3>
              <p className="text-xs text-[#43474d] pl-3.5 leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Strategic Intelligence Blog Grid */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="flex justify-between items-end border-b border-slate-200 pb-4 mb-10">
          <div>
            <span className="text-[10px] font-bold text-[#735c00] tracking-widest uppercase block">REGULATORY BRIEFINGS</span>
            <h2 className="text-xl font-bold font-serif text-[#000f22]">Strategic Intelligence</h2>
          </div>
          <span className="text-xs font-bold font-mono text-[#735c00] underline">View All Briefings</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden group hover:shadow-lg transition-all duration-300 flex flex-col">
            <div className="h-64 overflow-hidden relative">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8L6mpKlcw7c1zziJFcW_JGbBxKoNo6tbuUPaQ_cx_M2ohdwVuks3-2AGOKW9RSYpjORfnDq0eLClcBZ-qqMs3QMINsNC_D9etEJudysBYZuxZUuzhu4_zokfhMmu4M0JXJqiqSvVf5d1DE-Kqs5ex0AlRCQhYyVQz894MXKydOxsKneqPPjAy0ogMs3iws2xVbyhzVjtRN6Gk6dIB1VJ4vo6bAaQ0sW7H9ErP3brr4hZoJUBQuQ3iwFnAaSs_lSVyBCPOzh8wkBf1"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
                alt="Workspace analytics"
              />
              <div className="absolute top-4 left-4 bg-[#735c00] text-white text-[10px] font-bold px-3 py-1 rounded">
                GST UPDATE
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-mono text-slate-400">June 15, 2026 — 6 min read</span>
                <h3 className="text-lg font-bold font-serif text-[#000f22] hover:text-[#735c00] transition-colors mt-1">
                  Navigating the 2026 GST Audit Landscape: Compliance Checklists
                </h3>
                <p className="text-xs text-[#43474d] leading-relaxed mt-2">
                  An inside analysis of recent tax boards modifications, input reconciliations directives, and how high-turnover IT and logistics firms in India can prepare statutory ledgers.
                </p>
              </div>
              <span className="text-xs font-bold text-[#000f22] flex items-center gap-1 group-hover:translate-x-1 transition-all pt-2 cursor-pointer">
                Read Detailed Guide <ArrowRight className="h-4.5 w-4.5" />
              </span>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-6">
            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <span className="text-[9px] font-bold bg-[#ffe088]/30 text-[#735c00] px-2 py-0.5 rounded uppercase">STARTUP TAX</span>
              <h3 className="font-bold text-sm text-[#000f22] font-serif leading-tight">
                Scale-up Valuation Audits for Tech Unicorns
              </h3>
              <p className="text-xs text-[#43474d] leading-relaxed">
                Evaluating tax obligations on deferred assets during series capital allocation loops.
              </p>
              <span className="text-xs font-bold text-[#735c00] block animate-pulse">Read Article</span>
            </div>

            <div className="p-6 bg-white border border-slate-200 rounded-xl space-y-3">
              <span className="text-[9px] font-bold bg-[#ffe088]/30 text-[#735c00] px-2 py-0.5 rounded uppercase">RISK MAPS</span>
              <h3 className="font-bold text-sm text-[#000f22] font-serif leading-tight">
                Cyber Compliance Audits: IFC Requirements
              </h3>
              <p className="text-xs text-[#43474d] leading-relaxed">
                Why modern corporate boardrooms are merging logical software loops into physical asset ledgers.
              </p>
              <span className="text-xs font-bold text-[#735c00] block">Read Article</span>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Inquiry Consultation scheduler */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Form Side */}
          <div className="lg:col-span-7 bg-white p-8 rounded-xl border border-slate-200 shadow-sm space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#735c00] uppercase tracking-wider block">SECURE AUDIT DESK</span>
              <h2 className="text-xl font-bold font-serif text-[#000f22]">Request Corporate Consultation</h2>
              <p className="text-xs text-[#43474d]">
                Submitting this form injects an secure invitation into our advisory audit queue.
              </p>
            </div>

            <form onSubmit={handleConsultationSubmit} className="space-y-4 font-sans text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Representative Name *</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g. Siddharth Sen"
                    className="w-full border border-slate-300 p-2.5 rounded bg-slate-50 focus:bg-white focus:ring-1 focus:ring-slate-400 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Corporate Email *</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="sen@senlogistics.com"
                    className="w-full border border-slate-300 p-2.5 rounded bg-slate-50 focus:bg-white focus:ring-1 focus:ring-slate-400 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Company / Entity Name</label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Sen Logistics Private Limited"
                    className="w-full border border-slate-300 p-2.5 rounded bg-slate-50 focus:bg-white focus:ring-1 focus:ring-slate-400 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold text-slate-500 uppercase tracking-wider">Advisory Practice Scope</label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full border border-slate-300 p-2.5 rounded bg-slate-50 focus:bg-white outline-none"
                  >
                    <option>GST Advisory</option>
                    <option>Corporate Income Tax</option>
                    <option>Statutory Audit &amp; Assurance</option>
                    <option>LLP/Pvt Ltd Registration</option>
                    <option>ROC Compliance Management</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold text-slate-500 uppercase tracking-wider">Detailed Corporate Requirements *</label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Kindly outline your accounting compliance, transfer pricing metrics, or specific audit notices under review."
                  className="w-full border border-slate-300 p-2.5 rounded bg-slate-50 focus:bg-white focus:ring-1 focus:ring-slate-400 outline-none resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#000f22] hover:bg-slate-900 text-[#ffe088] font-bold tracking-wider py-3 rounded text-xs uppercase shadow cursor-pointer transition-all active:scale-95"
              >
                {loading ? "Registering audit ticket..." : "SUBMIT FORM TO DB"}
              </button>
            </form>
          </div>

          {/* Contact Details Side */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
              <h3 className="font-bold text-sm uppercase tracking-wider text-[#000f22] pb-2 border-b border-slate-100">
                Direct Contact
              </h3>
              
              <div className="space-y-4 text-xs font-sans text-slate-700">
                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                    <Mail className="h-4 w-4 text-[#000f22]" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">EMAIL INQUIRIES</span>
                    <span className="font-bold text-[#000f22] block">partner@omega-consultants.com</span>
                  </div>
                </div>

                <div className="flex gap-3 items-start">
                  <div className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                    <PhoneCall className="h-4 w-4 text-[#000f22]" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">PRIORITY TELEPHONE GATEWAY</span>
                    <span className="font-bold text-[#000f22] block">+91 (11) 4500 8800</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
              <h3 className="font-bold text-sm uppercase tracking-wider text-[#000f22] pb-2 border-b border-slate-100">
                PAN India Presence
              </h3>
              
              <div className="space-y-3 text-xs text-slate-700">
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded border border-slate-100">
                  <span className="font-bold">Mumbai (HQ)</span>
                  <span className="text-slate-500 font-mono text-[11px]">Bandra Kurla Complex</span>
                </div>
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded border border-slate-100">
                  <span className="font-bold">New Delhi</span>
                  <span className="text-slate-500 font-mono text-[11px]">Connaught Place</span>
                </div>
                <div className="flex justify-between items-center bg-slate-50 p-2.5 rounded border border-slate-100">
                  <span className="font-bold">Bengaluru</span>
                  <span className="text-slate-500 font-mono text-[11px]">Whitefield Tech Zone</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Location Map Box */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="h-[320px] w-full rounded-xl overflow-hidden relative border border-slate-200/60 bg-slate-200 shadow-inner">
          <div className="absolute inset-0 grayscale contrast-125 opacity-30 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
          <div className="absolute inset-0 bg-[#001c37]/5" />
          <div className="relative h-full flex items-center justify-center">
            <div className="bg-white/95 border border-slate-200 backdrop-blur-md p-6 rounded-lg shadow-xl text-center max-w-sm">
              <MapPin className="h-6 w-6 text-[#735c00] mx-auto mb-2 animate-bounce" />
              <h4 className="font-bold text-sm text-[#000f22] font-serif">Consolidated Global Headquarters</h4>
              <p className="text-xs text-[#43474d] mt-1">
                Level 24, Prestige Trade Center, Nariman Point, Mumbai, Maharashtra 400021
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
