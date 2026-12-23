import React, { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowUpRight,
  BookMarked,
  Check,
  Columns2,
  Copy,
  FileCode2,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  FLAVOR_LABELS,
  type BoilerplatePhase,
  type BoilerplateSetupBlock,
  type BoilerplateStep,
  type MachineContextTag,
  type ProofBoilerplateData,
  type PumpingBoilerplateTemplate,
  type TuringBoilerplateTemplate,
} from '../data/types';
import { MathBlock, MathText } from './MathText';

type BoilerplateSubTab = 'templates' | 'definitions' | 'pipeline';
type DisplayMode = 'side-by-side' | 'template-only' | 'example-only';

interface ProofBoilerplateViewProps {
  data: ProofBoilerplateData;
  pumpingData: PumpingBoilerplateTemplate;
  turingData: TuringBoilerplateTemplate;
  topic: 'midterm1' | 'midterm2' | 'midterm3';
  onChangeTopic: (topic: 'midterm1' | 'midterm2' | 'midterm3') => void;
  onSelectExercise: (exerciseId: string) => void;
}

function getPhaseBadgeStyle(phase: BoilerplatePhase): string {
  switch (phase) {
    case 'unpack':
      return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700';
    case 'split':
      return 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800';
    case 'switch':
      return 'bg-indigo-100 text-indigo-900 border-indigo-300 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-700';
    case 'glue':
      return 'bg-emerald-100 text-emerald-900 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800';
    case 'conclude':
      return 'bg-sky-100 text-sky-900 border-sky-300 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800';
  }
}

function getMachineBadge(ctx: MachineContextTag): { label: string; className: string } {
  switch (ctx) {
    case 'N':
      return {
        label: 'Machine: N',
        className:
          'bg-sky-50 text-sky-800 border-sky-200 dark:bg-sky-950/50 dark:text-sky-300 dark:border-sky-800',
      };
    case 'D':
      return {
        label: 'Machine: D',
        className:
          'bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-950/50 dark:text-purple-300 dark:border-purple-800',
      };
    case 'N->D':
      return {
        label: '⚡ Switch: N → D',
        className:
          'bg-rose-50 text-rose-800 border-rose-300 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800 font-semibold',
      };
    case 'D->N':
      return {
        label: '⚡ Switch: D → N',
        className:
          'bg-emerald-50 text-emerald-800 border-emerald-300 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800 font-semibold',
      };
    case 'set':
      return {
        label: 'Set Membership',
        className:
          'bg-stone-100 text-stone-700 border-stone-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
      };
  }
}

