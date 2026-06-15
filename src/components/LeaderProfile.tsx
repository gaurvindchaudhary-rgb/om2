import { Mail, Shield, Award, Sparkles, Quote, HelpCircle, FileText } from "lucide-react";

interface LeaderProfileProps {
  onTriggerConsultation: () => void;
}

export default function LeaderProfile({ onTriggerConsultation }: LeaderProfileProps) {
  return (
    <div className="font-sans text-[#121c2a] bg-white pb-16">
      
      {/* Executive Profile Section */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-12 pb-20 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Portrait Column */}
        <div className="md:col-span-5 relative group">
          <div className="absolute -top-10 -left-10 w-44 h-44 bg-[#ffe088]/20 rounded-full blur-3xl" />
          <div className="relative overflow-hidden rounded-xl border border-slate-200 shadow-2xl">
            <img
              alt="Ankur Chaturvedi Executive Portrait"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlUKlnybGkOrq5-OQuzRzjmbmdhVnSc3fBwZBGGGmOchhRZe4q5b1qXgMO9LWlboKnDan2z7-0I4Y5QWThrC7KQqx6jRJqWc28etBDWUmZXBOn4oZsIqI_ZI4uPgqw3oXl2GHTBYIFYn2QIVSBjbllCjETaIP9j3ncrjkonILvpyXAOri7kDz1dJAw7_1ubiDgHFv5xODJY_QBioATa5xv1plWJJTFZ8iwKjc786zC54_GTHdKHFl8VNTl9VHls6on-NLqP3WjR1XN"
              className="w-full h-auto object-cover transition-transform duration-750 group-hover:scale-103"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#000f22]/60 via-transparent to-transparent opacity-70" />
            
            {/* Overlay Stamp tag */}
            <div className="absolute bottom-6 left-6 right-6 bg-[#000f22]/95 border border-[#ffe088]/30 backdrop-blur-md p-4 rounded shadow-2xl text-white">
              <span className="text-[10px] font-bold text-[#ffe088] tracking-widest uppercase block mb-1">MEMBER IDENTITY</span>
              <span className="text-sm font-bold font-serif block">Ankur Chaturvedi, FCA</span>
              <span className="text-[11px] text-slate-300 block">Managing Director | Reg No: 510204</span>
            </div>
          </div>
        </div>

        {/* Executive Info Column */}
        <div className="md:col-span-7 space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-10 h-[1px] bg-[#735c00]" />
            <span className="text-xs font-bold text-[#735c00] tracking-[0.2em] uppercase">FOUNDER &amp; MANAGING PARTNER</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#000f22] tracking-normal font-serif">
            About Ankur Chaturvedi
          </h1>
          
          <div className="space-y-4 text-xs sm:text-sm text-[#43474d] leading-relaxed">
            <p>
              Ankur Chaturvedi is a veteran Chartered Accountant with over 20 years of hands-on leadership advising multi-national corporations, prominent high-net-worth families, and leading startups across India and the United Kingdom.
            </p>
            <p>
              Under his guidance, Omega International Consultants has evolved from a boutique state tax advisory into a multi-city risk assurance and corporate governance firm, handling complex central and international audits.
            </p>
            <p>
              Ankur's philosophy blends classical accounting ethics with modern software automation. He believes that true consulting isn't merely about filing compliance tables, but actively formulating structural governance blueprints that mitigate future transaction risks.
            </p>
          </div>

          {/* Core Credentials list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-[#735c00] uppercase tracking-wider block">EDUCATION &amp; ALUMNI</span>
              <span className="text-xs text-[#000f22] font-semibold block">Fellow member of ICAI, MBA (Finance) alumni - FMS Delhi</span>
            </div>
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-[#735c00] uppercase tracking-wider block">CORE AREA OF PRACTICE</span>
              <span className="text-xs text-[#000f22] font-semibold block">Strategic Central Taxation, Cross-Border Auditing &amp; M&amp;A Advices</span>
            </div>
          </div>
        </div>
      </section>

      {/* Quote Banner */}
      <section className="bg-[#0a2540] text-white py-16 text-center">
        <div className="max-w-4xl mx-auto px-6 space-y-4">
          <Quote className="h-10 w-10 text-[#ffe088] mx-auto opacity-70" />
          <h2 className="text-2xl sm:text-3xl font-bold font-serif leading-snug italic text-white">
            "Our corporate mandate is to establish a legacy of unyielding audit integrity, helping businesses build long-term value through structural tax foresight."
          </h2>
          <span className="text-xs font-bold tracking-widest text-[#ffe088] uppercase block pt-4">
            — THE OMEGA CORPORATE STANDARD
          </span>
        </div>
      </section>

      {/* Strategic Bento Details */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-bold text-[#735c00] uppercase tracking-wider">ETHICAL CORE METRICS</span>
          <h2 className="text-2xl font-bold font-serif text-[#000f22]">Pioneering Firm Governance</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-lg space-y-4">
            <Shield className="h-6 w-6 text-[#735c00]" />
            <h3 className="text-lg font-bold text-[#000f22] font-serif">Risk Abatement</h3>
            <p className="text-xs text-[#43474d] leading-relaxed">
              We structure client records utilizing conservative, audit-hardened models, resulting in zero statutory compliance failures in over two decades of firm operation.
            </p>
          </div>

          <div className="bg-[#000f22] text-white p-8 rounded-lg space-y-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffe088]/5 rounded-full blur-2xl" />
            <Sparkles className="h-6 w-6 text-[#ffe088]" />
            <h3 className="text-lg font-bold font-serif text-white">Global Practice Scope</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Serving active firms across 12 distinct international jurisdictions. Handing transfer pricing compliance and multi-country tax allocation processes with ease.
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200/60 p-8 rounded-lg space-y-4">
            <Award className="h-6 w-6 text-[#735c00]" />
            <h3 className="text-lg font-bold text-[#000f22] font-serif">Corporate Governance</h3>
            <p className="text-xs text-[#43474d] leading-relaxed">
              Structuring client firms toward institutional transparency. Handing ROC, board minutes compliance, and disclosures with absolute clarity.
            </p>
          </div>
        </div>
      </section>

      {/* Mini FAQ or direct messaging shortcut */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-16 pt-20">
        <div className="bg-slate-50 border border-slate-200 p-8 rounded-xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-4 items-start">
            <div className="p-3 bg-white border border-slate-200 rounded-full shrink-0">
              <FileText className="h-5 w-5 text-[#000f22]" />
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-xs font-mono uppercase text-[#000f22]">EXECUTIVE PRIVATE DESK</h4>
              <p className="text-xs text-[#43474d] max-w-md">
                Need specialized strategy on M&amp;A due diligence or international double-taxation cases? File an inquiry below.
              </p>
            </div>
          </div>
          <button
            onClick={onTriggerConsultation}
            className="shrink-0 bg-transparent hover:bg-[#000f22] text-[#000f22] hover:text-white border border-[#000f22] px-6 py-2.5 rounded text-xs font-bold uppercase transition-all duration-300 cursor-pointer"
          >
            Request Private Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
