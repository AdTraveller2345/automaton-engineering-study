export type ExerciseCategory =
  | 'foundations'
  | 'unary-basic'
  | 'unary-advanced'
  | 'binary'
  | 'challenges';

export type ProofProvenance =
  | 'official-2026'
  | 'rewritten-y2y3'
  | 'newly-authored';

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

export interface Exercise {
  id: string;
  title: string;
  aliases?: string[];
  category: ExerciseCategory;
  difficulty: Difficulty;
  provenance: ProofProvenance;
  flavors: ConstructionFlavor[];
  sources: SourceRef[];
  disambiguationNote?: string;
  statementProse: string;
  formalDefinition: string;
  workedExample: WorkedExample;
  hint: string;
  intuition: string;
  construction: FormalConstruction;
  proof: Proof2026;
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

export const CATEGORY_LABELS: Record<ExerciseCategory, string> = {
  foundations: 'Foundations',
  'unary-basic': 'Unary: Quotients & Deletions',
  'unary-advanced': 'Unary: Mutations & Rotations',
  binary: 'Binary Operations',
  challenges: '🌶 Challenges & Non-Closure',
};

export const PROVENANCE_LABELS: Record<ProofProvenance, string> = {
  'official-2026': 'Official 2026',
  'rewritten-y2y3': 'Rewritten from Y2–Y3',
  'newly-authored': 'Newly Authored',
};

export const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  standard: 'Standard',
  extended: '★ Extended',
  challenge: '🌶 Challenge',
  'non-closure': '✕ Non-Closure',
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
