export type MidtermId = 'midterm1' | 'midterm2';

export type ExerciseCategory =
  | 'foundations'
  | 'unary-basic'
  | 'unary-advanced'
  | 'binary'
  | 'challenges'
  | 'pl-core'
  | 'pl-counting'
  | 'pl-structural'
  | 'pl-variants';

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

export const MIDTERM_LABELS: Record<MidtermId, string> = {
  midterm1: 'Midterm 1: Automaton Engineering',
  midterm2: 'Midterm 2: Pumping Lemma',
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
