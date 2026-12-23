export type MidtermId = 'midterm1' | 'midterm2' | 'midterm3';

export type ExerciseCategory =
  | 'foundations'
  | 'unary-basic'
  | 'unary-advanced'
  | 'binary'
  | 'challenges'
  | 'pl-core'
  | 'pl-counting'
  | 'pl-structural'
  | 'pl-variants'
  | 'tm-sheet6'
  | 'tm-re-decidable'
  | 'tm-exams';

export type ProofProvenance =
  | 'official-2026'
  | 'rewritten-y2y3'
  | 'newly-authored'
  | 'model-archive'
  | 'missing-solution';

export type PumpingTechnique =
  | 'case-counting'
  | 'substring-window'
  | 'pumping-down'
  | 'pumping-up'
  | 'inequality-bound'
  | 'palindrome-mirror'
  | 'classification-cfg'
  | 'closure-variant';

export type TuringTechnique =
  | 'turing-reduction'
  | 'many-one-reduction'
  | 'etm-allcfg-reduction'
  | 'decidable-re'
  | 're-closure'
  | 'accept-reject-diverge';

export type Difficulty =
  | 'standard'
  | 'extended'
  | 'challenge'
  | 'non-closure';

export type ConstructionFlavor =
  | 'new-start-final'
  | 'multi-copy'
  | 'product'
  | 'reversal'
  | 'quotient-shift'
  | 'symbol-memory'
  | 'dual-track'
  | 'transformation-monoid'
  | 'non-closure';

export interface SourceRef {
  label: string;
  file: string;
  year?: string;
  isExam?: boolean;
}

export interface TransitionRule {
  lhs: string;
  rhs: string;
  condition?: string;
}

export interface FormalConstruction {
  label?: string;
  model: 'DFA' | 'NFA';
  assumptions: string;
  tupleDefinition: string;
  transitions: TransitionRule[];
  notes?: string;
}

export interface AuxiliaryLemma {
  statement: string;
  proof: string;
}

export interface Proof2026 {
  kind: 'equivalence' | 'non-closure';
  auxiliaryLemma?: AuxiliaryLemma;
  subsetProof?: string;
  supersetProof?: string;
  nonClosureProof?: string;
  conclusion: string;
}

export interface OldProofStep {
  formula: string;
  justification?: string;
}

export interface OldStyleComparison {
  sourceLabel: string;
  oldConstructionSummary?: string;
  oldProofSteps: OldProofStep[];
  styleShiftNotes: string[];
}

export interface AlternativeSolution {
  title: string;
  intuition: string;
  construction: FormalConstruction;
  proof: Proof2026;
}

export interface WorkedExample {
  input: string;
  output: string;
  explanation: string;
}

export interface PumpingCase {
  label: string;
  pumpedIndex: string;
  argument: string;
}

export interface PumpingSubPart {
  partLabel: string;
  definition: string;
  verdict?: 'cfl' | 'non-cfl' | 'regular' | 'non-regular' | 'linear-lemma' | 'true' | 'false' | 'flawed' | 'unsolved';
  solutionText?: string;
  chosenWord?: string;
  cases?: PumpingCase[];
  conclusion?: string;
}

export interface PumpingSolution {
  lemmaKind: 'cfl' | 'regular' | 'linear-cfl' | 'mixed';
  setupText: string;
  chosenWord?: string;
  wordJustification?: string;
  cases?: PumpingCase[];
  subParts?: PumpingSubPart[];
  proseProof?: string;
  conclusion: string;
}

export interface AlternativePumpingSolution {
  title: string;
  source?: string;
  solution: PumpingSolution;
}

export interface TuringSubPart {
  partLabel: string;
  prompt?: string;
  verdict?:
    | 'undecidable'
    | 'decidable'
    | 're'
    | 'co-re'
    | 'neither'
    | 'non-re'
    | 'proved'
    | 'unsolved';
  reductionMethod?: string;
  solutionText?: string;
  outerMachineTitle?: string;
  outerMachineSpec?: string;
  innerMachineTitle?: string;
  innerMachineSpec?: string;
  cases?: { label: string; argument: string }[];
  conclusion?: string;
}

export interface TuringSolution {
  proofKind:
    | 'turing-reduction'
    | 'many-one-reduction'
    | 'decidability-construction'
    | 're-closure'
    | 'diagonalization'
    | 'mixed-parts';
  knownProblem?: string;
  assumptionAndSetup: string;
  outerMachineTitle?: string;
  outerMachineSpec?: string;
  innerMachineTitle?: string;
  innerMachineSpec?: string;
  verificationCases?: { label: string; argument: string }[];
  equivalenceSteps?: { formula: string; justification?: string }[];
  subParts?: TuringSubPart[];
  conclusion: string;
}

