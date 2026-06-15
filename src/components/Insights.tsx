import React, { useState } from "react";
import { Star, ArrowRight, ArrowUpRight, Search, Clock, ChevronRight, X, Mail, CheckCircle2, Award } from "lucide-react";

interface InsightsProps {
  onStatusUpdate: (message: string, isError: boolean) => void;
}

interface Article {
  id: string;
  category: "Taxation" | "Audit" | "Corporate Law" | "Market Trends";
  title: string;
  excerpt: string;
  date: string;
  rawDate: string; // for sorting
  readTime: string;
  imageUrl: string;
  isFeatured?: boolean;
  viewCount: number;
  content: {
    heading: string;
    introduction: string;
    keyTakeaways: string[];
    deepDive: string;
    summary: string;
  };
}

export default function Insights({ onStatusUpdate }: InsightsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All Insights");
  const [sortBy, setSortBy] = useState<"Latest" | "Most Read">("Latest");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [subscribedEmail, setSubscribedEmail] = useState("");
  const [subscribing, setSubscribing] = useState(false);

  const articles: Article[] = [
    {
      id: "featured-budget",
      category: "Market Trends",
      title: "Navigating the 2024 Union Budget: A Strategic Deep-Dive",
      excerpt: "An exhaustive analysis of key fiscal changes, corporate surcharge updates, and their long-term implications for multinational corporations and domestic Indian industries.",
      date: "Nov 02, 2024",
      rawDate: "2024-11-02",
      readTime: "12 min read",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAoGajY-QdIEg6kPCiDdj-qQGbMDVE_aYaoo1RQ8zuIoAwx3461izuNU09uS_VOAM4jOzp92PAd55MvoaOC0CbfBACNZ57gL_-Boyu01WDGLb_BJYSLnUHSd-mb_5WzbalKiSOzos29eoFdRHyxHUpP96V9NSWcCQjNB8Jbk0A2DrAWrFeScr4prpB3NV8qrssclhbOXhYvipHXAodCYJBuj9vtJ0LLc4n8KyG6AZz9Pc_jycPOTcMCDb-WXX8xg5oWqyiNVTqiU4cV",
      isFeatured: true,
      viewCount: 1450,
      content: {
        heading: "2024 Union Budget Analysis for Global Enterprises",
        introduction: "The Union Budget introduces transformative paradigms in global taxation, capital gains realignment, and corporate ease. As India positions itself as the key manufacturing node of Asia, understanding these fiscal modifications is non-negotiable for multi-city CEOs.",
        keyTakeaways: [
          "Establishment of concessional rates for digital intellectual properties.",
          "Realignment of long-term capital gains classification metrics across listed frames.",
          "Incentive allocations for critical climate-tech and green energy developers.",
          "Simplification of withholding tax (TDS) brackets for startup groups."
        ],
        deepDive: "Our deep-dive evaluates the structural transition from defensive tax structures toward fluid, compliance-first operations. The harmonization of tax treaties combined with aggressive digitization of GSTR portals ensures audit transparency while minimizing leakage vectors. Multi-nationality corporate leaders are strongly advised to align capitalization structures with the newly established corporate asset depreciation schedules.",
        summary: "In conclusion, the fiscal blueprints represent a proactive expansion drive, favoring long-term institutional investors while strengthening structural compliance requirements."
      }
    },
    {
      id: "gst-reforms",
      category: "Taxation",
      title: "GST 2.0: Structural Reforms and Corporate Impact",
      excerpt: "Analyzing the proposed changes in the digital tax infrastructure and how companies should prepare for a more automated filing process and dynamic input tax credit claims.",
      date: "Oct 24, 2024",
      rawDate: "2024-10-24",
      readTime: "5 min read",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuArKCF8_wOzhj86FfyP_CUiIFREztHCyUxVUaHyL09-jnPtSxz2CAaJEBdAOgj6yhWuTxlb0BLE-Tb4_292Q9iv2s-gSNezs6ZWU2uNeCo7LxsqCSyc0wa3JQFdc1R1_Ya_QeRyNKJHSXCkZ8-r7Ddeqb3pRigaPu_YHXXQDwLf-W8nXm3iWcDCGxZFTdFhGwcHQN4czQYKQKd8vGX-aVqgEaxO3A1Wq8cvMvT3uGAW_MZRpum1rP8PQt3Ad0M5WmTv-YWrSVWweZEX",
      viewCount: 920,
      content: {
        heading: "GST 2.0 Digital Infrastructure Readiness",
        introduction: "The rollout of GST 2.0 introduces fully automated ledger reconciliations, real-time input tax credit (ITC) monitoring, and pre-filled statutory returns. Traditional retrospective filings will render units susceptible to compliance blocks.",
        keyTakeaways: [
          "Mandated 100% automated credit verification against supplier uploads.",
          "Stricter GSTR-3B variance limits triggering automatic compliance locks.",
          "Expat service cross-charges subjected to deeper transfer pricing review."
        ],
        deepDive: "To avoid liquidity locks, finance departments must adopt dynamic reconciliation frameworks. Waiting for end-of-year reconciliations is no longer viable, as GST 2.0 monitors invoice matching on a weekly, transactional frequency. Omega has created proprietary ledger-synchronization routines that flag compliance mismatch risks prior to final filing uploads.",
        summary: "Organizations that pre-emptively digitize their invoice validation layers stand to enjoy uninterrupted credit recovery and enhanced vendor rapport."
      }
    },
    {
      id: "esg-strategy",
      category: "Audit",
      title: "ESG Reporting: From Compliance to Strategy",
      excerpt: "How new systemic sustainability mandates in corporate auditing are reshaping the boardroom agenda and why absolute data accuracy is the new gold standard in audits.",
      date: "Oct 20, 2024",
      rawDate: "2024-10-20",
      readTime: "8 min read",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCTWpWTEu4BOgqmuEpaAb48p3n50FKJ0UkHE1UogUDkY2WwmehE0BbvpiLX2867MRF1TIu220WIE39TpReDkWcqeGQF0N7oc6UgTWT2mILGqeCi6S9nYTTroOU7htrU12SWqObYyJWx9fTecmZcRJDiYZAqz9egJlZqkw4P4F8mtIuDKMGIxysR11iGP2ucPsovdYsIx75doUrxThLF2s5aDTEKUrM11J_PYk-7SjotcJHuh8di93CoTIsk6l62myCC0YqXe23U3t-6",
      viewCount: 1100,
      content: {
        heading: "A Strategic Road Map for Corporate ESG Disclosures",
        introduction: "Environmental, Social, and Governance (ESG) criteria are rapidly shifting from optional PR metrics to strictly audited corporate disclosure regulations under the BRSR guidelines.",
        keyTakeaways: [
          "Mandatory Scope 3 carbon lifecycle estimations.",
          "Board-level representation requirement for safety and diversity compliance.",
          "Verifiable audit trails for supply chain green claims."
        ],
        deepDive: "Auditors are no longer treating ESG statements as soft claims. Every reported metric must trace back to rigorous transactional ledgers, vendor contracts, or raw utility data. Implementing safe ESG auditing methodologies protects company valuations against greenwashing litigation risks and opens access to specialized lower-cost global sustainability funds.",
        summary: "Integrating ESG metric compilation within standard corporate accounting systems is the most reliable way to maintain both legal compliance and investor trust."
      }
    },
    {
      id: "cross-border-tech",
      category: "Corporate Law",
      title: "Cross-Border Mergers in the Tech Sector",
      excerpt: "The complexity of legal and taxation compliance when navigating multi-market international acquisitions in high-growth technology markets.",
      date: "Oct 15, 2024",
      rawDate: "2024-10-15",
      readTime: "6 min read",
      imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwb9MaIp9ASsyrcGUQ9d15uKZkDKPns0Ne7DLp9u7L3ic2vGsHU_XHXj92f4jZAR1c5PjfM1u_28W7cldFIc5dPquuOGxxllQqB72OCTf0fzgq_S7swtlMpg-ie-X6NO0Exp68nEM3M1g814Rn2TzI-hbwWsNY4gBmpU8XPHTJn4WDqD0onPxi6qLk-lzYop5U-g13JOB_vU6jIKEJ3kr9Cm8o0m_mrS_5dYHON9wcCbo4zq6fNUu5QvIKsYQrhaMtzP1JrMrighwy",
      viewCount: 810,
      content: {
        heading: "Evaluating Risk and Synergies in Foreign Tech Acquisitions",
        introduction: "Cross-border tech acquisitions introduce unique difficulties including IP valuation differences, varying localized employee data protection regulations (like GDPR), and permanent establishment risks for remote developers.",
        keyTakeaways: [
          "IP valuation forensic reviews and international trademark registrations.",
          "Dual-territory withholding tax mitigation under double tax avoidance conventions.",
          "Risk modeling for dynamic contractor structures."
        ],
        deepDive: "Multi-market acquisitions fail primarily during the integration stage. Due diligence must look past historical financial registers to evaluate the legal liability landscape of active software licenses. Omega's tech-sector practices perform comprehensive IP security audits, checking source code lineages, patent protection terms, and potential developer dispute histories.",
        summary: "Thorough transaction due diligence remains the only insurance policy against latent IP litigation liabilities and post-deal regulatory actions."
      }
    }
  ];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscribedEmail || !subscribedEmail.includes("@")) {
      onStatusUpdate("Please provide a valid corporate email address.", true);
      return;
    }

    setSubscribing(true);
    setTimeout(() => {
      onStatusUpdate(`Subscription successful! Welcome to The Omega Brief. An activation link was dispatched to ${subscribedEmail}.`, false);
      setSubscribedEmail("");
      setSubscribing(false);
    }, 1200);
  };

  // Filter and Sort implementation
  const filteredArticles = articles.filter(art => {
    if (activeCategory === "All Insights") return true;
    return art.category === activeCategory;
  }).sort((a, b) => {
    if (sortBy === "Latest") {
      return new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime();
    } else {
      return b.viewCount - a.viewCount;
    }
  });

  const categories = ["All Insights", "Taxation", "Audit", "Corporate Law", "Market Trends"];

  return (
    <div className="bg-[#f8f9ff] text-[#121c2a] font-sans">
      
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden bg-white border-b border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="col-span-12 md:col-span-8 space-y-4">
            <span className="inline-block py-1 px-3 bg-[#fed65b] text-[#241a00] font-bold text-[10px] uppercase tracking-widest rounded-sm">
              Knowledge Hub
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#000f22] font-serif max-w-2xl leading-tight">
              Strategic Intelligence Hub
            </h1>
            <p className="text-slate-500 text-xs sm:text-sm max-w-xl leading-relaxed">
              Stay ahead of regulatory shifts, dynamic tax amendments, and global market trends with specialized commentary from Omega's leading risk consultants.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Insight */}
      <section className="py-12 bg-[#f8f9ff]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16">
          {articles.filter(a => a.isFeatured).map(featured => (
            <div 
              key={featured.id}
              className="group relative overflow-hidden bg-white rounded-xl flex flex-col lg:flex-row min-h-[460px] border border-slate-200 shadow-md hover:shadow-xl transition-shadow"
            >
              <div className="lg:w-3/5 relative overflow-hidden h-60 lg:h-auto">
                <img 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                  src={featured.imageUrl}
                  alt={featured.title}
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#000f22]/20 group-hover:bg-[#000f22]/10 transition-colors"></div>
              </div>
              <div className="lg:w-2/5 p-8 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-4">
                  <Star className="h-4 w-4 text-[#735c00] fill-[#735c00]" />
                  <span className="text-[10px] font-extrabold text-[#735c00] uppercase tracking-widest">Featured Insight</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#000f22] font-serif mb-3 leading-snug">
                  {featured.title}
                </h2>
                <p className="text-[#43474d] text-xs leading-relaxed mb-6">
                  {featured.excerpt}
                </p>
                <div className="flex items-center gap-4">
                  <button 
                    onClick={() => setSelectedArticle(featured)}
                    className="bg-[#000f22] text-white hover:text-[#ffe088] px-5 py-2.5 rounded text-xs font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer leading-none"
                  >
                    Read Analysis 
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="text-slate-400 text-xs flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {featured.readTime}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories & Filter */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-slate-100 pb-6">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-xs px-4 py-2 rounded-full font-semibold transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-[#000f22] text-white"
                      : "bg-[#f8f9ff] text-slate-500 hover:bg-slate-100 hover:text-[#000f22]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-2 text-xs text-slate-500 shrink-0">
              <span className="font-bold">Sort by:</span>
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "Latest" | "Most Read")}
                className="bg-transparent border-none font-bold text-[#000f22] focus:ring-0 cursor-pointer p-0 text-xs"
              >
                <option value="Latest">Latest Releases</option>
                <option value="Most Read">Most Viewed</option>
              </select>
            </div>
          </div>

          {/* Article Feed / Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {filteredArticles.length > 0 ? (
              filteredArticles.map((art) => (
                <div 
                  key={art.id}
                  className="bg-white hover:bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transform transition-all duration-300 shadow-sm"
                >
                  <div>
                    <div className="h-44 overflow-hidden relative">
                      <img 
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" 
                        src={art.imageUrl}
                        alt={art.title}
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-3 left-3 bg-[#000f22] text-[#ffe088] px-2.5 py-1 text-[9px] uppercase tracking-widest font-bold rounded">
                        {art.category}
                      </span>
                    </div>

                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-slate-400">
                        <span>{art.date}</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {art.readTime}</span>
                      </div>
                      <h3 className="text-base font-bold text-[#000f22] font-serif leading-snug line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-[#43474d] text-xs leading-relaxed line-clamp-3">
                        {art.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0">
                    <button 
                      onClick={() => setSelectedArticle(art)}
                      className="text-xs font-bold text-[#000f22] hover:text-[#735c00] flex items-center gap-1 group/btn cursor-pointer"
                    >
                      Read Full Article 
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full py-16 text-center text-slate-400 text-xs">
                No matching expert insights available under this category. Please try another segment.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-16 bg-[#f8f9ff]">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16">
          <div className="relative overflow-hidden bg-[#000f22] p-8 sm:p-12 rounded-2xl shadow-xl flex flex-col md:flex-row items-center gap-8 border border-slate-800">
            <div className="flex-1 space-y-3">
              <h3 className="text-xl sm:text-2xl font-bold text-[#ffe088] font-serif">The Omega Brief</h3>
              <p className="text-slate-300 text-xs max-w-md leading-relaxed">
                Exclusive actionable financial intelligence, statutory audit shifts, and dynamic tax code analyses dispatched bi-weekly. Direct strategies for corporate leaders.
              </p>
            </div>

            <div className="w-full md:w-auto md:min-w-[380px] space-y-2">
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2 w-full">
                <input 
                  type="email"
                  required
                  value={subscribedEmail}
                  onChange={(e) => setSubscribedEmail(e.target.value)}
                  placeholder="Professional Email Address"
                  className="flex-1 text-xs text-white bg-white/5 border border-slate-700 focus:outline-none focus:border-[#ffe088] p-3 rounded"
                />
                <button
                  type="submit"
                  disabled={subscribing}
                  className="bg-[#ffe088] text-[#241a00] hover:bg-white px-6 py-2 rounded text-xs font-bold uppercase transition-all whitespace-nowrap cursor-pointer"
                >
                  {subscribing ? "Mapping..." : "Subscribe"}
                </button>
              </form>
              <p className="text-[10px] text-slate-500 leading-normal text-left md:text-right">
                Your credentials are secure. Standard opt-out models apply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Detail Reader overlay model */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#000f22]/85 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl p-8 my-8 relative border border-slate-100 max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setSelectedArticle(null)}
              className="absolute top-4 right-4 p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-450 mb-4 font-mono font-bold text-slate-500">
              <span className="bg-[#eff4ff] text-[#000f22] px-2.5 py-1 uppercase rounded tracking-wider">
                {selectedArticle.category}
              </span>
              <span>•</span>
              <span>{selectedArticle.date}</span>
              <span>•</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {selectedArticle.readTime}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-[#000f22] font-serif mb-6 leading-snug">
              {selectedArticle.content.heading}
            </h2>

            <div className="mb-6 overflow-hidden rounded-xl h-60 border border-slate-200">
              <img 
                src={selectedArticle.imageUrl} 
                alt="Article illustration" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Introduction paragraph */}
            <p className="text-slate-750 text-xs leading-relaxed mb-6 font-semibold bg-slate-50 border-l-4 border-slate-400 p-4 rounded-r-lg">
              {selectedArticle.content.introduction}
            </p>

            {/* Key takeaways list */}
            <div className="mb-6">
              <h4 className="text-xs font-extrabold uppercase text-[#735c00] tracking-wider mb-3">Key Strategic Takeaways</h4>
              <ul className="space-y-3">
                {selectedArticle.content.keyTakeaways.map((take, idx) => (
                  <li key={idx} className="flex gap-2 items-start text-xs text-slate-700 leading-normal">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{take}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deep dive details */}
            <div className="space-y-4 text-slate-650 text-xs leading-relaxed mb-6 pt-4 border-t border-slate-100">
              <p>{selectedArticle.content.deepDive}</p>
              <p className="bg-slate-50 p-4 rounded-lg font-mono text-[11px] leading-relaxed text-[#001308] border border-emerald-500/10">
                <strong>Advisors Annotation:</strong> This publication represents structural strategic opinions. Clients must coordinate with accredited audit desks to verify regional tax requirements before execution.
              </p>
            </div>

            {/* Summary details */}
            <div className="p-4 bg-slate-50 rounded-lg text-slate-700 text-xs italic mb-8 border border-slate-200">
              "{selectedArticle.content.summary}"
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  onStatusUpdate(`Article bookmark saved! Access added on local register.`, false);
                }}
                className="px-5 py-2.5 border border-[#000f22] text-[#000f22] rounded text-xs font-bold hover:bg-slate-50 transition-colors"
                id="btn-bookmark"
              >
                Bookmark Article
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="bg-[#000f22] text-white hover:text-[#ffe088] px-5 py-2.5 rounded text-xs font-bold uppercase transition-all"
              >
                Done Reading
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
