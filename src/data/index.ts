import { FOUNDATIONS_EXERCISES } from './foundations';
import { UNARY_BASIC_EXERCISES } from './unaryBasic';
import { UNARY_ADVANCED_EXERCISES } from './unaryAdvanced';
import { BINARY_OPS_EXERCISES } from './binaryOps';
import { CHALLENGE_EXERCISES } from './challenges';
import { EXAM_GUIDE } from './examGuide';
import { PROOF_BOILERPLATE } from './proofBoilerplate';
import { Exercise } from './types';

export const EXERCISES: Exercise[] = [
  ...FOUNDATIONS_EXERCISES,
  ...UNARY_BASIC_EXERCISES,
  ...UNARY_ADVANCED_EXERCISES,
  ...BINARY_OPS_EXERCISES,
  ...CHALLENGE_EXERCISES,
];

export const EXERCISES_BY_ID: Record<string, Exercise> = Object.fromEntries(
  EXERCISES.map((ex) => [ex.id, ex])
);

export function getExerciseById(id: string): Exercise | undefined {
  return EXERCISES_BY_ID[id];
}

export { EXAM_GUIDE, PROOF_BOILERPLATE };
export * from './types';
