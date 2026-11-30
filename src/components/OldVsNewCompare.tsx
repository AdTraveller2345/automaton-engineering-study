import React from 'react';
import { ArrowLeftRight, AlertCircle, BookOpen, History } from 'lucide-react';
import type { OldStyleComparison, Proof2026 } from '../data/types';
import { MathBlock, MathText } from './MathText';

interface OldVsNewCompareProps {
  oldComparison: OldStyleComparison;
  proof: Proof2026;
}

function startsWithConnective(formula: string): boolean {
  const trimmed = formula.trim();
  return /^\\(iff|Longleftrightarrow|implies|Rightarrow|Leftarrow|equiv)\b/.test(trimmed) ||
    trimmed.startsWith('⇔') ||
    trimmed.startsWith('⟺');
}

export const OldVsNewCompare: React.FC<OldVsNewCompareProps> = ({
  oldComparison,
  proof,
}) => {
  return (
    <section className="space-y-4">
      {/* Style Shift & Errata Notes Banner */}
      {oldComparison.styleShiftNotes.length > 0 && (
        <div className="rounded-xl border border-amber-300/80 dark:border-amber-700/60 bg-amber-50/80 dark:bg-amber-950/30 p-4">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <h4 className="text-sm font-semibold text-amber-950 dark:text-amber-200 mb-1.5">
                Style Shift &amp; Errata Notes (Y2–Y3 → 2026)
              </h4>
              <ul className="space-y-1.5 text-sm text-amber-900 dark:text-amber-100/90 list-disc pl-4">
                {oldComparison.styleShiftNotes.map((note, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <MathText text={note} inline />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {/* Left Pane: Original Y2/Y3 Calculational Proof */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-amber-50/60 dark:bg-amber-950/20 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <History className="w-4 h-4 text-amber-700 dark:text-amber-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  Old Style (Y2/Y3 Calculational ⇔)
                </div>
                <div className="text-xs text-[var(--text-muted)] truncate">
                  {oldComparison.sourceLabel}
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 space-y-4">
            {oldComparison.oldConstructionSummary && (
              <div className="rounded-lg bg-[var(--bg-subtle)] border border-[var(--border-subtle)] p-3 text-sm text-[var(--text-secondary)]">
                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] mb-1">
                  Legacy Construction / Notation Summary
                </div>
                <MathText text={oldComparison.oldConstructionSummary} />
              </div>
            )}

            <div className="space-y-2.5">
              {oldComparison.oldProofSteps.map((step, idx) => {
                const showIff = idx > 0 && !startsWithConnective(step.formula);
                return (
                  <div
                    key={idx}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="w-6 shrink-0 text-center font-semibold text-amber-700 dark:text-amber-400 select-none">
                        {showIff ? '⇔' : idx === 0 ? '' : '·'}
                      </span>
                      <div className="min-w-0 flex-1 math-scroll-container">
                        <MathBlock math={step.formula} displayMode={false} />
                      </div>
                    </div>
                    {step.justification && (
                      <div className="mt-1.5 pl-8 text-xs text-[var(--text-muted)] leading-relaxed flex items-start gap-1.5">
                        <span className="text-amber-700/70 dark:text-amber-400/70 font-mono-code shrink-0">
                          //
                        </span>
                        <MathText text={step.justification} inline />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Pane: Rewritten 2026 Natural-Language Proof */}
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs overflow-hidden">
          <div className="px-4 py-3 border-b border-[var(--border-subtle)] bg-emerald-50/60 dark:bg-emerald-950/20 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <BookOpen className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  2026 Style (Natural-Language ⊆ / ⊇)
                </div>
                <div className="text-xs text-[var(--text-muted)]">
                  Two set inclusions (⊆ and ⊇) with ⊢* in natural language
                </div>
              </div>
            </div>
            <ArrowLeftRight className="w-4 h-4 text-[var(--text-muted)] shrink-0 hidden sm:block" />
          </div>

          <div className="p-4 space-y-4 text-sm text-[var(--text-primary)]">
            {proof.auxiliaryLemma && (
              <div className="rounded-lg border border-sky-200 dark:border-sky-800/60 bg-sky-50/50 dark:bg-sky-950/20 p-3.5 space-y-2">
                <div className="text-xs font-semibold uppercase tracking-wider text-sky-800 dark:text-sky-300">
                  Auxiliary Induction Lemma
                </div>
                <div className="font-medium text-[var(--text-primary)]">
                  <MathText text={proof.auxiliaryLemma.statement} />
                </div>
                <div className="text-[var(--text-secondary)] border-t border-sky-200/70 dark:border-sky-800/40 pt-2">
                  <MathText text={proof.auxiliaryLemma.proof} />
                </div>
              </div>
            )}

            {proof.kind === 'equivalence' ? (
              <>
                {proof.subsetProof && (
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                      Direction ⊆ (Forward Inclusion)
                    </div>
                    <MathText text={proof.subsetProof} className="text-[var(--text-primary)]" />
                  </div>
                )}

                {proof.supersetProof && (
                  <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 mb-2">
                      Direction ⊇ (Converse Inclusion)
                    </div>
                    <MathText text={proof.supersetProof} className="text-[var(--text-primary)]" />
                  </div>
                )}
              </>
            ) : (
              proof.nonClosureProof && (
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-purple-700 dark:text-purple-400 mb-2">
                    Non-Closure Proof
                  </div>
                  <MathText text={proof.nonClosureProof} className="text-[var(--text-primary)]" />
                </div>
              )
            )}

            <div className="rounded-lg border border-emerald-200 dark:border-emerald-800/50 bg-emerald-50/40 dark:bg-emerald-950/20 p-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 mb-1">
                Conclusion
              </div>
              <MathText text={proof.conclusion} className="text-[var(--text-primary)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