export interface AlternativeTuringSolution {
  title: string;
  source?: string;
  solution: TuringSolution;
}

export interface Exercise {
  id: string;
  midterm?: MidtermId;
  title: string;
  aliases?: string[];
  category: ExerciseCategory;
  difficulty: Difficulty;
  provenance: ProofProvenance;
  flavors: ConstructionFlavor[];
  pumpingTechniques?: PumpingTechnique[];
  turingTechniques?: TuringTechnique[];
  sources: SourceRef[];
  disambiguationNote?: string;
  statementProse: string;
  formalDefinition: string;
  promptHint?: string;
  hasSolution?: boolean;
  workedExample?: WorkedExample;
  hint?: string;
  intuition?: string;
  construction?: FormalConstruction;
  proof?: Proof2026;
  pumpingSolution?: PumpingSolution;
  alternativePumpingSolutions?: AlternativePumpingSolution[];
  turingSolution?: TuringSolution;
  alternativeTuringSolutions?: AlternativeTuringSolution[];
  alternativeSolutions?: AlternativeSolution[];
  oldComparison?: OldStyleComparison;
}

export type MasteryStatus = 'unstarted' | 'reviewing' | 'mastered';

export interface ExamGuideData {
  proofTemplateSteps: {
    stepNumber: number;
    title: string;
    summary: string;
    exampleLatex: string;
    tips: string[];
  }[];
  turnstileProperties: {
    name: string;
    formula: string;
    intuition: string;
    whenToUse: string;
  }[];
  patternMatrix: {
    flavor: ConstructionFlavor;
    title: string;
    stateShape: string;
    whenToUse: string;
    keyTrick: string;
    exampleExerciseIds: string[];
  }[];
  rubricChecklist: {
    id: string;
    criterion: string;
    source: string;
    whyItMatters: string;
  }[];
  realExamPitfalls: {
    title: string;
    source: string;
    badExample: string;
    goodExample: string;
    explanation: string;
  }[];
}

export type BoilerplatePhase = 'unpack' | 'split' | 'switch' | 'glue' | 'conclude';

export type MachineContextTag = 'N' | 'D' | 'N->D' | 'D->N' | 'set';

export interface BoilerplateStep {
  phase: BoilerplatePhase;
  phaseLabel: string;
  machineContext: MachineContextTag;
  citationTrigger: string;
  templateText: string;
  exampleText: string;
  whyHere: string;
}

export interface BoilerplateSetupBlock {
  assumptions: string;
  tupleDefinition: string;
  transitions: TransitionRule[];
  closingLine: string;
}

export interface FlavorBoilerplate {
  id: string;
  title: string;
  subtitle: string;
  flavor: ConstructionFlavor;
  exampleExerciseId: string;
  exampleName: string;
  whenToUse: string;
  setupTemplate: BoilerplateSetupBlock;
  setupExample: BoilerplateSetupBlock;
  subsetSteps: BoilerplateStep[];
  supersetSteps: BoilerplateStep[];
  copyablePlainText: string;
  copyableLatex: string;
}

export interface DefinitionReferenceItem {
  id: string;
  phrase: string;
  sourceSlide: string;
  formalDefinitionLatex: string;
  bridgesFrom: string;
  bridgesTo: string;
  whenInSubset: string;
  whenInSuperset: string;
}

export interface PipelineComparisonRow {
  stage: string;
  phase: BoilerplatePhase;
  subsetAction: string;
  subsetMachine: string;
  supersetAction: string;
  supersetMachine: string;
}

export interface LanguageRoleCard {
  role: string;
  setNotation: string;
  automatonNotation: string;
  whichWordsLiveHere: string;
  machineAction: string;
  commonConfusionNote: string;
}

export interface ProofBoilerplateData {
  definitionReferences: DefinitionReferenceItem[];
  pipelineComparison: PipelineComparisonRow[];
  languageRoles: LanguageRoleCard[];
  flavorBoilerplates: FlavorBoilerplate[];
}

export interface PumpingBoilerplateTemplate {
  id: string;
  title: string;
  subtitle: string;
  lemmaStatement: string;
  contrapositionStatement: string;
  boilerplateLines: string[];
  copyablePlainText: string;
  copyableLatex: string;
  wordChoiceTips: { title: string; badExample?: string; goodExample?: string; explanation: string }[];
  caseDistinctionRules: string[];
  workedExampleId: string;
}

