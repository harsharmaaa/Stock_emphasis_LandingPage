import Link from "next/link";
import { CheckCircle2, ArrowLeft, ShieldCheck, PhoneCall, Sparkles } from "lucide-react";

interface ThankYouViewProps {
  badgeText: string;
  headline: string;
  description: string;
}

/**
 * Shared Thank You view rendered by both /thank-you and /thank-you-popup.
 */
export default function ThankYouView({
  badgeText,
  headline,
  description,
}: ThankYouViewProps) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-[#00B86B] selection:text-white">
      {/* Top Minimal Brand Header */}
      <header className="w-full bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-[#0B2240] font-black text-lg tracking-tight hover:opacity-90 transition-opacity"
          >
            <span>Stock Emphasis</span>
          </Link>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
            <ShieldCheck className="w-3.5 h-3.5 text-[#00B86B]" />
            SEBI Reg: INH000020022
          </span>
        </div>
      </header>

      {/* Main Confirmation Card */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:py-16">
        <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-slate-200/90 overflow-hidden">
          <div className="h-2 w-full bg-gradient-to-r from-[#0B2240] via-[#00B86B] to-[#0B2240]" />

          <div className="p-6 sm:p-10 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-5 rounded-full bg-emerald-50 text-[#00B86B] flex items-center justify-center border-2 border-emerald-200 shadow-inner">
              <CheckCircle2 className="w-9 h-9 sm:w-11 sm:h-11" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#00B86B] text-[11px] font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{badgeText}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#0B2240] tracking-tight leading-tight mb-3">
              {headline}
            </h1>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-md mx-auto mb-7">
              {description}
            </p>

            {/* What happens next */}
            <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-5 text-left mb-7 space-y-2.5">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <PhoneCall className="w-4 h-4 text-[#00B86B] shrink-0 mt-0.5" />
                <span>
                  Our SEBI-registered research desk will reach out to you shortly on your submitted mobile number.
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <ShieldCheck className="w-4 h-4 text-[#00B86B] shrink-0 mt-0.5" />
                <span>
                  Please keep your phone reachable during market hours for your research onboarding call.
                </span>
              </div>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B2240] hover:bg-[#13325c] text-white font-bold text-sm sm:text-base shadow-md hover:shadow-lg transition-all active:scale-[0.99]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Landing Page</span>
            </Link>
          </div>
        </div>
      </main>

      {/* Minimal Regulatory Footer */}
      <footer className="w-full border-t border-slate-200 bg-white py-5 px-4 text-center">
        <p className="max-w-3xl mx-auto text-[11px] sm:text-xs text-slate-500 leading-relaxed">
          Investment in securities market are subject to market risks. Read all the related documents carefully before investing. SEBI Registered Research Analyst: INH000020022.
        </p>
      </footer>
    </div>
  );
}
