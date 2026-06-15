import { useState, useEffect } from "react";
import HomeExpertise from "./components/HomeExpertise";
import LeaderProfile from "./components/LeaderProfile";
import KnowledgeHub from "./components/KnowledgeHub";
import ClientDashboard from "./components/ClientDashboard";
import Advisory from "./components/Advisory";
import Insights from "./components/Insights";
import LoginModal from "./components/LoginModal";
import DevInbox from "./components/DevInbox";
import { ShieldCheck, Mail, UserCheck, AlertCircle, Sparkles, LogOut, CheckCircle2 } from "lucide-react";

export default function App() {
  // Navigation states: "expertise" | "taxation" | "audit" | "advisory" | "insights" | "dashboard"
  const [activeTab, setActiveTab ] = useState<"expertise" | "taxation" | "audit" | "advisory" | "insights" | "dashboard">("expertise");
  
  // Auth states
  const [authToken, setAuthToken] = useState<string | null>(localStorage.getItem("omega-portal-token"));
  const [currentUser, setCurrentUser] = useState<{ id: string; name: string; email: string; role: "client" | "advisor" } | null>(null);
  
  // UI States
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [initialVerifyEmail, setInitialVerifyEmail] = useState<string | undefined>(undefined);
  
  // Status banner / Toast states
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);
  const [bannerIsError, setBannerIsError] = useState(false);

  // Trigger temporary floating toast
  const triggerBanner = (message: string, isError = false) => {
    setBannerMessage(message);
    setBannerIsError(isError);
    setTimeout(() => {
      setBannerMessage(null);
    }, 6000);
  };

  // Validate active login session on mount
  const validateSession = async (token: string) => {
    try {
      const res = await fetch("/api/auth/me", {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setCurrentUser(data.user);
        triggerBanner(`Session authenticated securely. Welcome back, ${data.user.name}!`);
      } else {
        // Purge invalid credentials
        localStorage.removeItem("omega-portal-token");
        setAuthToken(null);
        setCurrentUser(null);
      }
    } catch (err) {
      console.error("Communication failure validating corporate session schema", err);
    }
  };

  useEffect(() => {
    if (authToken) {
      validateSession(authToken);
    }

    // Capture verification links dynamically from query endpoints (simulation links)
    const params = new URLSearchParams(window.location.search);
    const verifyEmail = params.get("verify-email");
    const verifyCode = params.get("code");
    
    if (verifyEmail && verifyCode) {
      // Prompt direct verification modal overlay
      setInitialVerifyEmail(verifyEmail);
      setShowLoginModal(true);
      triggerBanner(`Security activation request found for ${verifyEmail}. Enter the code provided.`, false);
      
      // Clean query trails from URL
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [authToken]);

  const handleLoginSuccess = (token: string, user: { id: string; name: string; email: string; role: "client" | "advisor" }) => {
    localStorage.setItem("omega-portal-token", token);
    setAuthToken(token);
    setCurrentUser(user);
    setActiveTab("dashboard");
    triggerBanner(`Corporate Gateway Session established successfully. Welcome, ${user.name}!`);
  };

  const handleLogout = async () => {
    if (!authToken) return;
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        headers: { "Authorization": `Bearer ${authToken}` }
      });
    } catch (err) {
      console.error(err);
    }
    localStorage.removeItem("omega-portal-token");
    setAuthToken(null);
    setCurrentUser(null);
    setActiveTab("expertise");
    triggerBanner("Authenticated session destroyed. You have signed out securely.");
  };

  // Auto handle Dev Inbox verified hook click (OTP click event)
  const handleDevVerifyTriggered = async (email: string, code: string) => {
    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code })
      });
      const data = await res.json();
      if (res.ok) {
        triggerBanner(`Success: Verified ${email} via mock email link! You can now sign in.`, false);
        setInitialVerifyEmail(email);
        setShowLoginModal(true);
      } else {
        triggerBanner(data.error || "Bypass verification failed.", true);
      }
    } catch (err) {
      triggerBanner("Error handling verification link.", true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff] text-[#121c2a]">
      {/* Dynamic Banner Notification */}
      {bannerMessage && (
        <div
          className={`fixed top-24 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-lg p-4 rounded-xl border shadow-2xl flex gap-3 items-start transition-all duration-300 font-sans ${
            bannerIsError
              ? "bg-red-50 border-red-200 text-red-800"
              : "bg-emerald-50 border-emerald-200 text-emerald-800"
          }`}
        >
          {bannerIsError ? (
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
          )}
          <div className="flex-1 text-xs leading-relaxed">
            <span className="font-bold block mb-0.5">
              {bannerIsError ? "Security Advisory" : "System Notification"}
            </span>
            {bannerMessage}
          </div>
          <button
            onClick={() => setBannerMessage(null)}
            className="text-slate-400 hover:text-slate-700 text-xs font-bold font-mono px-1 rounded hover:bg-slate-200/50"
          >
            ✕
          </button>
        </div>
      )}

      {/* Navigation Header */}
      <header className="fixed w-full top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200/60 shadow-sm h-20">
        <div className="flex justify-between items-center max-w-[1440px] mx-auto px-6 sm:px-16 h-full font-sans">
          
          {/* Logo Brand */}
          <div
            onClick={() => setActiveTab("expertise")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <ShieldCheck className="h-5 w-5 text-[#735c00]" />
            <span className="font-bold text-sm tracking-tight text-[#000f22] font-serif group-hover:text-[#735c00] transition-colors">
              Omega International Consultants
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-bold tracking-wider uppercase">
            <button
              onClick={() => setActiveTab("expertise")}
              className={`transition-colors duration-300 cursor-pointer ${
                activeTab === "expertise" ? "text-[#735c00]" : "text-slate-500 hover:text-[#000f22]"
              }`}
            >
              Expertise
            </button>
            <button
              onClick={() => setActiveTab("taxation")}
              className={`transition-colors duration-300 cursor-pointer ${
                activeTab === "taxation" ? "text-[#735c00]" : "text-slate-500 hover:text-[#000f22]"
              }`}
            >
              Taxation
            </button>
            <button
              onClick={() => setActiveTab("audit")}
              className={`transition-colors duration-300 cursor-pointer ${
                activeTab === "audit" ? "text-[#735c00]" : "text-slate-500 hover:text-[#000f22]"
              }`}
            >
              Audits
            </button>
            <button
              onClick={() => setActiveTab("advisory")}
              className={`transition-colors duration-300 cursor-pointer ${
                activeTab === "advisory" ? "text-[#735c00]" : "text-slate-500 hover:text-[#000f22]"
              }`}
            >
              Advisory
            </button>
            <button
              onClick={() => setActiveTab("insights")}
              className={`transition-colors duration-300 cursor-pointer ${
                activeTab === "insights" ? "text-[#735c00]" : "text-slate-500 hover:text-[#000f22]"
              }`}
            >
              Insights
            </button>
          </nav>

          {/* Action Call to action Buttons */}
          <div className="flex items-center gap-3">
            {currentUser ? (
              <div className="flex items-center gap-1.5 bg-slate-150 rounded-full border border-slate-200 p-1">
                <button
                  onClick={() => setActiveTab("dashboard")}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeTab === "dashboard"
                      ? "bg-[#000f22] text-white"
                      : "text-slate-600 hover:text-[#000f22]"
                  }`}
                >
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>My Portal</span>
                </button>
                <button
                  onClick={handleLogout}
                  className="p-1.5 text-slate-500 hover:text-red-500 rounded-full hover:bg-red-50 transition-colors cursor-pointer"
                  title="Sign out of portal"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setInitialVerifyEmail(undefined);
                  setShowLoginModal(true);
                }}
                className="bg-[#000f22] text-white hover:text-[#ffe088] px-5 py-2.5 rounded font-bold text-xs uppercase tracking-wider transition-all shadow shadow-[#000f22]/10 hover:shadow-lg active:scale-95 cursor-pointer border border-[#ffe088]/10"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Client Content Container */}
      <main className="flex-1 mt-20">
        {activeTab === "expertise" && (
          <HomeExpertise
            onTriggerConsultation={() => {
              if (currentUser) {
                setActiveTab("dashboard");
              } else {
                setShowLoginModal(true);
              }
            }}
            onNavigateToSection={(sec) => {
              if (sec === "insights") {
                setActiveTab("insights");
              }
            }}
          />
        )}

        {activeTab === "taxation" && (
          <LeaderProfile
            onTriggerConsultation={() => {
              if (currentUser) {
                setActiveTab("dashboard");
              } else {
                setShowLoginModal(true);
              }
            }}
          />
        )}

        {activeTab === "audit" && (
          <KnowledgeHub
            authToken={authToken}
            onStatusUpdate={(msg, isErr) => triggerBanner(msg, isErr)}
          />
        )}

        {activeTab === "advisory" && (
          <Advisory
            authToken={authToken}
            onStatusUpdate={(msg, isErr) => triggerBanner(msg, isErr)}
            onTriggerConsultation={(serviceName) => {
              if (currentUser) {
                setActiveTab("dashboard");
              } else {
                setInitialVerifyEmail(undefined);
                setShowLoginModal(true);
              }
            }}
          />
        )}

        {activeTab === "insights" && (
          <Insights
            onStatusUpdate={(msg, isErr) => triggerBanner(msg, isErr)}
          />
        )}

        {activeTab === "dashboard" && currentUser && authToken ? (
          <ClientDashboard
            authToken={authToken}
            user={currentUser}
            onStatusUpdate={(msg, isErr) => triggerBanner(msg, isErr)}
            onLogout={handleLogout}
            onRefreshMe={() => {
              if (authToken) {
                validateSession(authToken);
              }
            }}
          />
        ) : activeTab === "dashboard" ? (
          <div className="flex-1 flex flex-col justify-center items-center py-24 text-center font-sans space-y-4 max-w-sm mx-auto">
            <AlertCircle className="h-10 w-10 text-slate-400" />
            <h3 className="text-lg font-bold text-[#000f22] font-serif">Credentials Required</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Kindly authentic yourself at the secure credentials gateway to access personal document vaults, active files status, and advisory histories.
            </p>
            <button
              onClick={() => setShowLoginModal(true)}
              className="bg-[#000f22] text-white px-6 py-2.5 rounded text-xs font-bold uppercase cursor-pointer hover:scale-102 transition-transform"
            >
              Sign In To Portal
            </button>
          </div>
        ) : null}
      </main>

      {/* Corporate footer */}
      <footer className="bg-[#000f22] text-white py-12 border-t border-slate-800">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 text-xs font-sans">
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2 text-[#ffe088]">
              <ShieldCheck className="h-5 w-5" />
              <span className="font-bold text-sm tracking-tight text-white font-serif">
                Omega International Consultants Pvt Ltd
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed max-w-sm">
              Premier international corporate consultants specializing in multi-city taxation, statutory risk assurance, and compliance audits for the modern enterprise.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h4 className="font-bold text-slate-300 font-mono text-[10px] tracking-wider uppercase">Practices</h4>
            <ul className="space-y-1.5 text-slate-400">
              <li className="hover:text-[#ffe088] transition-colors cursor-pointer">Corporate Central Tax</li>
              <li className="hover:text-[#ffe088] transition-colors cursor-pointer">GST Filing Operations</li>
              <li className="hover:text-[#ffe088] transition-colors cursor-pointer">Statutory Audits</li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-bold text-slate-300 font-mono text-[10px] tracking-wider uppercase">Ethics</h4>
            <p className="text-slate-450 leading-relaxed text-slate-400">
              Licensed corporate auditors active across PAN India directories. Compliant with ICAI ethical charters.
            </p>
            <p className="text-slate-500 text-[10px] pt-2 font-mono">
              © 2026 Omega International Consultants Pvt Ltd. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Login Credentials overlay modal */}
      {showLoginModal && (
        <LoginModal
          initialVerificationEmail={initialVerifyEmail}
          onClose={() => {
            setShowLoginModal(false);
            setInitialVerifyEmail(undefined);
          }}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {/* Floating Developer Sandbox Catcher */}
      <DevInbox onVerificationTriggered={handleDevVerifyTriggered} />
    </div>
  );
}
