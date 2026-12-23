import katex from 'katex';
import {
  EXAM_GUIDE,
  EXERCISES,
  MIDTERM1_EXERCISES,
  MIDTERM2_EXERCISES,
  MIDTERM3_EXERCISES,
  PROOF_BOILERPLATE,
  PUMPING_BOILERPLATE,
  PUMPING_GUIDE,
  TURING_BOILERPLATE,
  TURING_GUIDE,
} from '../src/data/index.ts';
import type {
  Exercise,
  FormalConstruction,
  Proof2026,
  PumpingSolution,
  TuringSolution,
} from '../src/data/types.ts';

declare const process: { exit(code?: number): never };

interface ValidationError {
  context: string;
  message: string;
  snippet?: string;
}

const errors: ValidationError[] = [];

function addError(context: string, message: string, snippet?: string) {
  errors.push({ context, message, snippet });
}

function isEscaped(str: string, index: number): boolean {
  let backslashes = 0;
  let i = index - 1;
  while (i >= 0 && str[i] === '\\') {
    backslashes += 1;
    i -= 1;
  }
  return backslashes % 2 === 1;
}

function extractMathSpans(text: string, context: string): string[] {
  const spans: string[] = [];
  let i = 0;

  while (i < text.length) {
    if (text[i] === '\\' && text[i + 1] === '$') {
      i += 2;
      continue;
    }

    if (text[i] === '$' && !isEscaped(text, i)) {
      if (text[i + 1] === '$') {
        let j = i + 2;
        let closeIdx = -1;
        while (j < text.length - 1) {
          if (text[j] === '$' && text[j + 1] === '$' && !isEscaped(text, j)) {
            closeIdx = j;
            break;
          }
          j += 1;
        }
        if (closeIdx === -1) {
          addError(context, 'Unclosed display math $$ delimiter', text.slice(i, i + 80));
          break;
        }
        spans.push(text.slice(i + 2, closeIdx));
        i = closeIdx + 2;
        continue;
      } else {
        let j = i + 1;
        let closeIdx = -1;
        while (j < text.length) {
          if (text[j] === '$' && !isEscaped(text, j)) {
            closeIdx = j;
            break;
          }
          j += 1;
        }
        if (closeIdx === -1) {
          addError(context, 'Unclosed inline math $ delimiter', text.slice(i, i + 80));
          break;
        }
        spans.push(text.slice(i + 1, closeIdx));
        i = closeIdx + 1;
        continue;
      }
    }

    i += 1;
  }

  return spans;
}

function checkKatexRaw(expr: string, context: string) {
  if (!expr.trim()) {
    addError(context, 'Empty LaTeX expression');
    return;
  }
  try {
    katex.renderToString(expr, {
      displayMode: true,
      throwOnError: true,
      strict: 'ignore',
    });
  } catch (err) {
    addError(
      context,
      `KaTeX error: ${err instanceof Error ? err.message : String(err)}`,
      expr
    );
  }
}

function checkProseMath(text: string | undefined, context: string) {
  if (!text) return;
  const spans = extractMathSpans(text, context);
  spans.forEach((expr, idx) => {
    checkKatexRaw(expr, `${context} [math #${idx + 1}]`);
  });
}

const FORBIDDEN_LEGACY_REGEX = /\\hat\s*\{\s*\\delta\s*\}|\\delta\s*\^\s*(?:\*|\{\s*\*\s*\})/;

function checkNoLegacyNotation(text: string | undefined, context: string) {
  if (!text) return;
  const match = FORBIDDEN_LEGACY_REGEX.exec(text);
  if (match) {
    addError(
      context,
      `Forbidden legacy notation "${match[0]}" found in 2026 content`,
      text.slice(Math.max(0, match.index - 30), match.index + 50)
    );
  }
}

function validateNonEmpty(value: string | undefined, context: string) {
  if (!value || value.trim().length === 0) {
    addError(context, 'Required field is missing or empty');
  }
}

