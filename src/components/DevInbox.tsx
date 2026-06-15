import { useState, useEffect } from "react";
import { Mail, X, Check, Trash2, ShieldAlert } from "lucide-react";
import { SimulatedEmail } from "../types";

interface DevInboxProps {
  onVerificationTriggered?: (email: string, code: string) => void;
}

export default function DevInbox({ onVerificationTriggered }: DevInboxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [emails, setEmails] = useState<SimulatedEmail[]>([]);
  const [activeEmailId, setActiveEmailId] = useState<string | null>(null);

  const fetchEmails = async () => {
    try {
      const res = await fetch("/api/dev/emails");
      if (res.ok) {
        const data = await res.json();
        setEmails(data.emails || []);
      }
    } catch (err) {
      console.error("Failed to sync simulated developer inbox", err);
    }
  };

  useEffect(() => {
    // Poll for simulation emails every 4 seconds to catch OTP quickly
    fetchEmails();
    const interval = setInterval(fetchEmails, 4000);
    return () => clearInterval(interval);
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await fetch(`/api/dev/emails/${id}/read`, { method: "POST" });
      fetchEmails();
    } catch (err) {
      console.error(err);
    }
  };

  const clearInbox = async () => {
    try {
      const res = await fetch("/api/dev/clear-emails", { method: "POST" });
      if (res.ok) {
        setEmails([]);
        setActiveEmailId(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleEmailClick = (email: SimulatedEmail) => {
    setActiveEmailId(email.id);
    if (!email.read) {
      markAsRead(email.id);
    }
  };

  const handleVerifyClick = (email: SimulatedEmail) => {
    if (onVerificationTriggered) {
      onVerificationTriggered(email.to, email.code);
      setIsOpen(false);
    }
  };

  const unreadCount = emails.filter((e) => !e.read).length;

  return (
    <>
      {/* Floating Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50 flex items-center gap-2 bg-[#000f22] text-[#ffe088] border border-[#ffe088]/30 px-4 py-3 rounded-xl shadow-2xl hover:scale-105 active:scale-95 transition-all group pointer-events-auto cursor-pointer"
        id="dev-inbox-trigger"
      >
        <div className="relative">
          <Mail className="h-5 w-5 animate-pulse" />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
              {unreadCount}
            </span>
          )}
        </div>
        <span className="text-xs font-semibold tracking-wider font-mono hidden sm:inline text-white">
          DEV SANDBOX INBOX
        </span>
      </button>

      {/* Slide-out Mail Inbox Panel */}
      {isOpen && (
        <div className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-slate-900 border-l border-slate-800 z-50 shadow-2xl flex flex-col font-sans transition-all duration-300">
          {/* Header */}
          <div className="p-4 border-b border-slate-800 bg-[#000f22] flex justify-between items-center">
            <div className="flex items-center gap-2 text-[#ffe088]">
              <Mail className="h-5 w-5" />
              <div>
                <h3 className="font-bold text-sm tracking-wider font-mono text-white">DEVELOPER SANDBOX INBOX</h3>
                <p className="text-[10px] text-slate-400 font-mono">Simulated Audit SMTP Catcher</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {emails.length > 0 && (
                <button
                  onClick={clearInbox}
                  className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-red-400 transition-colors cursor-pointer"
                  title="Clear Inbox"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 hover:bg-slate-800 rounded text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Sandbox Warning Message */}
          <div className="px-4 py-2 bg-amber-950/30 border-b border-amber-800/20 flex gap-2 items-start">
            <ShieldAlert className="h-4 w-4 text-[#ffe088] shrink-0 mt-0.5" />
            <p className="text-[10px] text-amber-200 font-mono leading-relaxed">
              This panel catches and views all verification emails sent by the local Express server. Click the "Activate Account" button inside any mail to bypass typing OTP!
            </p>
          </div>

          {/* Content Pane */}
          {emails.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center items-center text-slate-500 p-8 text-center font-mono text-xs">
              <Mail className="h-8 w-8 text-slate-600 mb-2 opacity-50" />
              <p>Inbox is empty.</p>
              <p className="text-[10px] text-slate-600 mt-1 max-w-[240px]">
                Register a new corporate account to simulate real-time email delivery.
              </p>
            </div>
          ) : (
            <div className="flex-1 flex overflow-hidden">
              {/* Mail list or specific active email detail */}
              {activeEmailId ? (
                // Detailed Reader View
                (() => {
                  const email = emails.find((e) => e.id === activeEmailId);
                  if (!email) {
                    setActiveEmailId(null);
                    return null;
                  }
                  return (
                    <div className="flex-1 flex flex-col bg-slate-950 overflow-y-auto p-4 font-mono">
                      <button
                        onClick={() => setActiveEmailId(null)}
                        className="text-xs text-[#ffe088] mb-4 hover:underline flex items-center gap-1 cursor-pointer"
                      >
                        ← Back to Inbox
                      </button>
                      <div className="border-b border-slate-800 pb-4 mb-4 text-xs text-slate-400 space-y-1">
                        <div>
                          <strong className="text-white">To:</strong> {email.to}
                        </div>
                        <div>
                          <strong className="text-white">Subject:</strong> {email.subject}
                        </div>
                        <div>
                          <strong className="text-white">Date:</strong>{" "}
                          {new Date(email.createdAt).toLocaleString()}
                        </div>
                      </div>

                      {/* Content Render */}
                      <div className="bg-slate-900 border border-slate-800 rounded p-4 text-xs text-slate-300 leading-relaxed whitespace-pre-line mb-6 font-sans">
                        {email.body}
                      </div>

                      {/* Direct Verification CTA Action */}
                      <div className="space-y-3">
                        <button
                          onClick={() => handleVerifyClick(email)}
                          className="w-full bg-[#ffe088] hover:bg-[#ffe088]/90 text-slate-950 font-bold py-2.5 px-4 rounded text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer font-sans"
                        >
                          <Check className="h-4 w-4" />
                          ACTIVATE CLIENT ACCOUNT NOW
                        </button>
                        <p className="text-[9px] text-slate-500 text-center font-mono">
                          Clicking this button fires the verification link, instantly verifying the user's status!
                        </p>
                      </div>
                    </div>
                  );
                })()
              ) : (
                // List View
                <div className="flex-1 overflow-y-auto divide-y divide-slate-800/60">
                  {emails
                    .slice()
                    .reverse()
                    .map((email) => (
                      <div
                        key={email.id}
                        onClick={() => handleEmailClick(email)}
                        className={`p-4 hover:bg-slate-800/40 cursor-pointer transition-colors ${
                          !email.read ? "bg-slate-800/20 border-l-2 border-[#ffe088]" : ""
                        }`}
                      >
                        <div className="flex justify-between items-start mb-1 text-xs">
                          <span className="font-bold text-slate-300 break-all font-mono">
                            {email.to}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            {new Date(email.createdAt).toLocaleTimeString()}
                          </span>
                        </div>
                        <h4 className="text-xs font-semibold text-white mb-2 line-clamp-1">
                          {email.subject}
                        </h4>
                        <div className="bg-slate-900/60 p-2 border border-slate-800 rounded flex justify-between items-center gap-2">
                          <span className="font-mono text-[11px] font-bold text-[#ffe088] tracking-widest pl-1">
                            CODE: {email.code}
                          </span>
                          <span className="text-[9px] font-semibold text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                            Click to auto-verify
                          </span>
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </>
  );
}