function SetupCard({
  title,
  badge,
  setup,
}: {
  title: string;
  badge: string;
  setup: BoilerplateSetupBlock;
}) {
  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
          {title}
        </span>
        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
          {badge}
        </span>
      </div>

      <MathText text={setup.assumptions} className="text-sm text-[var(--text-primary)]" />

      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 math-scroll-container text-sm">
        <MathBlock math={setup.tupleDefinition} displayMode={true} />
      </div>

      {setup.transitions.length > 0 && (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] divide-y divide-[var(--border-subtle)] overflow-hidden">
          {setup.transitions.map((rule, idx) => (
            <div
              key={idx}
              className="px-3 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 text-xs sm:text-sm"
            >
              <div className="math-scroll-container">
                <MathBlock math={`${rule.lhs} = ${rule.rhs}`} displayMode={false} />
              </div>
              {rule.condition && (
                <div className="text-xs text-[var(--text-muted)] shrink-0 math-scroll-container">
                  <MathBlock math={rule.condition} displayMode={false} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function StepRowCard({
  step,
  displayMode,
}: {
  step: BoilerplateStep;
  displayMode: DisplayMode;
}) {
  const machineBadge = getMachineBadge(step.machineContext);

  return (
    <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3">
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs font-semibold border ${getPhaseBadgeStyle(
              step.phase
            )}`}
          >
            {step.phaseLabel}
          </span>
          <span
            className={`px-2.5 py-0.5 rounded-md text-xs border ${machineBadge.className}`}
          >
            {machineBadge.label}
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20">
          <span>Citation Trigger:</span>
          <MathText text={step.citationTrigger} inline />
        </div>
      </div>

      {/* Main Content Columns */}
      {displayMode === 'side-by-side' ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
              Generic Boilerplate Pattern
            </div>
            <MathText
              text={step.templateText}
              className="text-sm text-[var(--text-primary)] leading-relaxed font-academic"
            />
          </div>

          <div className="rounded-lg border border-emerald-200/80 dark:border-emerald-800/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
              Official Slide Example
            </div>
            <MathText
              text={step.exampleText}
              className="text-sm text-[var(--text-primary)] leading-relaxed font-academic"
            />
          </div>
        </div>
      ) : displayMode === 'template-only' ? (
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
          <MathText
            text={step.templateText}
            className="text-sm text-[var(--text-primary)] leading-relaxed font-academic"
          />
        </div>
      ) : (
        <div className="rounded-lg border border-emerald-200/80 dark:border-emerald-800/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5">
          <MathText
            text={step.exampleText}
            className="text-sm text-[var(--text-primary)] leading-relaxed font-academic"
          />
        </div>
      )}

      {/* Why this definition is referenced here */}
      <div className="text-xs text-[var(--text-secondary)] flex items-start gap-1.5 pt-0.5">
        <span className="font-semibold text-[var(--text-primary)] shrink-0">Why here:</span>
        <span>{step.whyHere}</span>
      </div>
    </div>
  );
}

export const ProofBoilerplateView: React.FC<ProofBoilerplateViewProps> = ({
  data,
  pumpingData,
  turingData,
  topic,
  onChangeTopic,
  onSelectExercise,
}) => {
  const [subTab, setSubTab] = useState<BoilerplateSubTab>('templates');
  const [selectedFlavorId, setSelectedFlavorId] = useState<string>(
    () => data.flavorBoilerplates[0]?.id ?? 'fresh-start'
  );
  const [displayMode, setDisplayMode] = useState<DisplayMode>('side-by-side');
  const [copiedKind, setCopiedKind] = useState<
    'plain' | 'latex' | 'tm-turing-plain' | 'tm-turing-latex' | 'tm-m-plain' | 'tm-m-latex' | null
  >(null);

  const activeFlavor =
    data.flavorBoilerplates.find((f) => f.id === selectedFlavorId) ??
    data.flavorBoilerplates[0]!;

  const handleCopy = async (
    text: string,
    kind:
      | 'plain'
      | 'latex'
      | 'tm-turing-plain'
      | 'tm-turing-latex'
      | 'tm-m-plain'
      | 'tm-m-latex'
  ) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKind(kind);
      setTimeout(() => setCopiedKind(null), 2000);
    } catch {
      // Fallback if clipboard API is restricted
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedKind(kind);
      setTimeout(() => setCopiedKind(null), 2000);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6 pb-16">
      {/* Top Banner Header */}
      <header className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            <FileText className="w-4 h-4" />
            {topic === 'midterm3'
              ? '2IRR90 Undecidability Reduction Boilerplate (≤_T and ≤_m)'
              : topic === 'midterm2'
              ? '2IRR90 Pumping Lemma Boilerplate & Choice-of-Word Guide'
              : '2IRR90 Proof-by-Construction Boilerplate & Definition Reference'}
          </div>

          <div className="inline-flex flex-wrap rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 text-xs">
            <button
              type="button"
              onClick={() => onChangeTopic('midterm1')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm1'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M1: Automaton Eng.
            </button>
            <button
              type="button"
              onClick={() => onChangeTopic('midterm2')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm2'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M2: Pumping Lemma
            </button>
            <button
              type="button"
              onClick={() => onChangeTopic('midterm3')}
              className={`px-3 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                topic === 'midterm3'
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              M3: TMs &amp; Undecidability
            </button>
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] font-academic">
          {topic === 'midterm3'
            ? turingData.title
            : topic === 'midterm2'
            ? pumpingData.title
            : 'Ready-to-Use Proof Boilerplates & Citation Guide'}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
          {topic === 'midterm3' ? (
            turingData.subtitle
          ) : topic === 'midterm2' ? (
            pumpingData.subtitle
          ) : (
            <>
              Master the exact sentence-by-sentence structure from Rick Erkens&apos;s 2026 handout
              slides: copyable fill-in-the-blank templates for every construction pattern, a cheat sheet
              for when to write <MathText text='*"by definition of $\delta^\prime$"*' inline /> vs.{' '}
              <MathText text='*"by the structure of $N$"*' inline />, and the{' '}
              <strong>Split → Switch (N ↔ D) → Glue</strong> pipeline.
            </>
          )}
        </p>

        {/* Sub-Navigation Pills (Midterm 1 only) */}
        {topic === 'midterm1' && (
          <div className="pt-2 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setSubTab('templates')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                subTab === 'templates'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs'
                  : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <FileText className="w-4 h-4" />
              1. Copyable Proof Boilerplates (5 Patterns)
            </button>

            <button
              type="button"
              onClick={() => setSubTab('definitions')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                subTab === 'definitions'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs'
                  : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <BookMarked className="w-4 h-4" />
              2. &ldquo;When to Refer to Which Definition&rdquo; Cheat Sheet
            </button>

            <button
              type="button"
              onClick={() => setSubTab('pipeline')}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                subTab === 'pipeline'
                  ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-xs'
                  : 'bg-[var(--bg-page)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]'
              }`}
            >
              <ArrowLeftRight className="w-4 h-4" />
              3. ⊆ vs ⊇ Pipeline (When to Switch D ↔ N) &amp; Language Map
            </button>
          </div>
        )}
      </header>

      {topic === 'midterm3' ? (
        <div className="space-y-6">
          {/* Turing Reduction Boilerplate */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  1. Turing Reduction Boilerplate (<MathText text="$A_{\mathrm{TM}} \leqslant_T B$" inline />)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Lecture 10 Slide 16 &amp; Lecture 11 Slide 8 — accepted in 2026 and all past exams.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(turingData.copyableTuringPlainText, 'tm-turing-plain')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  {copiedKind === 'tm-turing-plain' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKind === 'tm-turing-plain' ? 'Copied Text' : 'Copy Plain Text'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(turingData.copyableTuringLatex, 'tm-turing-latex')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer"
                >
                  {copiedKind === 'tm-turing-latex' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <FileCode2 className="w-3.5 h-3.5" />
                  )}
                  {copiedKind === 'tm-turing-latex' ? 'Copied LaTeX' : 'Copy LaTeX'}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectExercise(turingData.workedExampleId)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--accent)] hover:bg-[var(--accent-soft)] cursor-pointer"
                >
                  Open Worked Example
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {turingData.turingReductionLines.map((line, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <MathText text={line} className="text-sm text-[var(--text-primary)] leading-relaxed" />
                </div>
              ))}
            </div>
          </section>

          {/* Many-One Reduction Boilerplate */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  2. Many-One Reduction Boilerplate (<MathText text="$A \leqslant_m B$" inline />)
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  Lecture 11 Slides 9–12 — shorter to write and also proves non-RE when reducing from{' '}
                  <MathText text="$\overline{\mathcal{A}_{\mathrm{TM}}}$" inline />.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(turingData.copyableManyOnePlainText, 'tm-m-plain')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  {copiedKind === 'tm-m-plain' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedKind === 'tm-m-plain' ? 'Copied Text' : 'Copy Plain Text'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(turingData.copyableManyOneLatex, 'tm-m-latex')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer"
                >
                  {copiedKind === 'tm-m-latex' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <FileCode2 className="w-3.5 h-3.5" />
                  )}
                  {copiedKind === 'tm-m-latex' ? 'Copied LaTeX' : 'Copy LaTeX'}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {turingData.manyOneReductionLines.map((line, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-teal-100 dark:bg-teal-950/60 text-teal-800 dark:text-teal-300 text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <MathText text={line} className="text-sm text-[var(--text-primary)] leading-relaxed" />
                </div>
              ))}
            </div>
          </section>

          {/* 5 Turing Machines in Play */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              The 5 Turing Machines in Play (Lecture 11 Slide 7)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {turingData.fiveMachinesBreakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-[var(--accent-soft)] text-[var(--accent)] text-sm font-bold">
                      <MathBlock math={item.symbol} displayMode={false} />
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-primary)]">
                      {item.role}
                    </span>
                  </div>
                  <MathText text={item.notes} className="text-xs text-[var(--text-secondary)] leading-relaxed" />
                </div>
              ))}
            </div>
          </section>

          {/* Turing vs Many-One Comparison */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Turing Reduction (≤_T) vs. Many-One Reduction (≤_m)
            </h2>
            <div className="space-y-3">
              {turingData.methodComparison.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {row.aspect}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-sm">
                      <div className="text-[11px] font-semibold text-sky-700 dark:text-sky-300 mb-1">
                        Turing Reduction (≤_T)
                      </div>
                      <MathText text={row.turingReduction} className="text-xs sm:text-sm" />
                    </div>
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 text-sm">
                      <div className="text-[11px] font-semibold text-teal-700 dark:text-teal-300 mb-1">
                        Many-One Reduction (≤_m)
                      </div>
                      <MathText text={row.manyOneReduction} className="text-xs sm:text-sm" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : topic === 'midterm2' ? (
        <div className="space-y-6">
          {/* Copyable Standard Phrasing */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[var(--text-primary)]">
                  Copyable Fill-in-the-Blank Boilerplate
                </h2>
                <p className="text-xs text-[var(--text-muted)]">
                  From Lecture 7 Slide 24 &amp; Lecture 8 Slide 12 — write this down first on every Question 2.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(pumpingData.copyablePlainText, 'plain')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
                >
                  {copiedKind === 'plain' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedKind === 'plain' ? 'Copied Text' : 'Copy Plain Text'}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(pumpingData.copyableLatex, 'latex')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--accent)] text-white hover:opacity-90 cursor-pointer"
                >
                  {copiedKind === 'latex' ? <Check className="w-3.5 h-3.5" /> : <FileCode2 className="w-3.5 h-3.5" />}
                  {copiedKind === 'latex' ? 'Copied LaTeX' : 'Copy LaTeX'}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectExercise(pumpingData.workedExampleId)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium border border-[var(--border-subtle)] text-[var(--accent)] hover:bg-[var(--accent-soft)] cursor-pointer"
                >
                  Open Worked Example
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              {pumpingData.boilerplateLines.map((line, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <MathText text={line} className="text-sm text-[var(--text-primary)] leading-relaxed" />
                </div>
              ))}
            </div>
          </section>

          {/* Word Choice Tips */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Tips: Choosing the Word s ∈ L
            </h2>
            <div className="space-y-3">
              {pumpingData.wordChoiceTips.map((tip, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2.5"
                >
                  <h3 className="text-sm font-semibold text-[var(--text-primary)]">{tip.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {tip.badExample && (
                      <div className="rounded-lg border border-rose-200 dark:border-rose-800/60 bg-rose-50/70 dark:bg-rose-950/25 p-3">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-rose-700 dark:text-rose-300 mb-1">
                          ✗ Fails / Too Weak
                        </div>
                        <MathBlock math={tip.badExample} displayMode={false} className="text-sm" />
                      </div>
                    )}
                    {tip.goodExample && (
                      <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/25 p-3">
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-300 mb-1">
                          ✓ Smart Choice
                        </div>
                        <MathBlock math={tip.goodExample} displayMode={false} className="text-sm" />
                      </div>
                    )}
                  </div>
                  <MathText text={tip.explanation} className="text-sm text-[var(--text-secondary)]" />
                </div>
              ))}
            </div>
          </section>

          {/* Case Distinction Rules */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-3">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Tips: Case Distinction Discipline (Lectures 7 &amp; 8)
            </h2>
            <ul className="space-y-2">
              {pumpingData.caseDistinctionRules.map((rule, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 text-sm text-[var(--text-primary)]"
                >
                  <MathText text={rule} />
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : (
        <>
          {/* SUB-TAB 1: COPYABLE PROOF BOILERPLATES BY PATTERN */}
          {subTab === 'templates' && activeFlavor && (
        <div className="space-y-6">
          {/* Pattern Selector Bar */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Select Construction Archetype
              </div>
              <div className="inline-flex items-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setDisplayMode('side-by-side')}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    displayMode === 'side-by-side'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Columns2 className="w-3.5 h-3.5" />
                  Template + Slide Example
                </button>
                <button
                  type="button"
                  onClick={() => setDisplayMode('template-only')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    displayMode === 'template-only'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Boilerplate Only
                </button>
                <button
                  type="button"
                  onClick={() => setDisplayMode('example-only')}
                  className={`px-2.5 py-1 rounded-md font-medium transition-colors cursor-pointer ${
                    displayMode === 'example-only'
                      ? 'bg-[var(--accent)] text-white'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  Official Example Only
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {data.flavorBoilerplates.map((fb) => {
                const selected = fb.id === activeFlavor.id;
                return (
                  <button
                    key={fb.id}
                    type="button"
                    onClick={() => setSelectedFlavorId(fb.id)}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] shadow-xs'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--bg-subtle)]'
                    }`}
                  >
                    <div className="space-y-1">
                      <div
                        className={`text-xs font-bold ${
                          selected ? 'text-[var(--accent)]' : 'text-[var(--text-primary)]'
                        }`}
                      >
                        {fb.title}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)] line-clamp-2">
                        {fb.subtitle}
                      </div>
                    </div>
                    <span className="inline-block self-start px-2 py-0.5 rounded text-[10px] font-medium bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                      {FLAVOR_LABELS[fb.flavor]}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Active Pattern Overview & Copy Actions */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pb-4 border-b border-[var(--border-subtle)]">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold text-[var(--text-primary)] font-academic">
                    {activeFlavor.title}
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300">
                    Paired Example: {activeFlavor.exampleName}
                  </span>
                </div>
                <MathText
                  text={activeFlavor.whenToUse}
                  className="text-sm text-[var(--text-secondary)]"
                />
              </div>

              {/* Copy & Jump Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleCopy(activeFlavor.copyablePlainText, 'plain')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--accent)] text-white hover:opacity-90 transition-opacity cursor-pointer"
                >
                  {copiedKind === 'plain' ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      Copied Unicode Template!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Unicode / Ans Text
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy(activeFlavor.copyableLatex, 'latex')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] transition-colors cursor-pointer"
                >
                  {copiedKind === 'latex' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      Copied LaTeX!
                    </>
                  ) : (
                    <>
                      <FileCode2 className="w-3.5 h-3.5" />
                      Copy LaTeX
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onSelectExercise(activeFlavor.exampleExerciseId)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent)]/20 hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <span>Open Exercise</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Part A: Automaton Setup & Transition Table */}
            <div className="space-y-3">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Part 1: Formal Automaton Setup &amp; Transition Function
              </h3>
              {displayMode === 'side-by-side' ? (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  <SetupCard
                    title="Generic Setup Boilerplate"
                    badge="Template"
                    setup={activeFlavor.setupTemplate}
                  />
                  <SetupCard
                    title={`Official Slide Setup (${activeFlavor.exampleName})`}
                    badge="Filled Example"
                    setup={activeFlavor.setupExample}
                  />
                </div>
              ) : displayMode === 'template-only' ? (
                <SetupCard
                  title="Generic Setup Boilerplate"
                  badge="Template"
                  setup={activeFlavor.setupTemplate}
                />
              ) : (
                <SetupCard
                  title={`Official Slide Setup (${activeFlavor.exampleName})`}
                  badge="Filled Example"
                  setup={activeFlavor.setupExample}
                />
              )}
            </div>

            {/* Part B: ⊆ Direction Step-by-Step */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-rose-700 dark:text-rose-300">
                  Part 2: Inclusion ⊆ — Prove L(N) ⊆ f(L) (Deconstruct N → D → f(L))
                </h3>
                <span className="text-xs text-[var(--text-muted)]">
                  Start with w ∈ L(N) → Split in N → Switch N to D via δ&apos; → Glue in D
                </span>
              </div>
              <div className="space-y-3">
                {activeFlavor.subsetSteps.map((step, idx) => (
                  <StepRowCard key={idx} step={step} displayMode={displayMode} />
                ))}
              </div>
            </div>

            {/* Part C: ⊇ Direction Step-by-Step */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  Part 3: Inclusion ⊇ — Prove L(N) ⊇ f(L) (Construct f(L) → D → N)
                </h3>
                <span className="text-xs text-[var(--text-muted)]">
                  Start with w ∈ f(L) → Expand run in D → Switch D to N via δ&apos; → Glue in N
                </span>
              </div>
              <div className="space-y-3">
                {activeFlavor.supersetSteps.map((step, idx) => (
                  <StepRowCard key={idx} step={step} displayMode={displayMode} />
                ))}
              </div>
            </div>

            {/* Part D: Closing Sentence & Raw Copyable Box */}
            <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                Part 4: Mandatory Closing Conclusion Sentence
              </div>
              <MathText
                text={
                  displayMode === 'example-only'
                    ? activeFlavor.setupExample.closingLine
                    : activeFlavor.setupTemplate.closingLine
                }
                className="text-sm font-medium text-[var(--text-primary)] font-academic"
              />
            </div>

            {/* Collapsible Raw Text Preview for Quick Copy-Pasting */}
            <details className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] overflow-hidden">
              <summary className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] cursor-pointer hover:bg-[var(--bg-subtle)] select-none">
                View Raw Copy-Pasteable Text Block (Unicode / Ans Exam Format)
              </summary>
              <div className="p-4 border-t border-[var(--border-subtle)] space-y-3">
                <pre className="text-xs font-mono-code whitespace-pre-wrap leading-relaxed text-[var(--text-primary)] bg-[var(--bg-surface)] p-4 rounded-lg border border-[var(--border-subtle)] overflow-x-auto">
                  {activeFlavor.copyablePlainText}
                </pre>
              </div>
            </details>
          </section>
        </div>
      )}

      {/* SUB-TAB 2: WHEN TO REFER TO WHICH DEFINITION CHEAT SHEET */}
      {subTab === 'definitions' && (
        <section className="space-y-4">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs space-y-2">
            <h2 className="text-lg font-bold text-[var(--text-primary)]">
              Citation Trigger Dictionary: When to Write Which Justification
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Every justification phrase in the 2026 handout slides bridges two specific types of
              statements. Use this table to know whether to cite{' '}
              <MathText
                text='$\mathcal{L}$, $f$, the structure of $N$, $\delta^\prime$, transition inheritance, or properties of $\vdash^*$.'
                inline
              />
            </p>
          </div>

          <div className="space-y-4">
            {data.definitionReferences.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-6 h-6 rounded-full bg-[var(--accent)] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                      <MathText text={item.phrase} inline />
                    </h3>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-medium bg-[var(--bg-subtle)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                    {item.sourceSlide}
                  </span>
                </div>

                {/* Formal Definition on Slides */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                    Formal Slide Definition / Rule
                  </div>
                  <MathBlock math={item.formalDefinitionLatex} displayMode={true} />
                </div>

                {/* What it bridges */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      Translates From
                    </div>
                    <MathText
                      text={item.bridgesFrom}
                      className="text-sm text-[var(--text-primary)] font-medium"
                    />
                  </div>
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                      Translates To
                    </div>
                    <MathText
                      text={item.bridgesTo}
                      className="text-sm text-[var(--text-primary)] font-medium"
                    />
                  </div>
                </div>

                {/* When to use in ⊆ vs ⊇ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-rose-200/80 dark:border-rose-800/50 bg-rose-50/40 dark:bg-rose-950/20 p-3.5 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                      When to use in ⊆ (L(N) ⊆ f(L))
                    </div>
                    <MathText
                      text={item.whenInSubset}
                      className="text-sm text-[var(--text-primary)] leading-relaxed"
                    />
                  </div>

                  <div className="rounded-xl border border-emerald-200/80 dark:border-emerald-800/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3.5 space-y-1">
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                      When to use in ⊇ (L(N) ⊇ f(L))
                    </div>
                    <MathText
                      text={item.whenInSuperset}
                      className="text-sm text-[var(--text-primary)] leading-relaxed"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* SUB-TAB 3: ⊆ VS ⊇ PIPELINE & LANGUAGE MEMBERSHIP MAP */}
      {subTab === 'pipeline' && (
        <div className="space-y-6">
          {/* Golden Rule Banner */}
          <section className="rounded-2xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/60 dark:bg-indigo-950/30 p-5 sm:p-6 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
              <Sparkles className="w-4 h-4" />
              The Golden Rule for Switching Between N and D
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[var(--text-primary)] font-academic">
              Never switch machines on a full multi-step computation all at once. Always: (1) Split
              → (2) Switch piece-by-piece → (3) Glue.
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Why? Because <MathText text="$N$ and $D$" inline /> only behave identically on{' '}
              <em>copied</em> normal transitions—they behave differently on your{' '}
              <em>new or modified</em> transitions (like <MathText text="$\varepsilon$" inline />
              -jumps or stage switches). You must first split the computation to isolate the special
              step from the copied steps, and only then use{' '}
              <MathText text='**"by definition of $\delta^\prime$"**' inline /> to cross the bridge
              between <MathText text="$\vdash_N$ and $\vdash_D$" inline />.
            </p>
          </section>

          {/* 4-Stage Pipeline Comparison Table */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Side-by-Side Pipeline: How ⊆ and ⊇ Mirror Each Other
              </h2>
              <span className="text-xs text-[var(--text-muted)]">
                Handout 4 Slide 26 (Tips: Language Equivalence Proof)
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pb-2">
              <div className="rounded-xl border border-rose-200 dark:border-rose-800/60 bg-rose-50/50 dark:bg-rose-950/25 p-4 space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-rose-800 dark:text-rose-300">
                  ⊆ Direction: L(N) ⊆ f(L) — &ldquo;No False Positives&rdquo;
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  <strong>Goal:</strong> Prove every word accepted by <MathText text="$N$" inline />{' '}
                  truly belongs to <MathText text="$f(L)$" inline />. You start in{' '}
                  <MathText text="$N$" inline />, deconstruct its run, and switch{' '}
                  <strong>N → D</strong>.
                </p>
              </div>

              <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/60 bg-emerald-50/50 dark:bg-emerald-950/25 p-4 space-y-1">
                <div className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  ⊇ Direction: L(N) ⊇ f(L) — &ldquo;No False Negatives&rdquo;
                </div>
                <p className="text-sm text-[var(--text-secondary)]">
                  <strong>Goal:</strong> Prove every valid word in <MathText text="$f(L)$" inline />{' '}
                  is accepted by <MathText text="$N$" inline />. You start in{' '}
                  <MathText text="$f(L) \to D$" inline />, expand <MathText text="$D$" inline />
                  &apos;s run, and switch <strong>D → N</strong>.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {data.pipelineComparison.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-md text-xs font-bold border ${getPhaseBadgeStyle(
                        row.phase
                      )}`}
                    >
                      {row.stage}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-rose-700 dark:text-rose-300">
                          In ⊆ (N → D)
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-rose-50 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
                          {row.subsetMachine}
                        </span>
                      </div>
                      <MathText
                        text={row.subsetAction}
                        className="text-sm text-[var(--text-primary)] leading-relaxed"
                      />
                    </div>

                    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                          In ⊇ (D → N)
                        </span>
                        <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-emerald-50 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                          {row.supersetMachine}
                        </span>
                      </div>
                      <MathText
                        text={row.supersetAction}
                        className="text-sm text-[var(--text-primary)] leading-relaxed"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Language Membership & Word Guide */}
          <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[var(--accent)]" />
              <h2 className="text-lg font-bold text-[var(--text-primary)]">
                Which Language Contains What? (Old Language vs. New Language)
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {data.languageRoles.map((card, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <h3 className="text-base font-bold text-[var(--text-primary)]">{card.role}</h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Set / Operation Name
                        </div>
                        <MathText
                          text={card.setNotation}
                          className="text-sm font-semibold text-[var(--text-primary)] mt-0.5"
                        />
                      </div>
                      <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5">
                        <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                          Automaton Language
                        </div>
                        <MathText
                          text={card.automatonNotation}
                          className="text-sm font-semibold text-[var(--text-primary)] mt-0.5"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 text-sm">
                      <div>
                        <span className="font-semibold text-[var(--text-primary)]">
                          Which words live here:{' '}
                        </span>
                        <MathText
                          text={card.whichWordsLiveHere}
                          inline
                          className="text-[var(--text-secondary)]"
                        />
                      </div>
                      <div>
                        <span className="font-semibold text-[var(--text-primary)]">
                          What the automaton reads:{' '}
                        </span>
                        <MathText
                          text={card.machineAction}
                          inline
                          className="text-[var(--text-secondary)]"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-3 text-xs text-[var(--text-secondary)] leading-relaxed">
                    <span className="font-semibold text-[var(--text-primary)] block mb-0.5">
                      Key Insight:
                    </span>
                    <MathText text={card.commonConfusionNote} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
        </>
      )}
    </div>
  );
};