function validateConstruction(c: FormalConstruction, prefix: string) {
  validateNonEmpty(c.assumptions, `${prefix}.assumptions`);
  validateNonEmpty(c.tupleDefinition, `${prefix}.tupleDefinition`);

  checkProseMath(c.assumptions, `${prefix}.assumptions`);
  checkKatexRaw(c.tupleDefinition, `${prefix}.tupleDefinition`);
  checkProseMath(c.notes, `${prefix}.notes`);

  checkNoLegacyNotation(c.assumptions, `${prefix}.assumptions`);
  checkNoLegacyNotation(c.tupleDefinition, `${prefix}.tupleDefinition`);
  checkNoLegacyNotation(c.notes, `${prefix}.notes`);

  c.transitions.forEach((rule, idx) => {
    const rCtx = `${prefix}.transitions[${idx}]`;
    validateNonEmpty(rule.lhs, `${rCtx}.lhs`);
    validateNonEmpty(rule.rhs, `${rCtx}.rhs`);
    checkKatexRaw(rule.lhs, `${rCtx}.lhs`);
    checkKatexRaw(rule.rhs, `${rCtx}.rhs`);
    checkNoLegacyNotation(rule.lhs, `${rCtx}.lhs`);
    checkNoLegacyNotation(rule.rhs, `${rCtx}.rhs`);
    if (rule.condition && rule.condition.trim().length > 0) {
      checkKatexRaw(rule.condition, `${rCtx}.condition`);
      checkNoLegacyNotation(rule.condition, `${rCtx}.condition`);
    }
  });
}

function validateProof(p: Proof2026, prefix: string) {
  validateNonEmpty(p.conclusion, `${prefix}.conclusion`);
  checkProseMath(p.conclusion, `${prefix}.conclusion`);
  checkNoLegacyNotation(p.conclusion, `${prefix}.conclusion`);

  if (p.auxiliaryLemma) {
    validateNonEmpty(p.auxiliaryLemma.statement, `${prefix}.auxiliaryLemma.statement`);
    validateNonEmpty(p.auxiliaryLemma.proof, `${prefix}.auxiliaryLemma.proof`);
    checkProseMath(p.auxiliaryLemma.statement, `${prefix}.auxiliaryLemma.statement`);
    checkProseMath(p.auxiliaryLemma.proof, `${prefix}.auxiliaryLemma.proof`);
    checkNoLegacyNotation(p.auxiliaryLemma.statement, `${prefix}.auxiliaryLemma.statement`);
    checkNoLegacyNotation(p.auxiliaryLemma.proof, `${prefix}.auxiliaryLemma.proof`);
  }

  if (p.kind === 'equivalence') {
    validateNonEmpty(p.subsetProof, `${prefix}.subsetProof`);
    validateNonEmpty(p.supersetProof, `${prefix}.supersetProof`);
    checkProseMath(p.subsetProof, `${prefix}.subsetProof`);
    checkProseMath(p.supersetProof, `${prefix}.supersetProof`);
    checkNoLegacyNotation(p.subsetProof, `${prefix}.subsetProof`);
    checkNoLegacyNotation(p.supersetProof, `${prefix}.supersetProof`);
  } else {
    validateNonEmpty(p.nonClosureProof, `${prefix}.nonClosureProof`);
    checkProseMath(p.nonClosureProof, `${prefix}.nonClosureProof`);
    checkNoLegacyNotation(p.nonClosureProof, `${prefix}.nonClosureProof`);
  }
}

function validatePumpingSolution(ps: PumpingSolution, prefix: string) {
  validateNonEmpty(ps.setupText, `${prefix}.setupText`);
  checkProseMath(ps.setupText, `${prefix}.setupText`);
  validateNonEmpty(ps.conclusion, `${prefix}.conclusion`);
  checkProseMath(ps.conclusion, `${prefix}.conclusion`);

  if (ps.chosenWord) {
    checkKatexRaw(ps.chosenWord, `${prefix}.chosenWord`);
  }
  if (ps.wordJustification) {
    checkProseMath(ps.wordJustification, `${prefix}.wordJustification`);
  }

  ps.cases?.forEach((c, cIdx) => {
    const cCtx = `${prefix}.cases[${cIdx}]`;
    validateNonEmpty(c.label, `${cCtx}.label`);
    validateNonEmpty(c.pumpedIndex, `${cCtx}.pumpedIndex`);
    validateNonEmpty(c.argument, `${cCtx}.argument`);
    checkProseMath(c.label, `${cCtx}.label`);
    checkKatexRaw(c.pumpedIndex, `${cCtx}.pumpedIndex`);
    checkProseMath(c.argument, `${cCtx}.argument`);
  });

  ps.subParts?.forEach((part, pIdx) => {
    const pCtx = `${prefix}.subParts[${pIdx}]`;
    validateNonEmpty(part.partLabel, `${pCtx}.partLabel`);
    validateNonEmpty(part.definition, `${pCtx}.definition`);
    checkKatexRaw(part.definition, `${pCtx}.definition`);
    if (part.chosenWord) {
      checkKatexRaw(part.chosenWord, `${pCtx}.chosenWord`);
    }
    checkProseMath(part.solutionText, `${pCtx}.solutionText`);
    part.cases?.forEach((c, cIdx) => {
      const cCtx = `${pCtx}.cases[${cIdx}]`;
      validateNonEmpty(c.label, `${cCtx}.label`);
      validateNonEmpty(c.pumpedIndex, `${cCtx}.pumpedIndex`);
      validateNonEmpty(c.argument, `${cCtx}.argument`);
      checkProseMath(c.label, `${cCtx}.label`);
      checkKatexRaw(c.pumpedIndex, `${cCtx}.pumpedIndex`);
      checkProseMath(c.argument, `${cCtx}.argument`);
    });
    checkProseMath(part.conclusion, `${pCtx}.conclusion`);
  });
}

