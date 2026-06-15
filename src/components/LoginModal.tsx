import React, { useState } from "react";
import { X, Lock, Mail, User, ShieldCheck, ArrowRight, Eye, EyeOff } from "lucide-react";

interface LoginModalProps {
  onClose: () => void;
  onLoginSuccess: (token: string, user: { id: string; name: string; email: string; role: "client" | "advisor" }) => void;
  initialVerificationEmail?: string;
}

export default function LoginModal({ onClose, onLoginSuccess, initialVerificationEmail }: LoginModalProps) {
  // Modes: "login" | "register" | "verify"
  const [authMode, setAuthMode] = useState<"login" | "register" | "verify">(
    initialVerificationEmail ? "verify" : "login"
  );
  
  // Form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState(initialVerificationEmail || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"client" | "advisor">("client");
  const [verifyCode, setVerifyCode] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  // UX states
  const [loading, setLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const [successStatus, setSuccessStatus] = useState<string | null>(null);

  const resetMessages = () => {
    setErrorStatus(null);
    setSuccessStatus(null);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;

    setLoading(true);
    resetMessages();

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), password })
      });

      const data = await res.json();

      if (!res.ok) {
        if (data.requiresVerification) {
          // Send user direct to verification state
          setEmail(data.email);
          setAuthMode("verify");
          setErrorStatus("Your account has not been verified yet. Please check the Developer Inbox for your verification code.");
        } else {
          setErrorStatus(data.error || "Failed to authenticate client session.");
        }
      } else {
        onLoginSuccess(data.token, data.user);
        onClose();
      }
    } catch (err) {
      setErrorStatus("Network error connecting to database.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) return;

    setLoading(true);
    resetMessages();

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password, role })
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorStatus(data.error || "Failed to register account.");
      } else {
        setSuccessStatus("Registration successful! Action required: Access the 'Dev Sandbox Inbox' at the bottom right of your screen to bypass or view your verification code.");
        setEmail(data.email);
        setTimeout(() => {
          setAuthMode("verify");
          resetMessages();
        }, 1500);
      }
    } catch (err) {
      setErrorStatus("Network error writing database records.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !verifyCode) return;

    setLoading(true);
    resetMessages();

    try {
      const res = await fetch("/api/auth/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), code: verifyCode.trim() })
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorStatus(data.error || "Invalid verification code.");
      } else {
        setSuccessStatus("Account successfully verified! Redirecting to credentials gateway...");
        setTimeout(() => {
          setAuthMode("login");
          setVerifyCode("");
          resetMessages();
        }, 2000);
      }
    } catch (err) {
      setErrorStatus("Error writing audit database state.");
    } finally {
      setLoading(false);
    }
  };

  const handleResendCode = async () => {
    if (!email) return;

    setLoading(true);
    resetMessages();

    try {
      const res = await fetch("/api/auth/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim() })
      });

      const data = await res.json();

      if (res.ok) {
        setSuccessStatus("A newly generated verification email has been delivered to your simulated developer box.");
      } else {
        setErrorStatus(data.error || "Failed to resend code.");
      }
    } catch (err) {
      setErrorStatus("Error triggering email dispatcher.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      <div className="relative w-full max-w-md bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden text-slate-800">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-all cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Modal Branding Header */}
        <div className="p-6 bg-[#000f22] text-white">
          <div className="flex items-center gap-2 mb-2 text-[#ffe088]">
            <ShieldCheck className="h-5 w-5" />
            <span className="text-[10px] font-bold tracking-widest uppercase font-mono">SECURE AUDIT PORTAL</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight font-serif">
            {authMode === "login" && "Consolidated Credentials"}
            {authMode === "register" && "Partner Registration"}
            {authMode === "verify" && "Authentication Verification"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {authMode === "login" && "Access your personal tax, audit, and billing profiles"}
            {authMode === "register" && "Register a secure client profile to view financial services"}
            {authMode === "verify" && "Enter code generated securely in your Sandbox Catcher"}
          </p>
        </div>

        {/* Form Content */}
        <div className="p-6">
          {errorStatus && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-800 rounded text-xs leading-relaxed font-sans">
              <strong>Error:</strong> {errorStatus}
            </div>
          )}

          {successStatus && (
            <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-xs leading-relaxed font-sans">
              <strong>Success:</strong> {successStatus}
            </div>
          )}

          {/* 1. LOGIN MODE */}
          {authMode === "login" && (
            <form onSubmit={handleLoginSubmit} className="space-y-4 font-sans">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] text-sm bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between items-center">
                  <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                    Secure Password
                  </label>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-10 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] text-sm bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-[#000f22] hover:bg-slate-900 text-white hover:text-[#ffe088] font-semibold text-sm rounded shadow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? "Authenticating session..." : "AUTHENTICATE GATEWAY"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 pt-4 border-t border-slate-100 text-center text-xs">
                <span className="text-slate-500">New corporate client? </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("register");
                    resetMessages();
                  }}
                  className="font-bold text-[#735c00] hover:underline cursor-pointer"
                >
                  Create Secure Profile
                </button>
              </div>
            </form>
          )}

          {/* 2. REGISTER MODE */}
          {authMode === "register" && (
            <form onSubmit={handleRegisterSubmit} className="space-y-4 font-sans">
              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Legal Name
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ankit Shah"
                    className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] text-sm bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] text-sm bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                  Secure Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full pl-9 pr-10 py-2 border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] text-sm bg-slate-50 focus:bg-white transition-all outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Secret/Hidden role option for testing advisor workspace */}
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                <span className="text-slate-500 font-bold">Profile Scope:</span>
                <div className="flex gap-4">
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      checked={role === "client"}
                      onChange={() => setRole("client")}
                      className="text-[#000f22] focus:ring-[#000f22]"
                    />
                    <span>Standard Client</span>
                  </label>
                  <label className="flex items-center gap-1 cursor-pointer">
                    <input
                      type="radio"
                      checked={role === "advisor"}
                      onChange={() => setRole("advisor")}
                      className="text-[#000f22] focus:ring-[#000f22]"
                    />
                    <span className="font-bold text-[#735c00]">Advisor/Admin</span>
                  </label>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-2.5 bg-[#000f22] hover:bg-slate-900 text-white hover:text-[#ffe088] font-semibold text-sm rounded shadow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-4"
              >
                {loading ? "Writing database files..." : "INITIALIZE SECURE PROFILE"}
                <ArrowRight className="h-4 w-4" />
              </button>

              <div className="mt-4 pt-4 border-t border-slate-100 text-center text-xs">
                <span className="text-slate-500">Already registered? </span>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    resetMessages();
                  }}
                  className="font-bold text-[#735c00] hover:underline cursor-pointer"
                >
                  Gateway Credentials
                </button>
              </div>
            </form>
          )}

          {/* 3. VERIFY MODE */}
          {authMode === "verify" && (
            <form onSubmit={handleVerifySubmit} className="space-y-4">
              <div className="p-3 bg-amber-50 text-amber-900 border border-amber-200 rounded text-xs flex flex-col gap-1 inline-block text-left text-sm font-sans line-relaxed">
                <strong>Simulated Security Code Required</strong>
                <span>We sent a 6-digit verification code. Please check the <strong>Dev Sandbox Inbox</strong> in the bottom-right corner. You can click <strong>ACTIVATE CLIENT ACCOUNT NOW</strong> or parse the code manually.</span>
              </div>

              <div className="space-y-1 font-sans">
                <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block text-center">
                  6-Digit Master Activation Code
                </label>
                <input
                  type="text"
                  required
                  maxLength={6}
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value.replace(/\D/g, ""))}
                  placeholder="CODE (e.g. 524103)"
                  className="w-full text-center py-3 tracking-[0.4em] font-mono font-bold text-lg border border-slate-300 rounded focus:ring-1 focus:ring-[#000f22] focus:border-[#000f22] bg-slate-50 focus:bg-white transition-all outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading || verifyCode.length < 6}
                className="w-full py-2.5 bg-[#000f22] hover:bg-slate-900 text-white hover:text-[#ffe088] font-semibold text-sm rounded shadow transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans"
              >
                {loading ? "Writing verification states..." : "VERIFY AND ACTIVATE"}
              </button>

              <div className="flex justify-between items-center text-xs font-sans mt-4 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={handleResendCode}
                  disabled={loading}
                  className="text-slate-500 hover:text-slate-800 font-semibold cursor-pointer"
                >
                  Resend Verification OTP
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode("login");
                    resetMessages();
                  }}
                  className="font-bold text-[#735c00] hover:underline cursor-pointer"
                >
                  Return to Login
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
