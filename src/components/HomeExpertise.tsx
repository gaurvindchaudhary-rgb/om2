import { ArrowRight, BookOpen, Calculator, ShieldCheck, Landmark, Briefcase, Award } from "lucide-react";

interface HomeExpertiseProps {
  onTriggerConsultation: () => void;
  onNavigateToSection: (section: string) => void;
}

export default function HomeExpertise({ onTriggerConsultation, onNavigateToSection }: HomeExpertiseProps) {
  return (
    <div className="font-sans text-[#121c2a] bg-gradient-to-b from-[#f8f9ff] to-white relative pb-16">
      
      {/* Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-12 pb-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <span className="text-[#735c00] font-bold text-xs uppercase tracking-[0.2em] inline-block bg-[#ffe088]/30 px-3 py-1 rounded-full">
            ESTABLISHED RISK PRESERVATION
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#000f22] font-serif leading-tight">
            Expert Tax &amp; Financial Solutions for Modern Businesses.
          </h1>
          <p className="text-base sm:text-lg text-[#43474d] leading-relaxed max-w-xl">
            Navigating complex regulations with precision. We provide strategic tax planning, audit services, and robust risk compliance tailored for high-net-worth individuals and corporate boardrooms.
          </p>
          <div className="flex gap-4 pt-2">
            <button
              onClick={onTriggerConsultation}
              className="bg-[#000f22] hover:bg-slate-900 text-white hover:text-[#ffe088] px-6 py-3 rounded font-semibold text-sm transition-all duration-300 shadow-xl shadow-slate-900/10 active:scale-95 cursor-pointer flex items-center gap-2"
            >
              Book Free Consultation
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => onNavigateToSection("insights")}
              className="border border-slate-300 hover:border-[#000f22] text-[#000f22] px-6 py-3 rounded font-semibold text-sm transition-all active:scale-95 cursor-pointer"
            >
              Discover Insights
            </button>
          </div>

          {/* Highlights row */}
          <div className="grid grid-cols-2 gap-4 pt-6 border-t border-slate-100 max-w-md text-xs font-mono text-[#43474d]">
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#735c00]" />
              <span>500+ Clients Served</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#735c00]" />
              <span>10+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#735c00]" />
              <span>GST &amp; Audit Experts</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#735c00]" />
              <span>PAN India Presence</span>
            </div>
          </div>
        </div>

        {/* Hero Visual Mockup */}
        <div className="relative h-[420px] rounded-xl overflow-hidden shadow-2xl group border border-slate-200">
          <img
            alt="Corporate Advisory Space"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBy2UwfGLUyXkjMiJ9ahpTdGXzXvaRvZINi3D1xWG3_RDZGGIfazSdqmRtX88xvFfiqeyJH6bLtqs2LhE49q9o8AMTDCrxON48Z4dL2BHmEs4HJXxS025ajm9ebfnzPRJcgEEJOI8a3E6ItNFcc30MH0hBPOAldHeE6rwmhfrzrzjE7p0MewQZJO7nhXyP4sDPDlLU1xpZM98dNCpzyliNrQ3Ij9zPUiSdHAZHpYVQ3HHSlymMIDW5Rj2jX2jsl9pj6LDmJ5SQjOZOs"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102"
          />
          <div className="absolute inset-0 bg-[#001c37]/10" />
          <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded border border-white/60 shadow-lg">
            <span className="text-[10px] font-bold text-[#735c00] tracking-widest uppercase block">MUMBAI HEADQUARTERS</span>
            <span className="text-sm font-bold text-[#000f22] tracking-normal font-serif block mt-0.5">Omega International Consultants Pvt Ltd</span>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="bg-slate-50 border-y border-slate-200/50 py-20">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16">
          <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#735c00]">BESPOKE FINANCIAL SERVICES</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#000f22] font-serif">
              Our Professional Expertise
            </h2>
            <p className="text-xs sm:text-sm text-[#43474d]">
              Precision-driven strategies for state and central regulatory compliance, strategic audit defense, and robust corporate scaling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Service 1: GST */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <Landmark className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">GST Solutions</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>Form GSTR-1 &amp; GSTR-3B filings</li>
                <li>Statutory reconciliation &amp; ITC auditing</li>
                <li>Representation before GST Council Appeals</li>
                <li>Virtual state registration compliance</li>
              </ul>
            </div>

            {/* Service 2: Income Tax */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <Calculator className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">Income Tax Compliance</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>Corporate Tax Filings &amp; planning audits</li>
                <li>Transfer pricing documentation reports</li>
                <li>Assessments, representation &amp; planning</li>
                <li>TDS, TCS &amp; international income protection</li>
              </ul>
            </div>

            {/* Service 3: Audits */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">Audit &amp; Assurance</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>Statutory Corporate Auditing</li>
                <li>Internal audits &amp; risk map diagnostics</li>
                <li>Internal Financial Control (IFC) audits</li>
                <li>Forensic assessments &amp; database audits</li>
              </ul>
            </div>

            {/* Service 4: Bookkeeping */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <BookOpen className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">Accounting Services</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>Virtual end-to-end Ledger Bookkeeping</li>
                <li>Corporate Payroll compliance &amp; processing</li>
                <li>MIS analysis &amp; quarterly boards reporting</li>
                <li>Asset audits &amp; depreciations calculations</li>
              </ul>
            </div>

            {/* Service 5: Registrations */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <Briefcase className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">Business Seeding</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>Private Ltd, LLP &amp; Partnership creation</li>
                <li>Startup India recognition programs</li>
                <li>MSME / Udyam registration certificates</li>
                <li>Intellectual property trademark filing support</li>
              </ul>
            </div>

            {/* Service 6: Compliance */}
            <div className="bg-white p-8 rounded-lg border border-slate-200 hover:border-[#ffe088] shadow-sm hover:shadow-xl transition-all duration-300">
              <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center mb-6">
                <Award className="h-5 w-5 text-[#000f22]" />
              </div>
              <h3 className="text-lg font-bold text-[#000f22] mb-3 font-serif">Corporate Governance</h3>
              <ul className="space-y-2 text-xs text-[#43474d] list-disc list-inside">
                <li>ROC compliance management filings</li>
                <li>Board resolutions &amp; minutes maintenance</li>
                <li>Annual filing disclosures and board reports</li>
                <li>FEMA &amp; FDI foreign transactions management</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Process Flow Model */}
      <section className="bg-[#000f22] text-white py-20 font-sans">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 text-center">
          <div className="max-w-2xl mx-auto space-y-3 mb-16">
            <span className="text-xs font-bold tracking-[0.25em] text-[#ffe088] uppercase block">ENGAGEMENT ARCHITECTURE</span>
            <h2 className="text-3xl font-bold font-serif text-white">The Omega Engagement Model</h2>
            <p className="text-xs text-slate-400">
              Seamlessly driving clients from foundational introductory planning towards secure, audited governance.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-6 relative">
            {/* Step 1 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 group-hover:bg-[#ffe088] hover:border-[#ffe088]/80 text-[#ffe088] hover:text-[#000f22] transition-all duration-300">
                <span className="text-base font-bold font-mono">01</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Consultation</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Scope &amp; tax objective outlining</p>
            </div>

            {/* Step 2 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 text-[#ffe088] transition-all duration-300">
                <span className="text-base font-bold font-mono">02</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Assessment</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Evaluating audit risk vectors</p>
            </div>

            {/* Step 3 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 text-[#ffe088] transition-all duration-300">
                <span className="text-base font-bold font-mono">03</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Strategy</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Tax strategy map formulation</p>
            </div>

            {/* Step 4 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 text-[#ffe088] transition-all duration-300">
                <span className="text-base font-bold font-mono">04</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Filing</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Tax return files drafting</p>
            </div>

            {/* Step 5 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 text-[#ffe088] transition-all duration-300">
                <span className="text-base font-bold font-mono">05</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Submission</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Digital database processing</p>
            </div>

            {/* Step 6 */}
            <div className="space-y-4 flex flex-col items-center">
              <div className="w-16 h-16 rounded-full border border-slate-800 flex items-center justify-center bg-slate-900 text-[#ffe088] transition-all duration-300">
                <span className="text-base font-bold font-mono">06</span>
              </div>
              <h4 className="text-xs font-bold tracking-widest uppercase">Support</h4>
              <p className="text-[10px] text-slate-400 max-w-[125px] leading-relaxed">Annual support counseling</p>
            </div>
          </div>
        </div>
      </section>

      {/* Compliance CTA Card banner */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="bg-[#e6eeff]/60 border border-[#c4c6ce]/40 p-8 sm:p-12 rounded-xl flex flex-col sm:flex-row justify-between items-center gap-8 shadow-sm">
          <div className="space-y-2 text-center sm:text-left">
            <h3 className="text-2xl font-bold tracking-tight text-[#000f22] font-serif">
              Ready to optimize your compliance metrics?
            </h3>
            <p className="text-xs sm:text-sm text-[#43474d] max-w-xl leading-relaxed">
              Register a secure profile on our digital portal to explore the Audit Vault, track internal filings, and schedule consultation calls directly with Ankur Chaturvedi and team.
            </p>
          </div>
          <button
            onClick={onTriggerConsultation}
            className="shrink-0 bg-[#000f22] hover:bg-slate-900 text-[#ffe088] px-8 py-3.5 rounded font-bold text-xs tracking-wider uppercase transition-all shadow cursor-pointer active:scale-95"
          >
            Access Core Vault
          </button>
        </div>
      </section>
    </div>
  );
}