function validateTuringSolution(ts: TuringSolution, prefix: string) {
  validateNonEmpty(ts.assumptionAndSetup, `${prefix}.assumptionAndSetup`);
  checkProseMath(ts.assumptionAndSetup, `${prefix}.assumptionAndSetup`);
  validateNonEmpty(ts.conclusion, `${prefix}.conclusion`);
  checkProseMath(ts.conclusion, `${prefix}.conclusion`);

  if (ts.knownProblem) {
    checkKatexRaw(ts.knownProblem, `${prefix}.knownProblem`);
  }
  checkProseMath(ts.outerMachineTitle, `${prefix}.outerMachineTitle`);
  checkProseMath(ts.outerMachineSpec, `${prefix}.outerMachineSpec`);
  checkProseMath(ts.innerMachineTitle, `${prefix}.innerMachineTitle`);
  checkProseMath(ts.innerMachineSpec, `${prefix}.innerMachineSpec`);

  ts.verificationCases?.forEach((vc, idx) => {
    const vCtx = `${prefix}.verificationCases[${idx}]`;
    validateNonEmpty(vc.label, `${vCtx}.label`);
    validateNonEmpty(vc.argument, `${vCtx}.argument`);
    checkProseMath(vc.label, `${vCtx}.label`);
    checkProseMath(vc.argument, `${vCtx}.argument`);
  });

  ts.equivalenceSteps?.forEach((step, idx) => {
    const sCtx = `${prefix}.equivalenceSteps[${idx}]`;
    validateNonEmpty(step.formula, `${sCtx}.formula`);
    checkKatexRaw(step.formula, `${sCtx}.formula`);
    if (step.justification && step.justification.trim().length > 0) {
      checkKatexRaw(step.justification, `${sCtx}.justification`);
    }
  });

  ts.subParts?.forEach((part, pIdx) => {
    const pCtx = `${prefix}.subParts[${pIdx}]`;
    validateNonEmpty(part.partLabel, `${pCtx}.partLabel`);
    if (part.reductionMethod) {
      checkKatexRaw(part.reductionMethod, `${pCtx}.reductionMethod`);
    }
    checkProseMath(part.solutionText, `${pCtx}.solutionText`);
    checkProseMath(part.outerMachineTitle, `${pCtx}.outerMachineTitle`);
    checkProseMath(part.outerMachineSpec, `${pCtx}.outerMachineSpec`);
    checkProseMath(part.innerMachineTitle, `${pCtx}.innerMachineTitle`);
    checkProseMath(part.innerMachineSpec, `${pCtx}.innerMachineSpec`);
    part.cases?.forEach((c, cIdx) => {
      const cCtx = `${pCtx}.cases[${cIdx}]`;
      validateNonEmpty(c.label, `${cCtx}.label`);
      validateNonEmpty(c.argument, `${cCtx}.argument`);
      checkProseMath(c.label, `${cCtx}.label`);
      checkProseMath(c.argument, `${cCtx}.argument`);
    });
    checkProseMath(part.conclusion, `${pCtx}.conclusion`);
  });
}

