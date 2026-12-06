// ============================================================
// src/components/Scanner/ScamScanner.tsx
// AI Scam Scanner & Explainer for emails, SMS, fake offers & social engineering
// ============================================================

import { memo, useState, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import { apiService } from '@/services/apiService';
import { SAMPLE_SCAM_PRESETS } from '@/lib/constants';
import type { ContentCategory, UserPersona } from '@/types';
import { RiskBreakdownList } from './RiskBreakdownList';

export const ScamScanner = memo(function ScamScanner() {
  const {
    personas,
    activePersona,
    setActivePersona,
    language,
    lastAnalysis,
    setLastAnalysis,
  } = useAppContext();

  const [contentType, setContentType] = useState<ContentCategory>('message');
  const [inputText, setInputText] = useState<string>(SAMPLE_SCAM_PRESETS[0].sampleText);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (inputText.trim().length < 6) {
      setErrorMessage('Please paste a suspicious message, email, offer, or link (at least 6 characters).');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await apiService.analyzeScam({
        content: inputText.trim(),
        contentType,
        persona: activePersona,
        language,
      });
      setLastAnalysis(result);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unable to reach AI scanner right now.';
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  }, [inputText, contentType, activePersona, language, setLastAnalysis]);

  const verdictLabel =
    lastAnalysis?.verdict === 'critical-scam'
      ? 'Critical Scam'
      : lastAnalysis?.verdict === 'high-risk'
      ? 'High Risk'
      : lastAnalysis?.verdict === 'suspicious'
      ? 'Suspicious'
      : 'Likely Safe';

  return (
    <section aria-label="AI Scam Scanner and Explainer" className="flex flex-col gap-6 fade-in">
      {/* Scanner Input & Persona Selector Card */}
      <div className="bg-slate-900/70 border border-slate-700/50 rounded-3xl p-6 backdrop-blur-md flex flex-col gap-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <span aria-hidden="true">🤖</span> AI Scam Scanner &amp; Risk Explainer
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Paste any suspicious email, SMS, WhatsApp text, fake offer, or social-engineering script for instant explainable analysis.
            </p>
          </div>

          <button
            type="button"
            onClick={handleAnalyze}
            disabled={isLoading}
            className="px-6 py-3 rounded-2xl font-bold text-sm bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:from-emerald-500 hover:to-teal-500 transition-all shadow-lg shadow-emerald-950/50 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-emerald-500 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" aria-hidden="true" />
                <span>Scanning with Gemini AI…</span>
              </>
            ) : (
              <>
                <span aria-hidden="true">✨</span>
                <span>Analyze for Scams</span>
              </>
            )}
          </button>
        </div>

        {/* 1-Click Sample Scam Presets + Content Type */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-400">Load Sample:</span>
            {SAMPLE_SCAM_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  setContentType(preset.contentType);
                  setInputText(preset.sampleText);
                }}
                className="px-3 py-1 rounded-xl text-xs font-semibold bg-slate-800/80 border border-slate-700/60 text-slate-300 hover:text-white hover:border-emerald-500/60 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500"
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="content-type-select" className="text-xs font-semibold text-slate-300">
              Channel:
            </label>
            <select
              id="content-type-select"
              value={contentType}
              onChange={(e) => setContentType(e.target.value as ContentCategory)}
              className="bg-slate-800/80 border border-slate-700/60 rounded-xl px-3 py-1.5 text-xs text-white font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500"
            >
              <option value="message">SMS / WhatsApp Message</option>
              <option value="email">Suspicious Email</option>
              <option value="offer">Fake Offer / Promotion</option>
              <option value="url">Website URL / Link</option>
              <option value="social">Social Engineering Script</option>
            </select>
          </div>
        </div>

        {/* Textarea Input */}
        <div className="flex flex-col gap-1.5">
          <label htmlFor="scam-content-input" className="text-xs font-semibold text-slate-300">
            Suspicious Message, Email, Offer, or Link to Inspect:
          </label>
          <textarea
            id="scam-content-input"
            rows={4}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Paste suspicious text, email body, job offer, or link here..."
            className="w-full bg-slate-800/80 border border-slate-700/60 rounded-2xl p-4 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
        </div>

        {/* User Protection Persona Chips */}
        <fieldset className="flex flex-col gap-2">
          <legend className="text-xs font-semibold text-slate-300">Target Protection Profile:</legend>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {personas.map((p: UserPersona) => {
              const isSelected = p.id === activePersona.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActivePersona(p)}
                  className={`p-3.5 rounded-2xl border text-left transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                    isSelected
                      ? 'bg-slate-800/90 border-emerald-500 shadow-md shadow-emerald-950/40 ring-1 ring-emerald-500/50'
                      : 'bg-slate-800/30 border-slate-700/50 hover:border-slate-600 text-slate-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`font-bold text-sm ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                      {p.name}
                    </span>
                    <span
                      className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        p.vulnerabilityLevel === 'high'
                          ? 'bg-red-950 text-red-400 border border-red-500/40'
                          : 'bg-amber-950 text-amber-400 border border-amber-500/40'
                      }`}
                    >
                      {p.vulnerabilityLevel} Exposure
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </button>
              );
            })}
          </div>
        </fieldset>

        <div aria-live="polite" aria-busy={isLoading} className="sr-only">
          {isLoading ? 'Analyzing content for digital scam indicators with Gemini AI…' : 'Scanner ready.'}
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="p-3 bg-amber-950/40 border border-amber-500/50 rounded-xl text-amber-200 text-xs flex items-center gap-2"
          >
            <span aria-hidden="true">⚠️</span>
            <span>{errorMessage}</span>
          </div>
        )}
      </div>

      {/* Analysis Results */}
      {lastAnalysis && (
        <div className="flex flex-col gap-6 fade-in">
          {/* 3 KPI Highlight Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              className={`rounded-2xl p-5 border flex flex-col justify-between ${
                lastAnalysis.riskScore >= 55
                  ? 'bg-red-950/40 border-red-500/50'
                  : lastAnalysis.riskScore >= 30
                  ? 'bg-amber-950/40 border-amber-500/50'
                  : 'bg-emerald-950/40 border-emerald-500/50'
              }`}
            >
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-300">
                  Scam Verdict &amp; Risk Score
                </span>
                <div className="text-2xl font-black text-white mt-1">
                  {verdictLabel} ({lastAnalysis.riskScore}/100)
                </div>
              </div>
              <p className="text-xs text-slate-200 mt-2 leading-relaxed">
                {lastAnalysis.plainLanguageSummary}
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Detected Scam Category
                </span>
                <div className="text-xl font-black text-sky-400 mt-1">
                  {lastAnalysis.scamCategory}
                </div>
              </div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Evaluated for <strong>{lastAnalysis.persona}</strong> with {lastAnalysis.confidencePercent}% confidence.
              </p>
            </div>

            <div className="bg-slate-900/60 border border-slate-700/50 rounded-2xl p-5 flex flex-col justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                  Primary Manipulation Tactic
                </span>
                <div className="text-xl font-black text-emerald-400 mt-1">
                  {lastAnalysis.primaryTactic}
                </div>
              </div>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                Recognizing the psychological hook helps prevent impulsive clicks and credential theft.
              </p>
            </div>
          </div>

          <RiskBreakdownList analysis={lastAnalysis} />

          {/* Clear Actionable Safety Guidance */}
          <div className="bg-slate-900/60 border border-slate-700/50 rounded-3xl p-6">
            <h3 className="text-base font-bold text-white flex items-center gap-2 mb-3">
              <span aria-hidden="true">💡</span> Clear, Actionable Safety Steps
            </h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-300">
              {lastAnalysis.actionableGuidance.map((step, i) => (
                <li key={i} className="flex items-start gap-2 bg-slate-800/40 p-3 rounded-xl border border-slate-700/30">
                  <span className="text-emerald-400 font-bold" aria-hidden="true">✔</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </section>
  );
});
