import { FOUNDATIONS_EXERCISES } from './foundations';
import { UNARY_BASIC_EXERCISES } from './unaryBasic';
import { UNARY_ADVANCED_EXERCISES } from './unaryAdvanced';
import { BINARY_OPS_EXERCISES } from './binaryOps';
import { CHALLENGE_EXERCISES } from './challenges';
import { PUMPING_LEMMA_EXERCISES } from './pumpingLemma';
import { TURING_MACHINE_EXERCISES } from './turingMachines';
import { EXAM_GUIDE } from './examGuide';
import { PROOF_BOILERPLATE } from './proofBoilerplate';
import { PUMPING_BOILERPLATE, PUMPING_GUIDE } from './pumpingGuide';
import { TURING_BOILERPLATE, TURING_GUIDE } from './turingGuide';
import { Exercise } from './types';

export const MIDTERM1_EXERCISES: Exercise[] = [
  ...FOUNDATIONS_EXERCISES,
  ...UNARY_BASIC_EXERCISES,
  ...UNARY_ADVANCED_EXERCISES,
  ...BINARY_OPS_EXERCISES,
  ...CHALLENGE_EXERCISES,
].map((ex) => ({ ...ex, midterm: 'midterm1' as const, hasSolution: true }));

export const MIDTERM2_EXERCISES: Exercise[] = PUMPING_LEMMA_EXERCISES.map((ex) => ({
  ...ex,
  midterm: 'midterm2' as const,
  hasSolution: ex.hasSolution ?? Boolean(ex.pumpingSolution),
}));

export const MIDTERM3_EXERCISES: Exercise[] = TURING_MACHINE_EXERCISES.map((ex) => ({
  ...ex,
  midterm: 'midterm3' as const,
  hasSolution: ex.hasSolution ?? Boolean(ex.turingSolution),
}));

export const EXERCISES: Exercise[] = [
  ...MIDTERM1_EXERCISES,
  ...MIDTERM2_EXERCISES,
  ...MIDTERM3_EXERCISES,
];

export const EXERCISES_BY_ID: Record<string, Exercise> = Object.fromEntries(
  EXERCISES.map((ex) => [ex.id, ex])
);

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES_BY_ID[id];
}

export {
  EXAM_GUIDE,
  PROOF_BOILERPLATE,
  PUMPING_BOILERPLATE,
  PUMPING_GUIDE,
  TURING_BOILERPLATE,
  TURING_GUIDE,
};
export * from './types';
