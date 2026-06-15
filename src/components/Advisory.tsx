import React, { useState } from "react";
import { Shield, Globe, Handshake, Landmark, ArrowRight, Quote, CheckCircle2, X } from "lucide-react";

interface AdvisoryProps {
  authToken?: string | null;
  onStatusUpdate: (message: string, isError: boolean) => void;
  onTriggerConsultation: (serviceName?: string) => void;
}

interface Discipline {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  icon: React.ReactNode;
  benefits: string[];
}

export default function Advisory({ authToken, onStatusUpdate, onTriggerConsultation }: AdvisoryProps) {
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
  const [bookingFormService, setBookingFormService] = useState<string | null>(null);

  // Submition form states
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingCompany, setBookingCompany] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const disciplines: Discipline[] = [
    {
      id: "risk-assurance",
      title: "Risk Assurance",
      shortDesc: "Rigorous internal audits and resilience testing to identify structural vulnerabilities before they impact your bottom line.",
      longDesc: "Our Risk Assurance practice delivers continuous forensic oversight to insulate your organization from operational, financial, and strategic volatility. We design custom Internal Financial Control (IFC) matrices, audit critical business processes, and stress-test continuity scenarios against global stress environments.",
      icon: <Shield className="h-6 w-6 text-[#ffe088]" />,
      benefits: [
        "Internal Financial Control (IFC) optimization",
        "SOX & statutory corporate framework reporting compliance",
        "Continuous transaction testing & data leakage safeguards",
        "Operational process audits & vulnerability modeling"
      ]
    },
    {
      id: "global-mobility",
      title: "Global Mobility",
      shortDesc: "Strategic workforce transition strategies including tax compliance, visa navigation, and cross-border payroll optimization.",
      longDesc: "Expanding human capital across borders demands absolute compliance with interlocking international jurisdictions. Omega offers streamlined expat taxation advisory, permanent establishment (PE) avoidance mapping, and synchronized local tax code file optimization for the global executive tier.",
      icon: <Globe className="h-6 w-6 text-[#ffe088]" />,
      benefits: [
        "Expat tax planning & cross-border compliance audits",
        "Double Tax Avoidance Agreement (DTAA) optimization",
        "Permanent Establishment (PE) mitigation strategies",
        "Workforce transfer statutory visas navigation"
      ]
    },
    {
      id: "m-and-a",
      title: "Mergers & Acquisitions",
      shortDesc: "Comprehensive due diligence and post-merger integration roadmaps that maximize synergy and mitigate transaction risk.",
      longDesc: "Unlocking enterprise value through strategic transactions requires precision at every validation gate. Omega's forensic M&A advisory conducts extensive legal, taxation, and financial due diligence, mapping seamless post-merger integration charts that prevent asset-value erosion.",
      icon: <Handshake className="h-6 w-6 text-[#ffe088]" />,
      benefits: [
        "Buy-side and sell-side financial due diligence reports",
        "Strategic taxation structuring for transactions",
        "Post-merger integration operational playbooks",
        "Synergy realization & cultural friction modeling"
      ]
    },
    {
      id: "governance",
      title: "Governance",
      shortDesc: "Enhancing board effectiveness and regulatory reporting frameworks to meet the highest international standards.",
      longDesc: "Solid corporate governance acts as the bedrock for institutional capital accumulation. We advise listed boards and private family offices on committee structures, stakeholder communications rules, risk oversight models, and compliance with ethical guidelines.",
      icon: <Landmark className="h-6 w-6 text-[#ffe088]" />,
      benefits: [
        "Board of directors performance evaluations & charters",
        "Corporate Social Responsibility (CSR) compliance schemas",
        "ESG integration, reporting, and statutory assurances",
        "Independent advisory representation frameworks"
      ]
    }
  ];

  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName || !bookingEmail || !bookingMessage) {
      onStatusUpdate("Please provide your name, professional email, and key advisory requirements.", true);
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
        body: JSON.stringify({
          name: bookingName,
          email: bookingEmail,
          company: bookingCompany,
          service: bookingFormService || "General Strategic Advisory",
          message: bookingMessage
        })
      });

      const data = await res.json();
      if (res.ok) {
        onStatusUpdate(data.message || "Consultation request recorded successfully!", false);
        setBookingName("");
        setBookingEmail("");
        setBookingCompany("");
        setBookingMessage("");
        setBookingFormService(null);
      } else {
        onStatusUpdate(data.error || "Failed to record consultation.", true);
      }
    } catch (err) {
      console.error(err);
      onStatusUpdate("Connection timeout. Please verify network access.", true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-[#f8f9ff] text-[#121c2a] selection:bg-[#ffe088] selection:text-[#000f22] font-sans">
      
      {/* Hero Section */}
      <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#000f22]">
        <div className="absolute inset-0 z-0 opacity-45">
          <img 
            className="w-full h-full object-cover select-none" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuByYa7DZHQXhycIpcBDbbHeAxwPEuqJvdVYZsv-ahX7amA6sxbgmtZNR50yOV8o0qiAIvrdgokw0CIuvvepaxofCeb6UGJO_cpP8_QzwWTndqAUHZZ-9zZL33W22oJDJOqMFDk1Q_s_GJN_IjcfAVfKsHCKIZjhMrqCOFXFHDgzundVUNkGogjXMWjSNFon-h6V1oNLtB0TFag6pcDXyz3X9YkddLhyzkQvLuJY88sXQ9_bo9mJ9USIYfy1Lt5Vk7OPEM1Vv3AnHor7"
            alt="Strategic corporate architecture"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#000f22] via-[#000f22]/90 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-16 w-full py-16">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3 text-[#ffe088]">
              <span className="w-12 h-[1px] bg-[#ffe088]"></span>
              <span className="text-xs font-bold uppercase tracking-widest font-mono">Global Advisory Excellence</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 leading-tight font-serif">
              Strategic Advisory &amp; <br />
              <span className="text-[#ffe088]">Risk Management</span>
            </h1>
            
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mb-8 leading-relaxed">
              Navigating complex global landscapes with absolute precision. We provide the structural forensic insight and strategic foresight required to safeguard enterprise value and accelerate sustainable corporate growth.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => {
                  const el = document.getElementById("disciplines-section");
                  if (el) el.scrollIntoView({ behavior: "smooth" });
                }}
                className="bg-[#ffe088] text-[#000f22] px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all hover:bg-white active:scale-95 shadow-lg"
              >
                Our Specialties
              </button>
              <button 
                onClick={() => setBookingFormService("General Strategic Advisory")}
                className="border-2 border-[#ffe088] text-[#ffe088] px-6 py-3 rounded text-xs font-bold uppercase tracking-wider transition-all hover:bg-[#ffe088]/10 active:scale-95"
              >
                Speak to an Expert
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Core Advisory Areas - Bento Grid Style */}
      <section id="disciplines-section" className="py-20 max-w-[1440px] mx-auto px-6 sm:px-16">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-[#000f22] font-serif mb-4">Core Advisory Disciplines</h2>
          <p className="text-slate-500 text-sm max-w-2xl mx-auto leading-relaxed">
            Multidisciplinary expertise tailored for the intricate demands of modern corporate governance, risk insulation, and international expansion portfolios.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {disciplines.map((d) => (
            <div 
              key={d.id}
              className="bg-white hover:bg-slate-50 border border-slate-200/70 p-8 rounded-xl flex flex-col justify-between transition-all duration-300 transform hover:-translate-y-2 shadow-sm hover:shadow-xl group"
            >
              <div>
                <div className="w-12 h-12 bg-[#000f22] rounded-full flex items-center justify-center mb-6">
                  {d.icon}
                </div>
                <h3 className="text-lg font-bold text-[#000f22] font-serif mb-3">{d.title}</h3>
                <p className="text-[#43474d] text-xs leading-relaxed mb-6">
                  {d.shortDesc}
                </p>
              </div>
              
              <button 
                onClick={() => setSelectedDiscipline(d)}
                className="mt-4 pt-4 border-t border-slate-200/50 text-[#735c00] font-bold text-xs flex items-center gap-1.5 group cursor-pointer hover:text-[#000f22] transition-colors"
              >
                Learn More 
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* The Omega Framework Progress Section */}
      <section className="py-20 bg-[#000f22] text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-5 pointer-events-none">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0,100 L50,0 L100,100 Z" fill="white" />
          </svg>
        </div>
        
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 relative z-10">
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-[#ffe088] font-serif mb-4">The Omega Framework</h2>
            <p className="text-slate-400 text-xs max-w-xl leading-relaxed">
              Our proprietary three-phase structural audit methodology ensures strict precision in execution and clarity in downstream business results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Phase 1 */}
            <div className="relative group">
              <div className="w-16 h-16 rounded-full border-2 border-[#ffe088] flex items-center justify-center mb-6 bg-[#000f22] relative z-10 transition-transform group-hover:scale-105">
                <span className="text-[#ffe088] font-bold text-lg font-mono">01</span>
              </div>
              <div className="text-[#ffe088] font-mono text-[10px] tracking-widest uppercase mb-2">PHASE 01</div>
              <h4 className="text-lg font-bold text-white font-serif mb-3">Discovery &amp; Forensic Analysis</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                We initiate high-fidelity diagnostic reviews, compliance tracing, and corporate stakeholder workshops to map dynamic liability boundaries.
              </p>
            </div>

            {/* Phase 2 */}
            <div className="relative group">
              <div className="w-16 h-16 rounded-full border-2 border-[#ffe088] flex items-center justify-center mb-6 bg-[#000f22] relative z-10 transition-transform group-hover:scale-105">
                <span className="text-[#ffe088] font-bold text-lg font-mono">02</span>
              </div>
              <div className="text-[#ffe088] font-mono text-[10px] tracking-widest uppercase mb-2">PHASE 02</div>
              <h4 className="text-lg font-bold text-white font-serif mb-3">Modular Strategy Formulation</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                Our senior partners formulate bespoke strategic playbooks, resolving potential audit barriers, regional tax discrepancies, and PE exposures.
              </p>
            </div>

            {/* Phase 3 */}
            <div className="relative group">
              <div className="w-16 h-16 rounded-full border-2 border-[#ffe088] flex items-center justify-center mb-6 bg-[#000f22] relative z-10 transition-transform group-hover:scale-105">
                <span className="text-[#ffe088] font-bold text-lg font-mono">03</span>
              </div>
              <div className="text-[#ffe088] font-mono text-[10px] tracking-widest uppercase mb-2">PHASE 03</div>
              <h4 className="text-lg font-bold text-white font-serif mb-3">Managed Execution &amp; Support</h4>
              <p className="text-slate-400 text-xs leading-relaxed">
                We deliver end-to-end tactical execution tracking. Our advisors provide regular risk oversight briefings, active reporting assistance, and optimization pivots.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Success Stats */}
      <section className="py-20 max-w-[1440px] mx-auto px-6 sm:px-16">
        <div className="bg-[#eff4ff] rounded-2xl p-8 sm:p-12 border border-slate-200/80 shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-6">
              <Quote className="h-10 w-10 text-[#735c00] opacity-30" />
              <h3 className="text-xl sm:text-2xl font-bold text-[#000f22] font-serif leading-relaxed">
                "Omega redefined our global risk profile, saving us $4.2M in potential multi-jurisdiction tax exposure within the first fiscal year."
              </h3>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                  <img 
                    className="w-full h-full object-cover" 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxz9X8AkX_dai75rPKne-ywbXMyoMQ6HUGyOeRE45cCoiLBmu3ex4CfswPsKN1RahXEtKdUZTGBANaNEFBTiBOGBC8F3a7VBi0DIGlZqXLdfZqLnQiMCkOXxnEXaymG3XRVRD20a7GsE6f69pQxK6FY2Xil5iPkSuWgB8Mtw2ohQIIGoiDXJLcgyxmCRe3KbnZNQdehQDXqy9tq9_BZ5bGoqZrWbB6Ye4eGDDvdyZNnwOCiXR2U0VWfQvHKwPbHFAyRLGpJRWDfJdD" 
                    alt="Vikram Malhotra"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="font-bold text-[#000f22] text-sm">Vikram Malhotra</div>
                  <div className="text-slate-500 text-[11px] uppercase tracking-wider font-semibold">COO, Indus Global Logistics</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-4 grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-xs">
                <div className="text-2xl font-extrabold text-[#735c00] mb-1">15%</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Avg. ROI Growth</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-xs">
                <div className="text-2xl font-extrabold text-[#735c00] mb-1">400+</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">M&amp;A Closures</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-xs">
                <div className="text-2xl font-extrabold text-[#735c00] mb-1">22</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Jurisdictions</div>
              </div>
              <div className="bg-white p-6 rounded-xl border border-slate-200 text-center shadow-xs">
                <div className="text-2xl font-extrabold text-[#735c00] mb-1">100%</div>
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Compliance Rate</div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Footer-styled Consultation Review Form CTA */}
      <section className="py-16 bg-[#f8f9ff] relative overflow-hidden border-t border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 text-center relative z-10">
          <h2 className="text-3xl font-bold text-[#000f22] font-serif mb-4">Ready for a Strategic Shift?</h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule a secure, confidential strategic advisory overview with our senior partners to insulating corporate operations and auditing global pipelines.
          </p>
          
          <button 
            onClick={() => setBookingFormService("Confidential Business Consultation")}
            className="bg-[#000f22] text-white hover:text-[#ffe088] px-8 py-3.5 rounded text-xs font-bold uppercase tracking-wider transition-all shadow-[#000f22]/20 shadow-xl"
          >
            Schedule a Strategic Review
          </button>

          <div className="mt-8 flex flex-wrap justify-center items-center gap-6 text-slate-500 text-xs">
            <span className="flex items-center gap-1.5"><Shield className="h-4 w-4 text-[#735c00]" /> Confidential consultation assured</span>
            <span className="hidden sm:inline w-[1px] h-4 bg-slate-300"></span>
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-[#735c00]" /> Secure credentialed environment</span>
          </div>
        </div>
      </section>

      {/* Discipline Modal details */}
      {selectedDiscipline && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000f22]/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl p-8 relative border border-slate-100">
            <button 
              onClick={() => setSelectedDiscipline(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 mb-6 bg-slate-50 p-4 rounded-lg border border-slate-100">
              <div className="w-10 h-10 bg-[#000f22] rounded-full flex items-center justify-center shrink-0">
                {selectedDiscipline.icon}
              </div>
              <h3 className="text-xl font-bold text-[#000f22] font-serif pr-6">{selectedDiscipline.title}</h3>
            </div>
            
            <p className="text-slate-650 text-xs leading-relaxed mb-6">
              {selectedDiscipline.longDesc}
            </p>

            <h4 className="text-xs font-extrabold uppercase text-[#735c00] tracking-wider mb-3">Key Practice Highlights</h4>
            <ul className="space-y-2 mb-8">
              {selectedDiscipline.benefits.map((b, i) => (
                <li key={i} className="flex gap-2 items-start text-xs text-slate-700 leading-normal">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  setBookingFormService(selectedDiscipline.title);
                  setSelectedDiscipline(null);
                }}
                className="flex-1 bg-[#000f22] text-white hover:text-[#ffe088] hover:bg-slate-900 py-3 rounded text-xs font-bold uppercase transition-all"
              >
                Inquire About Service
              </button>
              <button
                onClick={() => setSelectedDiscipline(null)}
                className="px-5 py-3 border border-slate-200 text-slate-500 rounded text-xs hover:bg-slate-50 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Strategic Book Consultation Modal Overlay Form */}
      {bookingFormService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000f22]/85 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-xl shadow-2xl p-8 relative border border-slate-100">
            <button 
              onClick={() => setBookingFormService(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
            
            <div className="mb-6">
              <h3 className="text-lg font-bold text-[#000f22] font-serif mb-1">Book Advisory Consultation</h3>
              <p className="text-slate-500 text-xs">
                Requesting coverage for: <span className="text-[#bf9000] font-bold">{bookingFormService}</span>
              </p>
            </div>

            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Full Name *</label>
                <input 
                  type="text"
                  required
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#000f22] p-2.5 rounded shadow-inner"
                  placeholder="e.g. Vikram Malhotra"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Professional Email Address *</label>
                <input 
                  type="email"
                  required
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#000f22] p-2.5 rounded shadow-inner"
                  placeholder="e.g. v.malhotra@indus.com"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Company Name (Optional)</label>
                <input 
                  type="text"
                  value={bookingCompany}
                  onChange={(e) => setBookingCompany(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#000f22] p-2.5 rounded shadow-inner"
                  placeholder="e.g. Indus Global Logistics"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">Key Challenge / Goals *</label>
                <textarea 
                  required
                  rows={3}
                  value={bookingMessage}
                  onChange={(e) => setBookingMessage(e.target.value)}
                  className="w-full text-xs text-slate-800 bg-slate-50 border border-slate-200 focus:outline-none focus:border-[#000f22] p-2.5 rounded shadow-inner"
                  placeholder="Advisory compliance targets, DTAA, audits, timeline, etc."
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#000f22] text-[#ffe088] hover:text-white py-3 rounded text-xs font-bold uppercase cursor-pointer tracking-wider disabled:opacity-50 transition-all"
                >
                  {loading ? "Submitting Request..." : "Submit Inquiry"}
                </button>
                <button
                  type="button"
                  onClick={() => setBookingFormService(null)}
                  className="px-4 py-3 border border-slate-200 text-slate-500 rounded text-xs hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
