// ============================================================
// src/components/Inspector/WebsiteInspector.tsx
// AI Link & Website Inspector with step-by-step verification chain
// ============================================================

import { memo, type FormEvent } from 'react';
import { useUrlInspector } from '@/hooks/useUrlInspector';
import { useAppContext } from '@/context/AppContext';
import { SecurityCheckTable } from './SecurityCheckTable';

export const WebsiteInspector = memo(function WebsiteInspector() {
  const { selectedChannel } = useAppContext();
  const {
    urlInput,
    claimedBrand,
    setUrlInput,
    setClaimedBrand,
    report,
    isLoading,
    errorMessage,
    inspectWithAi,
  } = useUrlInspector();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void inspectWithAi();
  };

  return (
    <section aria-label="Link and Website Inspector AI" className="flex flex-col gap-6 fade-in">
      {/* GenAI URL Input Card */}
      <form
        onSubmit={handleSubmit}
        className="bg-slate-900/70 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-md flex flex-col gap-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <span aria-hidden="true">🔗</span> Link &amp; Website Inspector AI
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Powered by Gemini 3.1 Flash Lite &amp; forensic URL heuristics — inspect any link against {selectedChannel.channelName} telemetry (Risk {selectedChannel.riskIndex}/100).
            </p>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-950/50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>Inspecting Link with Gemini AI…</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">✨</span>
                <span>Inspect Link with Gemini AI</span>
              </>
            )}
          </button>
        </div>

        {/* URL & Claimed Brand Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="url-input" className="text-xs font-semibold text-slate-300">
              Suspicious URL or Domain:
            </label>
            <input
              id="url-input"
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="e.g., http://paypa1-secure-verify.xyz/login"
              className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="brand-input" className="text-xs font-semibold text-slate-300">
              Claimed Brand or Organization (Optional):
            </label>
            <input
              id="brand-input"
              type="text"
              value={claimedBrand}
              onChange={(e) => setClaimedBrand(e.target.value)}
              placeholder="e.g., PayPal, SBI, Amazon, FedEx"
              className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        <div aria-live="polite" aria-busy={isLoading} className="sr-only">
          {isLoading ? 'Running forensic URL inspection via Gemini AI…' : 'Link inspector ready.'}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="p-3.5 bg-red-950/40 border border-red-500/50 rounded-xl text-red-200 text-xs flex items-center gap-2"
          >
            <span aria-hidden="true">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}
      </form>

      {/* AI-Generated Verification Chain & Multi-Layer Security Table */}
      {report ? (
        <div className="flex flex-col gap-6 fade-in">
          <div
            className={`bg-slate-900/60 rounded-3xl p-6 flex flex-col gap-4 border ${
              report.trustScore < 45
                ? 'border-red-500/50'
                : report.trustScore < 75
                ? 'border-amber-500/50'
                : 'border-emerald-500/40'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={`text-xs font-bold uppercase tracking-wider ${
                  report.trustScore < 45
                    ? 'text-red-400'
                    : report.trustScore < 75
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}
              >
                Website Trust Score: {report.trustScore}/100 ({report.riskLevel.toUpperCase()} RISK)
              </span>
              <span className="text-xs text-slate-300 font-medium">
                Host: <strong className="text-white font-mono">{report.domainHost}</strong>
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">{report.verdictSummary}</p>

            <nav aria-label="AI link verification stages">
              <ol className="flex flex-wrap items-center gap-2 text-xs">
                {report.verificationSteps.map((step, idx) => (
                  <li key={`${step.stepNumber}-${step.stage}`} className="flex items-center gap-2">
                    <span
                      title={step.guidance}
                      className={`px-3 py-1.5 rounded-xl font-semibold border flex items-center gap-1.5 ${
                        step.status === 'danger'
                          ? 'bg-red-950/80 text-red-300 border-red-500/50'
                          : step.status === 'warning'
                          ? 'bg-amber-950/80 text-amber-300 border-amber-500/50'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/50'
                      }`}
                    >
                      <span>{step.status === 'danger' ? '🚫' : step.status === 'warning' ? '⚠️' : '✅'}</span>
                      <span>{step.stage}: {step.detail}</span>
                    </span>
                    {idx < report.verificationSteps.length - 1 && (
                      <span className="text-slate-500 font-bold" aria-hidden="true">➔</span>
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>

          <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6 flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <span aria-hidden="true">⚖️</span> Multi-Layer Website Security Audit
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Forensic breakdown for {report.inspectedUrl} (Claimed: {report.claimedBrand})
                </p>
              </div>
              <span className="text-xs text-slate-400">
                Trust Score: <strong className="text-slate-200">{report.trustScore}/100</strong>
              </span>
            </div>

            <SecurityCheckTable securityChecks={report.securityChecks} />
          </div>
        </div>
      ) : (
        <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-8 text-center text-xs text-slate-400">
          Enter any suspicious link above and click <strong className="text-slate-200">Inspect Link with Gemini AI</strong> to run a multi-layer spoofing and website safety audit.
        </div>
      )}
    </section>
  );
});