function validateExercise(ex: Exercise, idx: number) {
  const prefix = `Exercise[${idx}] (${ex.id})`;
  const isPumping = (ex.midterm ?? 'midterm1') === 'midterm2';
  const isTuring = (ex.midterm ?? 'midterm1') === 'midterm3';

  validateNonEmpty(ex.id, `${prefix}.id`);
  validateNonEmpty(ex.title, `${prefix}.title`);
  validateNonEmpty(ex.statementProse, `${prefix}.statementProse`);
  validateNonEmpty(ex.formalDefinition, `${prefix}.formalDefinition`);

  if (ex.sources.length === 0) {
    addError(`${prefix}.sources`, 'Expected at least one source citation');
  }

  checkKatexRaw(ex.formalDefinition, `${prefix}.formalDefinition`);
  ex.aliases?.forEach((alias, aIdx) => {
    if (/[\\^_{}]/.test(alias)) {
      checkKatexRaw(alias, `${prefix}.aliases[${aIdx}]`);
    }
  });

  checkProseMath(ex.disambiguationNote, `${prefix}.disambiguationNote`);
  checkProseMath(ex.statementProse, `${prefix}.statementProse`);
  checkProseMath(ex.promptHint, `${prefix}.promptHint`);

  if (ex.workedExample) {
    validateNonEmpty(ex.workedExample.input, `${prefix}.workedExample.input`);
    validateNonEmpty(ex.workedExample.output, `${prefix}.workedExample.output`);
    validateNonEmpty(ex.workedExample.explanation, `${prefix}.workedExample.explanation`);
    checkKatexRaw(ex.workedExample.input, `${prefix}.workedExample.input`);
    checkKatexRaw(ex.workedExample.output, `${prefix}.workedExample.output`);
    checkProseMath(ex.workedExample.explanation, `${prefix}.workedExample.explanation`);
  }

  if (isPumping) {
    if (ex.hasSolution === false) {
      if (ex.pumpingSolution) {
        addError(`${prefix}.pumpingSolution`, 'Unsolved exercise (hasSolution: false) must leave pumpingSolution empty');
      }
      if (ex.provenance !== 'missing-solution') {
        addError(`${prefix}.provenance`, 'Unsolved exercise must have provenance "missing-solution"');
      }
    } else {
      if (!ex.pumpingSolution) {
        addError(`${prefix}.pumpingSolution`, 'Solved Midterm 2 exercise must define pumpingSolution');
      } else {
        validatePumpingSolution(ex.pumpingSolution, `${prefix}.pumpingSolution`);
      }
      ex.alternativePumpingSolutions?.forEach((alt, altIdx) => {
        const altPrefix = `${prefix}.alternativePumpingSolutions[${altIdx}]`;
        validateNonEmpty(alt.title, `${altPrefix}.title`);
        validatePumpingSolution(alt.solution, `${altPrefix}.solution`);
      });
    }
    return;
  }

  if (isTuring) {
    if (ex.hasSolution === false) {
      if (ex.turingSolution) {
        addError(`${prefix}.turingSolution`, 'Unsolved exercise (hasSolution: false) must leave turingSolution empty');
      }
      if (ex.provenance !== 'missing-solution') {
        addError(`${prefix}.provenance`, 'Unsolved exercise must have provenance "missing-solution"');
      }
    } else {
      if (!ex.turingSolution) {
        addError(`${prefix}.turingSolution`, 'Solved Module 3 exercise must define turingSolution');
      } else {
        validateTuringSolution(ex.turingSolution, `${prefix}.turingSolution`);
      }
      ex.alternativeTuringSolutions?.forEach((alt, altIdx) => {
        const altPrefix = `${prefix}.alternativeTuringSolutions[${altIdx}]`;
        validateNonEmpty(alt.title, `${altPrefix}.title`);
        validateTuringSolution(alt.solution, `${altPrefix}.solution`);
      });
    }
    return;
  }

  if (!ex.workedExample) {
    addError(`${prefix}.workedExample`, 'Midterm 1 exercise requires workedExample');
  }
  validateNonEmpty(ex.hint, `${prefix}.hint`);
  validateNonEmpty(ex.intuition, `${prefix}.intuition`);

  if (ex.flavors.length === 0) {
    addError(`${prefix}.flavors`, 'Expected at least one construction flavor');
  }

  checkNoLegacyNotation(ex.formalDefinition, `${prefix}.formalDefinition`);
  checkProseMath(ex.hint, `${prefix}.hint`);
  checkProseMath(ex.intuition, `${prefix}.intuition`);

  checkNoLegacyNotation(ex.statementProse, `${prefix}.statementProse`);
  checkNoLegacyNotation(ex.hint, `${prefix}.hint`);
  checkNoLegacyNotation(ex.intuition, `${prefix}.intuition`);

  if (!ex.construction || !ex.proof) {
    addError(`${prefix}`, 'Midterm 1 exercise requires construction and proof');
  } else {
    validateConstruction(ex.construction, `${prefix}.construction`);
    validateProof(ex.proof, `${prefix}.proof`);
  }

  // Alternative solutions
  ex.alternativeSolutions?.forEach((alt, altIdx) => {
    const altPrefix = `${prefix}.alternativeSolutions[${altIdx}]`;
    validateNonEmpty(alt.title, `${altPrefix}.title`);
    validateNonEmpty(alt.intuition, `${altPrefix}.intuition`);
    checkProseMath(alt.intuition, `${altPrefix}.intuition`);
    checkNoLegacyNotation(alt.intuition, `${altPrefix}.intuition`);
    validateConstruction(alt.construction, `${altPrefix}.construction`);
    validateProof(alt.proof, `${altPrefix}.proof`);
  });

  // Provenance / Old Comparison checks
  if (ex.provenance === 'rewritten-y2y3') {
    if (!ex.oldComparison) {
      addError(
        `${prefix}.oldComparison`,
        'Exercise with provenance "rewritten-y2y3" must include oldComparison'
      );
    } else if (ex.oldComparison.oldProofSteps.length === 0) {
      addError(
        `${prefix}.oldComparison.oldProofSteps`,
        'oldComparison.oldProofSteps must be non-empty'
      );
    }
  }

  if (ex.oldComparison) {
    const ocPrefix = `${prefix}.oldComparison`;
    validateNonEmpty(ex.oldComparison.sourceLabel, `${ocPrefix}.sourceLabel`);
    checkProseMath(ex.oldComparison.oldConstructionSummary, `${ocPrefix}.oldConstructionSummary`);
    ex.oldComparison.oldProofSteps.forEach((step, sIdx) => {
      validateNonEmpty(step.formula, `${ocPrefix}.oldProofSteps[${sIdx}].formula`);
      checkKatexRaw(step.formula, `${ocPrefix}.oldProofSteps[${sIdx}].formula`);
      checkProseMath(step.justification, `${ocPrefix}.oldProofSteps[${sIdx}].justification`);
    });
    ex.oldComparison.styleShiftNotes.forEach((note, nIdx) => {
      validateNonEmpty(note, `${ocPrefix}.styleShiftNotes[${nIdx}]`);
      checkProseMath(note, `${ocPrefix}.styleShiftNotes[${nIdx}]`);
    });
  }
}

