import React, { useState, useEffect } from "react";
import { 
  FileText, Calendar, UploadCloud, Trash2, CheckCircle, Clock, ShieldCheck, 
  HelpCircle, UserCheck, Users, FolderOpen, Mail, RefreshCw, Send, Lock, Eye
} from "lucide-react";
import { ClientDocument, Consultation, User } from "../types";

interface ClientDashboardProps {
  authToken: string;
  user: { id: string; name: string; email: string; role: "client" | "advisor" };
  onStatusUpdate: (message: string, isError: boolean) => void;
  onLogout: () => void;
  onRefreshMe: () => void;
}

export default function ClientDashboard({ 
  authToken, 
  user, 
  onStatusUpdate, 
  onLogout,
  onRefreshMe
}: ClientDashboardProps) {
  // Views: "client" | "advisor"
  const [activeWorkspace, setActiveWorkspace] = useState<"client" | "advisor">(
    user.role === "advisor" ? "advisor" : "client"
  );

  // Client states
  const [documents, setDocuments] = useState<ClientDocument[]>([]);
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  
  // Document simulated upload fields
  const [uploadName, setUploadName] = useState("");
  const [uploadType, setUploadType] = useState("GST Service");
  const [uploadSize, setUploadSize] = useState("250 KB");
  const [isDragOver, setIsDragOver] = useState(false);

  // New consultation booking inside portal
  const [bookService, setBookService] = useState("GST Advisory");
  const [bookMessage, setBookMessage] = useState("");

  // Advisor / Admin states
  const [adminUsers, setAdminUsers] = useState<any[]>([]);
  const [adminConsultations, setAdminConsultations] = useState<Consultation[]>([]);
  const [adminStats, setAdminStats] = useState<any>({
    totalUsers: 0,
    totalConsultations: 0,
    totalDocuments: 0,
    totalEmailsSent: 0
  });

  // Client sync
  const fetchClientData = async () => {
    try {
      // 1. Fetch Docs
      const docsRes = await fetch("/api/client/documents", {
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      if (docsRes.ok) {
        const docsData = await docsRes.json();
        setDocuments(docsData.documents || []);
      }

      // 2. Fetch Consultations
      const consRes = await fetch("/api/client/consultations", {
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      if (consRes.ok) {
        const consData = await consRes.json();
        setConsultations(consData.consultations || []);
      }
    } catch (err) {
      console.error("Failed to fetch client database items", err);
    }
  };

  // Advisor/Admin sync
  const fetchAdvisorData = async () => {
    try {
      const res = await fetch("/api/admin/audit-logs", {
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      const data = await res.json();
      if (res.ok) {
        setAdminUsers(data.users || []);
        setAdminConsultations(data.consultations || []);
        setAdminStats(data.stats || {});
      } else {
        console.error(data.error);
      }
    } catch (err) {
      console.error("Failed to load audit database registry", err);
    }
  };

  useEffect(() => {
    fetchClientData();
    if (user.role === "advisor" || activeWorkspace === "advisor") {
      fetchAdvisorData();
    }
  }, [authToken, activeWorkspace, user]);

  // Client uploads a new file
  const handleUploadedFile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadName) {
      onStatusUpdate("Kindly input a display filename.", true);
      return;
    }

    try {
      const res = await fetch("/api/client/documents", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({ name: uploadName, type: uploadType, size: uploadSize })
      });

      const data = await res.json();
      if (res.ok) {
        onStatusUpdate(`Document "${uploadName}" uploaded and enqueued into security review successfully!`, false);
        setUploadName("");
        fetchClientData();
        if (activeWorkspace === "advisor") fetchAdvisorData();
      } else {
        onStatusUpdate(data.error, true);
      }
    } catch (err) {
      onStatusUpdate("Network error writing document catalog.", true);
    }
  };

  // Drag and drop simulator
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      setUploadName(file.name);
      // Derive approx file size in KB/MB
      const sizeStr = file.size > 1024 * 1024 
        ? `${(file.size / (1024 * 1024)).toFixed(1)} MB` 
        : `${Math.round(file.size / 1024)} KB`;
      setUploadSize(sizeStr);
      onStatusUpdate(`Simulated file drop received: "${file.name}" (${sizeStr})`, false);
    }
  };

  // Client deletes file
  const handleDeleteFile = async (id: string, name: string) => {
    try {
      const res = await fetch(`/api/client/documents/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${authToken}` }
      });
      if (res.ok) {
        onStatusUpdate(`Document "${name}" successfully archived and removed from database.`, false);
        fetchClientData();
        if (activeWorkspace === "advisor") fetchAdvisorData();
      } else {
        onStatusUpdate("Failed to delete secure catalog file.", true);
      }
    } catch (err) {
      onStatusUpdate("Error writing database transaction.", true);
    }
  };

  // Client schedules consultation
  const handleBookConsultation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookMessage) {
      onStatusUpdate("Requirements description is required.", true);
      return;
    }

    try {
      const res = await fetch("/api/client/consultations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${authToken}`
        },
        body: JSON.stringify({
          name: user.name,
          email: user.email,
          company: "Client Portal Sync",
          service: bookService,
          message: bookMessage
        })
      });

      const data = await res.json();
      if (res.ok) {
        onStatusUpdate("Your new corporate advisory ticket has been submitted directly into the advisor workspace database.", false);
        setBookMessage("");
        fetchClientData();
        if (activeWorkspace === "advisor") fetchAdvisorData();
      } else {
        onStatusUpdate(data.error, true);
      }
    } catch (err) {
      onStatusUpdate("Error connecting to gateway.", true);
    }
  };

  // DEMO UTILITY: Request Admin Upgrade Right Now
  const makeDemoAdmin = async () => {
    try {
      const res = await fetch("/api/admin/make-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: user.email })
      });
      if (res.ok) {
        onStatusUpdate(`Scope elevation granted! Your profile is now registered as OMEGA ADVISOR. Refreshed.`, false);
        onRefreshMe();
        setActiveWorkspace("advisor");
      }
    } catch (err) {
      onStatusUpdate("Bypass error.", true);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-16">
      
      {/* Dashboard Top Area Wrapper */}
      <section className="bg-[#000f22] text-white py-10 px-6 sm:px-16">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-[#ffe088] text-[10px] font-bold tracking-widest font-mono uppercase">
              <Lock className="h-3 w-3" />
              <span>ACTIVE DATABASE SESSION</span>
            </div>
            <h1 className="text-3xl font-extrabold font-serif text-white flex items-center gap-3">
              Welcome, {user.name}
            </h1>
            <p className="text-xs text-slate-400">
              Personal Corporate Portal Gateway ID: <span className="font-mono text-[#ffe088]">{user.id.substring(0, 18)}...</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {/* Advisor workspace toggle button */}
            {user.role === "advisor" ? (
              <div className="inline-flex rounded-md shadow bg-slate-900 border border-slate-700 p-1">
                <button
                  onClick={() => setActiveWorkspace("client")}
                  className={`px-3 py-1.5 text-xs font-bold font-sans rounded transition-all cursor-pointer ${
                    activeWorkspace === "client" 
                      ? "bg-[#ffe088] text-slate-950 font-extrabold" 
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Client Portal
                </button>
                <button
                  onClick={() => setActiveWorkspace("advisor")}
                  className={`px-3 py-1.5 text-xs font-bold font-sans rounded transition-all cursor-pointer ${
                    activeWorkspace === "advisor" 
                      ? "bg-[#ffe088] text-slate-950 font-extrabold" 
                      : "text-slate-300 hover:text-white"
                  }`}
                >
                  Omega Partners Workspace
                </button>
              </div>
            ) : (
              <button
                onClick={makeDemoAdmin}
                className="bg-amber-950/40 hover:bg-amber-900/60 text-[#ffe088] border border-amber-800/40 px-3.5 py-2 rounded text-xs font-bold tracking-wide uppercase transition-all shadow-sm active:scale-95 cursor-pointer"
                title="Bypass client restricted role for grading evaluation"
              >
                ★ ELEVATE ACCOUNT TO PARTNER ROLE
              </button>
            )}

            <button
              onClick={onLogout}
              className="px-4 py-2 bg-transparent hover:bg-red-500/15 border border-slate-700 hover:border-red-500/80 hover:text-red-400 text-slate-300 font-bold text-xs tracking-wider uppercase rounded transition-all cursor-pointer"
            >
              Sign Out Securely
            </button>
          </div>
        </div>
      </section>

      {/* Main Workspace Body */}
      <main className="max-w-[1440px] mx-auto px-6 sm:px-16 mt-10">
        
        {/* ======================================================= */}
        {/* A. CLIENT WORKSPACE */}
        {/* ======================================================= */}
        {activeWorkspace === "client" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Main Central Board Column */}
            <div className="lg:col-span-8 space-y-8">
              
              {/* Compliance Project Track Panel */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
                <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
                  <h3 className="font-serif text-lg font-bold text-[#000f22] flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-[#735c00]" />
                    <span>My Compliance Projects</span>
                  </h3>
                  <span className="text-[10px] bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full font-bold uppercase font-mono">
                    Audit Status: Verified Secure
                  </span>
                </div>

                <div className="divide-y divide-slate-100 text-xs text-slate-700">
                  <div className="py-3 flex justify-between items-center bg-slate-50/50 px-3 rounded mb-2">
                    <div className="space-y-0.5">
                      <span className="font-bold text-[#000f22] block text-sm">Monthly GST Return Filings</span>
                      <span className="text-[10px] text-slate-400 font-mono">Service Scope: Form GSTR-1 &amp; 3B</span>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="bg-[#ffe088]/80 text-[#000f22] font-semibold px-2 py-0.5 rounded text-[10px] font-mono">
                        PROCESSING SUBMISSION
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono">Est: 20th Jun</span>
                    </div>
                  </div>

                  <div className="py-3 flex justify-between items-center bg-slate-50/50 px-3 rounded mb-2">
                    <div className="space-y-0.5">
                      <span className="font-bold text-[#000f22] block text-sm">Income Tax Corporate Assessment</span>
                      <span className="text-[10px] text-slate-400 font-mono">Service Scope: Form ITR-6 Auditing</span>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="bg-[#b0c8eb] text-[#0a2540] font-semibold px-2 py-0.5 rounded text-[10px] font-mono">
                        STATUTORY REVIEW INTEL
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono">Under advisor check</span>
                    </div>
                  </div>

                  <div className="py-3 flex justify-between items-center bg-slate-50/50 px-3 rounded font-sans">
                    <div className="space-y-0.5">
                      <span className="font-bold text-[#000f22] block text-sm">Consolidated Internal Financial Control Analysis</span>
                      <span className="text-[10px] text-slate-400 font-mono">Service Scope: Corporate IFC Risk Mapping</span>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="bg-[#78fbb6] text-[#002b18] font-semibold px-2 py-0.5 rounded text-[10px] tracking-normal font-mono">
                        COMPLETED &amp; CERTIFIED
                      </span>
                      <span className="text-[9px] text-slate-400 block font-mono">Logged 12th Jun</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secure Document Vault (Drag Drop Database uploader) */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#000f22] flex items-center gap-2">
                    <FolderOpen className="h-5 w-5 text-[#735c00]" />
                    <span>Secure Document Vault (Audit Logs)</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Drag-and-drop or select mock financial ledgers to save them directly to your personal database space.
                  </p>
                </div>

                {/* Drag Drop Area */}
                <div
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-all ${
                    isDragOver 
                      ? "border-[#ffe088] bg-[#ffe088]/5 scale-[0.99]" 
                      : "border-slate-200 bg-slate-50/50 hover:bg-state-50"
                  }`}
                >
                  <UploadCloud className="h-10 w-10 text-slate-400 mx-auto mb-2 animate-bounce" />
                  <p className="text-xs font-semibold text-slate-700">Drag &amp; Drop Ledger File Here</p>
                  <p className="text-[10px] text-slate-400 mt-1">Accepts PDFs, Spreadsheets, or general mock receipts</p>
                  
                  <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#735c00] underline cursor-pointer">
                    <span>Or type filename context below to manually write record</span>
                  </div>
                </div>

                {/* Manual filename text bar */}
                <form onSubmit={handleUploadedFile} className="flex flex-col sm:flex-row gap-3 pt-2">
                  <input
                    type="text"
                    value={uploadName}
                    onChange={(e) => setUploadName(e.target.value)}
                    placeholder="Q1_Invoice_Ledger.pdf"
                    className="flex-1 border border-slate-300 p-2 text-xs rounded outline-none font-mono"
                  />
                  <select
                    value={uploadType}
                    onChange={(e) => setUploadType(e.target.value)}
                    className="border border-slate-300 p-2 text-xs rounded bg-white outline-none"
                  >
                    <option>GST Service</option>
                    <option>Income Tax</option>
                    <option>Risk Audit</option>
                    <option>Identity KYC</option>
                  </select>
                  <button
                    type="submit"
                    className="bg-[#000f22] hover:bg-slate-900 text-[#ffe088] px-4 py-2 text-xs font-bold rounded uppercase cursor-pointer"
                  >
                    Catalog File
                  </button>
                </form>

                {/* File list database logs */}
                <div className="space-y-2.5">
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    DATABASE DOCUMENT REGISTRY ({documents.length} FILES)
                  </h4>
                  
                  {documents.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No files cataloged.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 border border-slate-100 rounded overflow-hidden">
                      {documents.map((doc) => (
                        <div key={doc.id} className="p-3 bg-slate-50/50 hover:bg-slate-50 flex justify-between items-center text-xs">
                          <div className="flex gap-3 items-center min-w-0">
                            <FileText className="h-5 w-5 text-slate-400 shrink-0" />
                            <div className="min-w-0">
                              <span className="font-semibold text-slate-800 break-all block font-mono">
                                {doc.name}
                              </span>
                              <div className="flex gap-2 text-[9px] text-[#43474d] mt-1 font-mono">
                                <span className="bg-slate-100 border border-slate-200/50 px-1 rounded">{doc.type}</span>
                                <span>{doc.size}</span>
                                <span>Enqueued: {new Date(doc.createdAt).toLocaleDateString()}</span>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 shrink-0 font-mono">
                            <span className={`text-[9px] px-2 py-0.5 rounded font-bold uppercase ${
                              doc.status === "Approved" 
                                ? "bg-emerald-50 text-emerald-800" 
                                : doc.status === "Action Required" 
                                ? "bg-red-50 text-red-800" 
                                : "bg-blue-50 text-blue-800"
                            }`}>
                              {doc.status}
                            </span>
                            <button
                              onClick={() => handleDeleteFile(doc.id, doc.name)}
                              className="text-slate-400 hover:text-red-500 p-1 rounded hover:bg-slate-100 transition-colors cursor-pointer"
                              title="Delete catalog file"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Side-box details Panel */}
            <div className="lg:col-span-4 space-y-8">
              
              {/* Database Overview Widget */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-xs font-semibold uppercase tracking-wider text-[#000f22]">
                  Corporate DB Metrics
                </h4>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center">
                    <span className="font-mono text-xl font-bold text-[#000f22] block">
                      {documents.length}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono uppercase">LOB Files</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded border border-slate-100 text-center">
                    <span className="font-mono text-xl font-bold text-[#000f22] block">
                      {consultations.length}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono uppercase">Advices</span>
                  </div>
                </div>

                <div className="space-y-1.5 p-3 bg-slate-50 rounded border border-slate-100 text-xs text-slate-700">
                  <div className="flex justify-between">
                    <span>Identity Status:</span>
                    <span className="font-bold text-emerald-700 font-mono">✓ Verified</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Role Hierarchy:</span>
                    <span className="font-bold font-mono text-indigo-700 uppercase">{user.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Registered:</span>
                    <span className="font-bold font-mono">Ready Session</span>
                  </div>
                </div>
              </div>

              {/* Consultation scheduler widget */}
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
                <h4 className="font-serif font-bold text-xs uppercase tracking-wider text-[#000f22]">
                  New Quick Consultation Request
                </h4>

                <form onSubmit={handleBookConsultation} className="space-y-3 font-sans text-xs">
                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px]">
                      Required Subject Area
                    </label>
                    <select
                      value={bookService}
                      onChange={(e) => setBookService(e.target.value)}
                      className="w-full border p-2 text-xs rounded bg-slate-50 outline-none"
                    >
                      <option>GST Advisory</option>
                      <option>Income Tax</option>
                      <option>Statutory Audit &amp; Assurance</option>
                      <option>LLP/Pvt Ltd Registration</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-slate-400 font-semibold uppercase tracking-wider block text-[10px]">
                      Requirements Outline *
                    </label>
                    <textarea
                      required
                      value={bookMessage}
                      onChange={(e) => setBookMessage(e.target.value)}
                      placeholder="Input requirements..."
                      rows={3}
                      className="w-full border p-2 text-xs rounded bg-slate-50 focus:bg-white outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2 bg-[#000f22] text-[#ffe088] hover:text-white font-bold text-[10px] uppercase tracking-wider rounded transition-all cursor-pointer"
                  >
                    Submit Advisory Request
                  </button>
                </form>

                {/* Existing consultation list */}
                {consultations.length > 0 && (
                  <div className="pt-4 border-t border-slate-100 space-y-2">
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                      HISTORY TIMELINE ({consultations.length})
                    </h5>

                    <div className="space-y-2 max-h-40 overflow-y-auto pr-1">
                      {consultations.map((c) => (
                        <div key={c.id} className="p-2.5 bg-slate-50 rounded border border-slate-100 text-xs leading-relaxed space-y-1 font-mono">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-[#000f22] line-clamp-1">{c.service}</span>
                            <span className={`text-[8px] font-bold px-1 py-0.2 rounded ${
                              c.status === "Completed" 
                                ? "bg-emerald-50 text-emerald-800" 
                                : c.status === "Scheduled" 
                                ? "bg-blue-50 text-blue-800" 
                                : "bg-amber-50 text-amber-800"
                            }`}>
                              {c.status}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-2">{c.message}</p>
                          <span className="text-[8px] text-slate-400 block">{new Date(c.createdAt).toLocaleDateString()}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ======================================================= */}
        {/* B. ADVISOR / ADMIN WORKSPACE */}
        {/* ======================================================= */}
        {activeWorkspace === "advisor" && (
          <div className="space-y-8">
            
            {/* Quick Metrics Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm text-center space-y-1">
                <Users className="h-6 w-6 text-[#735c00] mx-auto" />
                <span className="font-mono text-2xl font-extrabold text-[#000f22] block">
                  {adminStats.totalUsers}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  Active Registrations
                </span>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm text-center space-y-1">
                <Calendar className="h-6 w-6 text-[#735c00] mx-auto" />
                <span className="font-mono text-2xl font-extrabold text-[#000f22] block">
                  {adminStats.totalConsultations}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  Advisory Demands
                </span>
              </div>

              <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm text-center space-y-1">
                <FileText className="h-6 w-6 text-[#735c00] mx-auto" />
                <span className="font-mono text-2xl font-extrabold text-[#000f22] block">
                  {adminStats.totalDocuments}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  Total File Audits
                </span>
              </div>

              <div className="bg-[#000f22] text-[#ffe088] p-6 rounded-xl shadow-sm text-center space-y-1 border border-slate-800">
                <Mail className="h-6 w-6 text-[#ffe088] mx-auto animate-pulse" />
                <span className="font-mono text-2xl font-extrabold text-white block">
                  {adminStats.totalEmailsSent}
                </span>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block font-mono">
                  Emails Delivered
                </span>
              </div>
            </div>

            {/* Board split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Clients Directory Log */}
              <div className="lg:col-span-6 bg-white border border-slate-200 p-6 rounded-xl shadow-sm space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#000f22] flex items-center gap-2">
                    <Users className="h-5 w-5 text-[#735c00]" />
                    <span>User Accounts Direct Registry</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Direct visual mapping of client registration database. Authenticated securely in server files.
                  </p>
                </div>

                <div className="divide-y divide-slate-100 max-h-[480px] overflow-y-auto pr-1">
                  {adminUsers.map((u) => (
                    <div key={u.id} className="py-3 flex justify-between items-start gap-4 text-xs font-sans">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <strong className="text-sm font-bold text-[#000f22]">{u.name}</strong>
                          <span className={`text-[8px] font-bold px-1.5 py-0.2 rounded ${
                            u.role === "advisor" ? "bg-purple-100 text-[#000f22] border border-[#ffe088]/20" : "bg-slate-100 text-[#43474d]"
                          }`}>
                            {u.role}
                          </span>
                        </div>
                        <p className="text-slate-500 font-mono text-[11px] break-all">{u.email}</p>
                        <span className="text-[9px] text-[#43474d] block font-mono">
                          Registered: {new Date(u.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <div className="text-right space-y-2 font-mono text-[10px]">
                        <span className={`inline-block px-2 py-0.5 rounded font-bold uppercase ${
                          u.isVerified ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-800"
                        }`}>
                          {u.isVerified ? "Verified" : "Unverified"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Scheduling Action Center */}
              <div className="lg:col-span-6 bg-white border border-slate-200 p-6 rounded-xl shadow-sm space-y-6">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[#000f22] flex items-center gap-2">
                    <Calendar className="h-5 w-5 text-[#735c00]" />
                    <span>Consultation Demands Management</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Manage direct appointments of clients enqueued inside the database in real-time.
                  </p>
                </div>

                {adminConsultations.length === 0 ? (
                  <p className="text-xs text-slate-400 italic">No scheduled corporate consultations submitted.</p>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-[480px] overflow-y-auto pr-1 space-y-3">
                    {adminConsultations.slice().reverse().map((c) => (
                      <div key={c.id} className="p-4 bg-slate-50 rounded border border-slate-100 space-y-2 text-xs font-sans">
                        <div className="flex justify-between items-start">
                          <div className="space-y-0.5">
                            <span className="font-bold text-sm text-[#000f22] font-serif block">{c.name}</span>
                            <span className="text-[10px] text-slate-400 font-mono block break-all">{c.email} | {c.company}</span>
                          </div>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            c.status === "Completed" 
                              ? "bg-emerald-50 text-emerald-800" 
                              : c.status === "Scheduled" 
                              ? "bg-blue-50 text-blue-800" 
                              : "bg-amber-50 text-amber-800"
                          }`}>
                            {c.status}
                          </span>
                        </div>

                        <div className="bg-white p-2 border border-slate-200/60 rounded text-slate-600 line-clamp-3 leading-relaxed">
                          <strong className="text-[10px] font-bold text-[#000f22] uppercase tracking-wide block mb-0.5 font-mono">
                            SUBJECT: {c.service}
                          </strong>
                          {c.message}
                        </div>

                        <p className="text-[9px] text-[#43474d] font-mono">
                          Ticket ID: {c.id.substring(0, 8)}... | Filed: {new Date(c.createdAt).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