export interface PumpingGuideData {
  lemmaStatement: string;
  contrapositionStatement: string;
  regularLemmaStatement: string;
  parseTreeSketchSummary: string;
  cflClosureFacts: { operation: string; closed: boolean; witnessOrReason: string }[];
  markingGuidelines: { id: string; criterion: string; detail: string }[];
  scoreBands: { grade: string; points: string; summary: string }[];
  commonMistakes: { title: string; source: string; badExample: string; goodExample: string; explanation: string }[];
}

export interface TuringBoilerplateTemplate {
  id: string;
  title: string;
  subtitle: string;
  turingReductionLines: string[];
  manyOneReductionLines: string[];
  copyableTuringPlainText: string;
  copyableTuringLatex: string;
  copyableManyOnePlainText: string;
  copyableManyOneLatex: string;
  fiveMachinesBreakdown: { symbol: string; role: string; notes: string }[];
  methodComparison: { aspect: string; turingReduction: string; manyOneReduction: string }[];
  workedExampleId: string;
}

export interface TuringGuideData {
  decidableDefinition: string;
  recognizableDefinition: string;
  manyOneDefinition: string;
  arithmeticalHierarchy: { level: string; examples: string; meaning: string }[];
  decidabilityFacts: { claim: string; status: string; explanation: string }[];
  markingGuidelines: { id: string; criterion: string; detail: string }[];
  scoreBands: { grade: string; points: string; summary: string }[];
  commonMistakes: {
    title: string;
    source: string;
    badExample: string;
    goodExample: string;
    explanation: string;
  }[];
}

export const MIDTERM_LABELS: Record<MidtermId, string> = {
  midterm1: 'Midterm 1: Automaton Engineering',
  midterm2: 'Midterm 2: Pumping Lemma',
  midterm3: 'Module 3: Turing Machines & Undecidability',
};

export const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  foundations: 'Foundations',
  'unary-basic': 'Unary: Quotients & Deletions',
  'unary-advanced': 'Unary: Mutations & Rotations',
  binary: 'Binary Operations',
  challenges: '🌶 Challenges & Non-Closure',
  'pl-core': 'Core & Multi-Block',
  'pl-counting': 'Nonlinear & Counting Bounds',
  'pl-structural': 'Palindromes & Substrings',
  'pl-variants': 'Mixed Classification & Variants',
  'tm-sheet6': 'Sheet 6: Undecidability & Reductions',
  'tm-re-decidable': 'Decidability, RE & Enumerators',
  'tm-exams': 'Past Exam TM Reductions',
};

export const PROVENANCE_LABELS: Record<ProofProvenance, string> = {
  'official-2026': 'Official 2026',
  'rewritten-y2y3': 'Rewritten from Y2–Y3',
  'newly-authored': 'Newly Authored',
  'model-archive': 'Official Model Answer / Archive',
  'missing-solution': 'No Solution Available Yet',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  standard: 'Standard',
  extended: '★ Extended',
  challenge: '🌶 Challenge',
  'non-closure': '✕ Non-Closure',
};

export const PUMPING_TECHNIQUE_LABELS: Record<PumpingTechnique, string> = {
  'case-counting': 'Symbol-Count Cases (#(vy))',
  'substring-window': 'Window Bound (|vxy| ≤ p)',
  'pumping-down': 'Pump Down (i = 0)',
  'pumping-up': 'Pump Up (i = 2)',
  'inequality-bound': 'Quadratic / Exponential Bounds',
  'palindrome-mirror': 'Symmetry / Separator Split',
  'classification-cfg': 'Mixed CFL vs. Non-CFL',
  'closure-variant': 'Closure / Linear / Pumpable Variant',
};

export const TURING_TECHNIQUE_LABELS: Record<TuringTechnique, string> = {
  'turing-reduction': 'Turing Reduction (A_TM ≤T B)',
  'many-one-reduction': 'Many-One Reduction (≤m)',
  'etm-allcfg-reduction': 'Reduction from E_TM / All_CFG',
  'decidable-re': 'Decidability / RE / Enumerator',
  're-closure': 'RE Closure & Completeness',
  'accept-reject-diverge': 'Accept / Reject / Diverge Control',
};

export const FLAVOR_LABELS: Record<ConstructionFlavor, string> = {
  'new-start-final': 'New Start / Final',
  'multi-copy': 'Multi-Copy (Stages)',
  product: 'Product (Parallel)',
  reversal: 'Reversal',
  'quotient-shift': 'Quotient / Shift',
  'symbol-memory': 'Symbol Memory (Q × Σ)',
  'dual-track': 'Dual-Track / Split Guess',
  'transformation-monoid': 'Transformation Monoid',
  'non-closure': 'Non-Closure Witness',
};