function main() {
  console.log(
    `Verifying ${EXERCISES.length} exercises (${MIDTERM1_EXERCISES.length} M1 + ${MIDTERM2_EXERCISES.length} M2 + ${MIDTERM3_EXERCISES.length} M3) and Guides...`
  );

  if (MIDTERM1_EXERCISES.length !== 60) {
    addError('MIDTERM1_EXERCISES', `Expected exactly 60 Midterm 1 exercises, got ${MIDTERM1_EXERCISES.length}`);
  }
  if (MIDTERM2_EXERCISES.length !== 38) {
    addError('MIDTERM2_EXERCISES', `Expected exactly 38 Midterm 2 exercises, got ${MIDTERM2_EXERCISES.length}`);
  }
  if (MIDTERM3_EXERCISES.length !== 28) {
    addError('MIDTERM3_EXERCISES', `Expected exactly 28 Module 3 exercises, got ${MIDTERM3_EXERCISES.length}`);
  }

  const seenIds = new Set<string>();
  EXERCISES.forEach((ex, idx) => {
    if (seenIds.has(ex.id)) {
      addError(`Exercise[${idx}]`, `Duplicate exercise ID: "${ex.id}"`);
    }
    seenIds.add(ex.id);
    validateExercise(ex, idx);
  });

  // Validate EXAM_GUIDE
  EXAM_GUIDE.proofTemplateSteps.forEach((step, idx) => {
    const ctx = `EXAM_GUIDE.proofTemplateSteps[${idx}]`;
    validateNonEmpty(step.title, `${ctx}.title`);
    validateNonEmpty(step.summary, `${ctx}.summary`);
    validateNonEmpty(step.exampleLatex, `${ctx}.exampleLatex`);
    checkProseMath(step.summary, `${ctx}.summary`);
    checkKatexRaw(step.exampleLatex, `${ctx}.exampleLatex`);
    checkNoLegacyNotation(step.exampleLatex, `${ctx}.exampleLatex`);
    step.tips.forEach((tip, tIdx) => {
      checkProseMath(tip, `${ctx}.tips[${tIdx}]`);
    });
  });

  EXAM_GUIDE.turnstileProperties.forEach((prop, idx) => {
    const ctx = `EXAM_GUIDE.turnstileProperties[${idx}]`;
    validateNonEmpty(prop.name, `${ctx}.name`);
    validateNonEmpty(prop.formula, `${ctx}.formula`);
    checkKatexRaw(prop.formula, `${ctx}.formula`);
    checkProseMath(prop.intuition, `${ctx}.intuition`);
    checkProseMath(prop.whenToUse, `${ctx}.whenToUse`);
  });

  EXAM_GUIDE.patternMatrix.forEach((row, idx) => {
    const ctx = `EXAM_GUIDE.patternMatrix[${idx}]`;
    validateNonEmpty(row.title, `${ctx}.title`);
    checkKatexRaw(row.stateShape, `${ctx}.stateShape`);
    checkProseMath(row.whenToUse, `${ctx}.whenToUse`);
    checkProseMath(row.keyTrick, `${ctx}.keyTrick`);
    if (row.exampleExerciseIds.length === 0) {
      addError(`${ctx}.exampleExerciseIds`, 'Expected at least one exampleExerciseId');
    }
    row.exampleExerciseIds.forEach((id) => {
      if (!seenIds.has(id)) {
        addError(`${ctx}.exampleExerciseIds`, `Unknown exercise ID "${id}"`);
      }
    });
  });

  EXAM_GUIDE.rubricChecklist.forEach((item, idx) => {
    const ctx = `EXAM_GUIDE.rubricChecklist[${idx}]`;
    validateNonEmpty(item.id, `${ctx}.id`);
    validateNonEmpty(item.criterion, `${ctx}.criterion`);
    checkProseMath(item.criterion, `${ctx}.criterion`);
    checkProseMath(item.whyItMatters, `${ctx}.whyItMatters`);
  });

  EXAM_GUIDE.realExamPitfalls.forEach((pitfall, idx) => {
    const ctx = `EXAM_GUIDE.realExamPitfalls[${idx}]`;
    validateNonEmpty(pitfall.title, `${ctx}.title`);
    checkKatexRaw(pitfall.badExample, `${ctx}.badExample`);
    checkKatexRaw(pitfall.goodExample, `${ctx}.goodExample`);
    checkProseMath(pitfall.explanation, `${ctx}.explanation`);
  });

  // Validate PROOF_BOILERPLATE
  PROOF_BOILERPLATE.definitionReferences.forEach((item, idx) => {
    const ctx = `PROOF_BOILERPLATE.definitionReferences[${idx}] (${item.id})`;
    validateNonEmpty(item.phrase, `${ctx}.phrase`);
    validateNonEmpty(item.formalDefinitionLatex, `${ctx}.formalDefinitionLatex`);
    checkProseMath(item.phrase, `${ctx}.phrase`);
    checkKatexRaw(item.formalDefinitionLatex, `${ctx}.formalDefinitionLatex`);
    checkProseMath(item.bridgesFrom, `${ctx}.bridgesFrom`);
    checkProseMath(item.bridgesTo, `${ctx}.bridgesTo`);
    checkProseMath(item.whenInSubset, `${ctx}.whenInSubset`);
    checkProseMath(item.whenInSuperset, `${ctx}.whenInSuperset`);
  });

  PROOF_BOILERPLATE.pipelineComparison.forEach((row, idx) => {
    const ctx = `PROOF_BOILERPLATE.pipelineComparison[${idx}]`;
    checkProseMath(row.subsetAction, `${ctx}.subsetAction`);
    checkProseMath(row.supersetAction, `${ctx}.supersetAction`);
  });

  PROOF_BOILERPLATE.languageRoles.forEach((card, idx) => {
    const ctx = `PROOF_BOILERPLATE.languageRoles[${idx}]`;
    checkProseMath(card.setNotation, `${ctx}.setNotation`);
    checkProseMath(card.automatonNotation, `${ctx}.automatonNotation`);
    checkProseMath(card.whichWordsLiveHere, `${ctx}.whichWordsLiveHere`);
    checkProseMath(card.machineAction, `${ctx}.machineAction`);
    checkProseMath(card.commonConfusionNote, `${ctx}.commonConfusionNote`);
  });

  PROOF_BOILERPLATE.flavorBoilerplates.forEach((fb, idx) => {
    const ctx = `PROOF_BOILERPLATE.flavorBoilerplates[${idx}] (${fb.id})`;
    if (!seenIds.has(fb.exampleExerciseId)) {
      addError(`${ctx}.exampleExerciseId`, `Unknown exercise ID "${fb.exampleExerciseId}"`);
    }
    checkProseMath(fb.whenToUse, `${ctx}.whenToUse`);
    for (const [label, setup] of [
      ['setupTemplate', fb.setupTemplate],
      ['setupExample', fb.setupExample],
    ] as const) {
      checkProseMath(setup.assumptions, `${ctx}.${label}.assumptions`);
      checkKatexRaw(setup.tupleDefinition, `${ctx}.${label}.tupleDefinition`);
      checkProseMath(setup.closingLine, `${ctx}.${label}.closingLine`);
      setup.transitions.forEach((rule, rIdx) => {
        checkKatexRaw(rule.lhs, `${ctx}.${label}.transitions[${rIdx}].lhs`);
        checkKatexRaw(rule.rhs, `${ctx}.${label}.transitions[${rIdx}].rhs`);
        if (rule.condition) {
          checkKatexRaw(rule.condition, `${ctx}.${label}.transitions[${rIdx}].condition`);
        }
      });
    }
    fb.subsetSteps.forEach((step, sIdx) => {
      checkProseMath(step.citationTrigger, `${ctx}.subsetSteps[${sIdx}].citationTrigger`);
      checkProseMath(step.templateText, `${ctx}.subsetSteps[${sIdx}].templateText`);
      checkProseMath(step.exampleText, `${ctx}.subsetSteps[${sIdx}].exampleText`);
      checkNoLegacyNotation(step.templateText, `${ctx}.subsetSteps[${sIdx}].templateText`);
      checkNoLegacyNotation(step.exampleText, `${ctx}.subsetSteps[${sIdx}].exampleText`);
    });
    fb.supersetSteps.forEach((step, sIdx) => {
      checkProseMath(step.citationTrigger, `${ctx}.supersetSteps[${sIdx}].citationTrigger`);
      checkProseMath(step.templateText, `${ctx}.supersetSteps[${sIdx}].templateText`);
      checkProseMath(step.exampleText, `${ctx}.supersetSteps[${sIdx}].exampleText`);
      checkNoLegacyNotation(step.templateText, `${ctx}.supersetSteps[${sIdx}].templateText`);
      checkNoLegacyNotation(step.exampleText, `${ctx}.supersetSteps[${sIdx}].exampleText`);
    });
  });

  // Validate PUMPING_BOILERPLATE and PUMPING_GUIDE
  checkKatexRaw(PUMPING_BOILERPLATE.lemmaStatement, 'PUMPING_BOILERPLATE.lemmaStatement');
  checkKatexRaw(PUMPING_BOILERPLATE.contrapositionStatement, 'PUMPING_BOILERPLATE.contrapositionStatement');
  if (!seenIds.has(PUMPING_BOILERPLATE.workedExampleId)) {
    addError('PUMPING_BOILERPLATE.workedExampleId', `Unknown ID "${PUMPING_BOILERPLATE.workedExampleId}"`);
  }
  PUMPING_BOILERPLATE.boilerplateLines.forEach((line, i) => {
    checkProseMath(line, `PUMPING_BOILERPLATE.boilerplateLines[${i}]`);
  });
  PUMPING_BOILERPLATE.wordChoiceTips.forEach((tip, i) => {
    if (tip.badExample) checkKatexRaw(tip.badExample, `PUMPING_BOILERPLATE.wordChoiceTips[${i}].badExample`);
    if (tip.goodExample) checkKatexRaw(tip.goodExample, `PUMPING_BOILERPLATE.wordChoiceTips[${i}].goodExample`);
    checkProseMath(tip.explanation, `PUMPING_BOILERPLATE.wordChoiceTips[${i}].explanation`);
  });
  PUMPING_BOILERPLATE.caseDistinctionRules.forEach((rule, i) => {
    checkProseMath(rule, `PUMPING_BOILERPLATE.caseDistinctionRules[${i}]`);
  });

  checkKatexRaw(PUMPING_GUIDE.regularLemmaStatement, 'PUMPING_GUIDE.regularLemmaStatement');
  checkProseMath(PUMPING_GUIDE.parseTreeSketchSummary, 'PUMPING_GUIDE.parseTreeSketchSummary');
  PUMPING_GUIDE.cflClosureFacts.forEach((f, i) => {
    checkProseMath(f.operation, `PUMPING_GUIDE.cflClosureFacts[${i}].operation`);
    checkProseMath(f.witnessOrReason, `PUMPING_GUIDE.cflClosureFacts[${i}].witnessOrReason`);
  });
  PUMPING_GUIDE.markingGuidelines.forEach((m, i) => {
    checkProseMath(m.detail, `PUMPING_GUIDE.markingGuidelines[${i}].detail`);
  });
  PUMPING_GUIDE.commonMistakes.forEach((m, i) => {
    checkKatexRaw(m.badExample, `PUMPING_GUIDE.commonMistakes[${i}].badExample`);
    checkKatexRaw(m.goodExample, `PUMPING_GUIDE.commonMistakes[${i}].goodExample`);
    checkProseMath(m.explanation, `PUMPING_GUIDE.commonMistakes[${i}].explanation`);
  });

  // Validate TURING_BOILERPLATE and TURING_GUIDE
  if (!seenIds.has(TURING_BOILERPLATE.workedExampleId)) {
    addError('TURING_BOILERPLATE.workedExampleId', `Unknown ID "${TURING_BOILERPLATE.workedExampleId}"`);
  }
  TURING_BOILERPLATE.turingReductionLines.forEach((line, i) => {
    checkProseMath(line, `TURING_BOILERPLATE.turingReductionLines[${i}]`);
  });
  TURING_BOILERPLATE.manyOneReductionLines.forEach((line, i) => {
    checkProseMath(line, `TURING_BOILERPLATE.manyOneReductionLines[${i}]`);
  });
  TURING_BOILERPLATE.fiveMachinesBreakdown.forEach((item, i) => {
    checkKatexRaw(item.symbol, `TURING_BOILERPLATE.fiveMachinesBreakdown[${i}].symbol`);
    checkProseMath(item.notes, `TURING_BOILERPLATE.fiveMachinesBreakdown[${i}].notes`);
  });
  TURING_BOILERPLATE.methodComparison.forEach((row, i) => {
    checkProseMath(row.turingReduction, `TURING_BOILERPLATE.methodComparison[${i}].turingReduction`);
    checkProseMath(row.manyOneReduction, `TURING_BOILERPLATE.methodComparison[${i}].manyOneReduction`);
  });

  checkKatexRaw(TURING_GUIDE.decidableDefinition, 'TURING_GUIDE.decidableDefinition');
  checkKatexRaw(TURING_GUIDE.recognizableDefinition, 'TURING_GUIDE.recognizableDefinition');
  checkKatexRaw(TURING_GUIDE.manyOneDefinition, 'TURING_GUIDE.manyOneDefinition');
  TURING_GUIDE.arithmeticalHierarchy.forEach((t, i) => {
    checkKatexRaw(t.level, `TURING_GUIDE.arithmeticalHierarchy[${i}].level`);
    checkKatexRaw(t.examples, `TURING_GUIDE.arithmeticalHierarchy[${i}].examples`);
    checkProseMath(t.meaning, `TURING_GUIDE.arithmeticalHierarchy[${i}].meaning`);
  });
  TURING_GUIDE.decidabilityFacts.forEach((f, i) => {
    checkKatexRaw(f.claim, `TURING_GUIDE.decidabilityFacts[${i}].claim`);
    checkProseMath(f.explanation, `TURING_GUIDE.decidabilityFacts[${i}].explanation`);
  });
  TURING_GUIDE.markingGuidelines.forEach((m, i) => {
    checkProseMath(m.detail, `TURING_GUIDE.markingGuidelines[${i}].detail`);
  });
  TURING_GUIDE.commonMistakes.forEach((m, i) => {
    checkKatexRaw(m.badExample, `TURING_GUIDE.commonMistakes[${i}].badExample`);
    checkKatexRaw(m.goodExample, `TURING_GUIDE.commonMistakes[${i}].goodExample`);
    checkProseMath(m.explanation, `TURING_GUIDE.commonMistakes[${i}].explanation`);
  });

  if (errors.length > 0) {
    console.error(`\nVerification FAILED with ${errors.length} error(s):\n`);
    for (const err of errors) {
      console.error(`- [${err.context}] ${err.message}`);
      if (err.snippet) {
        console.error(`  Snippet: ${err.snippet}`);
      }
    }
    process.exit(1);
  }

  console.log(`All ${EXERCISES.length} exercises (${MIDTERM1_EXERCISES.length} M1 + ${MIDTERM2_EXERCISES.length} M2 + ${MIDTERM3_EXERCISES.length} M3), KaTeX expressions, references, and notation checks PASSED.`);
}

main();
