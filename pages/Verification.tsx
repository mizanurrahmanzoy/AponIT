import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  Search,
  ShieldCheck,
  ShieldAlert,
  Calendar,
  GraduationCap,
  Award,
  Printer,
  Camera,
  X,
  CheckCircle,
  Download,
  Mail,
  Star,
} from "lucide-react";
import { verifyCertificate } from "../services/certificateApi";
import { LOGO_CONFIG } from "../App";
import { SIGNATURE_CONFIG } from "../App";
import { Certificate } from "../services/certificateApi";
declare const Html5QrcodeScanner: any;

export default function Verification() {
  const { id } = useParams();
  const [certId, setCertId] = useState(id || "");
  const [result, setResult] = useState<Certificate | null>(null);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const scannerRef = useRef<any>(null);

  useEffect(() => {
    if (id) {
      handleVerify(id);
    }
  }, [id]);

  useEffect(() => {
    if (isScanning) {
      const scanner = new Html5QrcodeScanner(
        "reader",
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
        },
        false,
      );

      scanner.render(
        (decodedText: string) => {
          let extractedId = decodedText;
          if (decodedText.includes("/verify/")) {
            extractedId = decodedText.split("/verify/")[1];
          } else if (decodedText.includes("id=")) {
            extractedId = decodedText.split("id=")[1];
          }

          setCertId(extractedId);
          handleVerify(extractedId);
          setIsScanning(false);
          scanner.clear();
        },
        (error: any) => {
          // quiet error
        },
      );

      scannerRef.current = scanner;
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear();
      }
    };
  }, [isScanning]);

  const handleVerify = async (searchValue: string) => {
    if (!searchValue.trim()) return;

    setLoading(true);

    try {
      const response = await verifyCertificate(searchValue);

      if (response.success) {
        setResult(response.certificate);
      } else {
        setResult(null);
      }

      setSearched(true);
    } catch (error) {
      console.error(error);

      setResult(null);

      setSearched(true);
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="py-16 md:py-24 bg-slate-50 min-h-screen print-container">
      {/* PROFESSIONAL CERTIFICATE PRINT VIEW - A4 LANDSCAPE (STRICT ONE PAGE) */}
      {result && result.status === "Valid" && (
        <div className="certificate-print-view bg-white relative">
          <div className="border-outer"></div>
          <div className="border-inner"></div>

          {/* Logo Section - Top Right */}
          <div className="absolute top-[15mm] right-[25mm] flex items-center gap-2">
            {LOGO_CONFIG.useImage ? (
              <img
                src={LOGO_CONFIG.path}
                alt={LOGO_CONFIG.siteName}
                className="h-12"
              />
            ) : (
              <>
                <div className="bg-indigo-900 p-2 rounded-lg">
                  <ShieldCheck className="text-white w-6 h-6" />
                </div>
                <span className="text-2xl font-bold text-slate-800 tracking-tight">
                  Apon<span className="text-indigo-600">IT</span>
                </span>
              </>
            )}
          </div>
          {/* Center Main Body */}
          <div className="text-center relative z-10 flex flex-col items-center flex-grow pt-[5mm]">
            <h1 className="certificate-title text-5xl text-indigo-950 font-bold mb-1 tracking-widest">
              CERTIFICATE
            </h1>
            <p className="text-lg text-slate-400 uppercase tracking-[0.4em] font-bold mb-6">
              Of Achievement
            </p>

            <p className="certificate-body-font text-lg text-slate-500 mb-2">
              This is to certify that
            </p>
            <h2 className="certificate-font text-7xl font-bold mb-4 text-indigo-700 leading-tight">
              {result.student_name}
            </h2>

            <div className="max-w-4xl mx-auto mb-4">
              <p className="certificate-body-font text-base text-slate-600 leading-relaxed italic mb-4 px-20">
                has successfully demonstrated exceptional proficiency and
                completed all academic requirements for the professional
                certification in
              </p>
              <h3 className="text-3xl font-black text-indigo-950 uppercase tracking-tight border-y-2 border-slate-100 py-3 mb-6">
                {result.course_name}
              </h3>

              <div className="grid grid-cols-3 gap-8 text-slate-500 max-w-2xl mx-auto mb-6">
                <div className="flex flex-col items-center">
                  <span className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 mb-1">
                    Grade
                  </span>
                  <span className="text-xl font-black text-indigo-900">
                    {result.grade}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 mb-1">
                    Verify Code
                  </span>
                  <span className="text-sm font-mono font-bold text-slate-800">
                    {result.registration_no}
                  </span>
                </div>
                <div className="flex flex-col items-center">
                  <span className="text-[9px] font-black uppercase tracking-[0.1em] text-slate-400 mb-1">
                    Issue Date
                  </span>
                  <span className="text-sm font-bold text-slate-800">
                    {result.issue_date}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Section: Authority Sign - QR Code - Student Sign (All on first page bottom) */}
            <div className="mt-auto w-full grid grid-cols-3 items-end px-[20mm] pb-[10mm]">
              {/* Authority Signature - Left */}
              <div className="text-center px-4">
                <div className="mb-3 relative flex flex-col items-center">
                  {SIGNATURE_CONFIG.useImage ? (
                    <img
                      src={SIGNATURE_CONFIG.path}
                      alt="Signature"
                      className="h-13 object-contain mb-[-12px]"
                    />
                  ) : (
                    <div className="certificate-font text-2xl text-slate-800 mb-1 h-8">
                      {SIGNATURE_CONFIG.name}
                    </div>
                  )}
                  <div className="w-full border-b border-indigo-950"></div>
                </div>
                <p className="font-black text-slate-900 text-[10px] uppercase tracking-widest">
                  Authority's Signature
                </p>
                <p className="text-[8px] text-slate-400 font-bold uppercase">
                  Director • Apon IT
                </p>
              </div>

              {/* QR Code - Center */}
              <div className="flex flex-col items-center">
                <div className="bg-white p-1 border border-slate-100 rounded-lg mb-1">
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`${window.location.origin}/#/verify/${result.registration_no}`)}`}
                    className="w-16 h-16"
                    alt="QR"
                  />
                </div>
                <p className="text-[7px] text-slate-400 text-center uppercase tracking-widest font-black">
                  Digital Verification
                </p>
              </div>

              {/* Student Signature - Right */}
              <div className="text-center px-4">
                <div className="mb-3">
                  <div className="h-8"></div> {/* Signature Space */}
                  <div className="w-full border-b border-slate-300"></div>
                </div>
                <p className="font-black text-slate-900 text-[10px] uppercase tracking-widest">
                  Student's Signature
                </p>
                <p className="text-[8px] text-slate-400 font-bold uppercase">
                  Credential Holder
                </p>
              </div>
            </div>
          </div>

          {/* Decorative Corner Elements */}
          <div className="absolute top-[15mm] left-[15mm] text-indigo-50">
            <Star className="w-4 h-4 fill-current" />
          </div>
          <div className="absolute top-[15mm] right-[15mm] text-indigo-50">
            <Star className="w-4 h-4 fill-current" />
          </div>
          <div className="absolute bottom-[15mm] left-[15mm] text-indigo-50">
            <Star className="w-4 h-4 fill-current" />
          </div>
          <div className="absolute bottom-[15mm] right-[15mm] text-indigo-50">
            <Star className="w-4 h-4 fill-current" />
          </div>

          {/* Watermark */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.01] pointer-events-none">
            <ShieldCheck className="w-[100mm] h-[100mm]" />
          </div>
        </div>
      )}

      {/* SCREEN VIEW (Public verification interface) */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 no-print">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center bg-indigo-100 p-4 rounded-3xl mb-6 shadow-sm">
            <ShieldCheck className="w-12 h-12 text-indigo-600" />
          </div>
          <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
            Public Credential Registry
          </h1>
          <p className="text-slate-600 text-blue max-w-lg mx-auto">
            বিশ্বব্যাপী আপন আইটি ইনস্টিটিউট কর্তৃক জারি করা সার্টিফিকেশনের বৈধতা
            যাচাই করুন!
          </p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-xl border border-slate-100 mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -mr-16 -mt-16 opacity-50"></div>

          <div className="flex flex-col md:flex-row gap-4 mb-10 relative z-10 search-section">
            <div className="relative flex-grow">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Enter Registration ID or Scan QR Code"
                className="w-full pl-14 pr-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-2xl focus:border-indigo-500 focus:outline-none font-mono tracking-wider transition-all"
                value={certId}
                onChange={(e) => setCertId(e.target.value.toUpperCase())}
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => handleVerify(certId)}
                disabled={loading}
                className="flex-grow bg-indigo-600 text-white px-8 py-5 rounded-2xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-600/20 active:scale-95"
              >
                {loading ? "Verifying..." : "Verify"}
              </button>
              <button
                onClick={() => setIsScanning(true)}
                className="bg-slate-900 text-white p-5 rounded-2xl hover:bg-slate-800 transition-all flex items-center justify-center"
              >
                <Camera className="w-6 h-6" />
              </button>
            </div>
          </div>

          {isScanning && (
            <div className="mb-10 border-4 border-dashed border-indigo-100 p-4 rounded-3xl relative overflow-hidden bg-indigo-50/30">
              <div
                id="reader"
                className="w-full rounded-2xl overflow-hidden"
              ></div>
              <button
                onClick={() => setIsScanning(false)}
                className="absolute top-6 right-6 bg-red-500 text-white p-2 rounded-full shadow-xl z-20 hover:bg-red-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          )}

          {searched && (
            <div className="animate-in fade-in zoom-in-95 duration-500">
              {result ? (
                <div className="border-t border-slate-100 pt-10">
                  {result.status === "Revoked" && (
                    <div className="mb-10 bg-red-50 border border-red-200 p-6 rounded-3xl flex items-center gap-5 text-red-700">
                      <ShieldAlert className="w-12 h-12 shrink-0 animate-bounce" />
                      <div>
                        <h4 className="font-bold text-xl">
                          Credential Revoked
                        </h4>
                        <p className="text-sm opacity-80">
                          This certificate was officially invalidated by the
                          registrar office.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-col md:flex-row gap-12 items-start">
                    <div className="w-full md:w-1/3">
                      <div className="relative group">
                        <img
                          src={result.photo}
                          alt={result.student_name}
                          className={`w-full aspect-square rounded-[2rem] object-cover shadow-2xl border-4 border-white transition-all duration-700 ${result.status === "Revoked" ? "grayscale opacity-40 scale-95" : "group-hover:scale-[1.02]"}`}
                        />
                        {result.status === "Valid" && (
                          <div className="absolute -bottom-5 -right-5 bg-green-500 text-white p-4 rounded-2xl shadow-2xl border-4 border-white">
                            <ShieldCheck className="w-8 h-8" />
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-8">
                        <span
                          className={`px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest flex items-center gap-2 ${
                            result.status === "Valid"
                              ? "bg-green-100 text-green-700"
                              : "bg-slate-200 text-slate-600"
                          }`}
                        >
                          <div
                            className={`w-2.5 h-2.5 rounded-full ${result.status === "Valid" ? "bg-green-600 animate-pulse" : "bg-slate-600"}`}
                          ></div>
                          {result.status === "Valid"
                            ? "Verified Authentic"
                            : "Inactive"}
                        </span>
                        <span className="text-slate-400 text-sm font-mono font-bold tracking-tighter">
                          {result.registration_no}
                        </span>
                      </div>

                      <h2 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">
                        {result.student_name}
                      </h2>
                      <p className="text-xl text-indigo-600 font-bold mb-10 flex items-center gap-3">
                        <GraduationCap className="w-6 h-6" />
                        {result.course_name}
                      </p>

                      <div className="grid grid-cols-2 gap-6 mb-12">
                        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                          <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">
                            Issue Date
                          </div>
                          <div className="text-slate-800 font-bold flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-indigo-500" />
                            {result.issue_date}
                          </div>
                        </div>
                        <div className="bg-slate-50 p-6 rounded-3xl border border-slate-100">
                          <div className="text-slate-400 text-[10px] font-black uppercase tracking-widest mb-1">
                            Performance
                          </div>
                          <div className="text-slate-800 font-bold flex items-center gap-2">
                            <Award className="w-5 h-5 text-indigo-500" />
                            Grade: {result.grade}
                          </div>
                        </div>
                      </div>

                      {result.status === "Valid" && (
                        <div className="flex flex-wrap gap-4">
                          <button
                            onClick={handleDownloadPDF}
                            className="flex-grow sm:flex-grow-0 flex items-center justify-center gap-3 bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30 active:scale-95"
                          >
                            <Download className="w-6 h-6" />
                            Download PDF Certificate
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-20 border-t border-slate-100">
                  <div className="inline-flex items-center justify-center bg-red-100 p-6 rounded-full mb-8 shadow-sm">
                    <ShieldAlert className="w-14 h-14 text-red-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">
                    Record Not Found
                  </h3>
                  <p className="text-slate-500 mb-10 max-w-md mx-auto">
                    The ID does not match any certificate in our registry.
                  </p>
                  <button
                    onClick={() => {
                      setSearched(false);
                      setCertId("");
                    }}
                    className="bg-slate-100 text-indigo-600 px-8 py-4 rounded-2xl font-black hover:bg-indigo-50 transition-all"
                  >
                    Reset Search
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
