import { Exercise } from './types';

export const TURING_MACHINE_EXERCISES: Exercise[] = [
  // =========================================================================
  // EXERCISE SHEET 6 & SELECTED SOLUTIONS 6 (2026-2027)
  // =========================================================================
  {
    id: 'tm-s6-ex1-revclosed',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 1: Reversal-Closed TMs (RevClosed_TM)',
    aliases: ['RevClosed_{\\mathrm{TM}}', 'Sipser 5.25', 'Resit 2020 Q3'],
    category: 'tm-sheet6',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 & Selected Solutions 6 (Ex. 1)', file: 'exercises/Exercises/selectedsolutions6.pdf', year: '2026' },
      { label: 'Collected Exam Questions Q5 (Sipser 5.25 / 5.9)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
      { label: 'Resit Exam 2020 Q3 (E_TM variant)', file: 'automatay3/homewor_folder/Homework/Exams/exam-and-elab-2020-resit.pdf', year: '2020', isExam: true },
    ],
    statementProse: String.raw`Prove that the language $\mathit{RevClosed}_{\mathrm{TM}}$ given by
$$\mathit{RevClosed}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall x:\; \text{if TM } M \text{ accepts input } x \text{ then } M \text{ accepts input } x^R \}$$
is undecidable by reduction from $\mathcal{A}_{\mathrm{TM}}$.`,
    formalDefinition: String.raw`\mathit{RevClosed}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall x:\; \text{if TM } M \text{ accepts } x \text{ then } M \text{ accepts } x^R \}`,
    workedExample: {
      input: String.raw`\langle M \rangle \text{ with } \mathcal{L}(M) = \{100, 001\} \text{ or } \emptyset \in \mathit{RevClosed}_{\mathrm{TM}}`,
      output: String.raw`\langle M \rangle \text{ with } \mathcal{L}(M) = \{100\} \notin \mathit{RevClosed}_{\mathrm{TM}}`,
      explanation: String.raw`To decide $\mathcal{A}_{\mathrm{TM}}$, we hard-code one asymmetric pair ($100$ and $001$): $M'$ unconditionally accepts $100$, and accepts $001$ iff $M$ accepts $w$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose, to arrive at a contradiction, that TM $R$ decides $\mathit{RevClosed}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ as follows (` + '`selectedsolutions6.pdf`' + ` Ex. 1).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$ where $M$ is a TM and $w$ is a word)`,
      outerMachineSpec: String.raw`1. Compute $\langle M' \rangle$ where $M'$ is the TM defined on the right.
2. Run $R$ on $\langle M' \rangle$.
3a. If $R$ accepts $\langle M' \rangle$, then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, then $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. If $x = 100$ then $M'$ accepts $100$.
2. If $x = 001$ then $M'$ runs $M$ on $w$:
   2a. If $M$ accepts $w$ then $M'$ accepts $001$.
   2b. If $M$ rejects $w$ then $M'$ rejects $001$.
3. If $x \neq 100, 001$ then $M'$ diverges on $x$.`,
      verificationCases: [
        {
          label: String.raw`Note on Termination & Case 1: $M$ accepts $w$`,
          argument: String.raw`Note that TM $S$ always terminates, hence $S$ is a decider. If $M$ accepts $w$, then $M'$ only accepts $100$ and $001$. Thus for all $x$, if $M'$ accepts $x$ then it also accepts $x^R$, and therefore $\langle M' \rangle \in \mathit{RevClosed}_{\mathrm{TM}}$. Then $R$ accepts $\langle M' \rangle$ and so $S$ accepts $\langle M, w \rangle$ in step 3a.`,
        },
        {
          label: String.raw`Case 2: $M$ rejects $w$`,
          argument: String.raw`If $M$ rejects $w$, then $M'$ accepts $100$ and $M'$ rejects $001$. Since $M'$ accepts $100$ but does not accept $001 = 100^R$, we have $\langle M' \rangle \notin \mathit{RevClosed}_{\mathrm{TM}}$. Then $R$ rejects $\langle M' \rangle$ and so $S$ rejects $\langle M, w \rangle$ in step 3b.`,
        },
        {
          label: String.raw`Case 3: $M$ diverges on $w$`,
          argument: String.raw`If $M$ diverges on $w$, then $M'$ accepts $100$ and $M'$ diverges on $001$. Since $M'$ accepts $100$ but does not accept $001$, we have $\langle M' \rangle \notin \mathit{RevClosed}_{\mathrm{TM}}$. Then $R$ rejects $\langle M' \rangle$ and so $S$ rejects $\langle M, w \rangle$ in step 3b.`,
        },
      ],
      conclusion: String.raw`Thus, TM $S$ decides $\mathcal{A}_{\mathrm{TM}}$. This cannot be. So, the assumption for TM $R$ to decide $\mathit{RevClosed}_{\mathrm{TM}}$ is false and we conclude that $\mathit{RevClosed}_{\mathrm{TM}}$ is undecidable.`,
    },
    alternativeTuringSolutions: [
      {
        title: 'Collected Q5 Variant (Flip R: Reject Everything Except 01)',
        source: 'collected-exam-level-questions.pdf (Elaboration 5)',
        solution: {
          proofKind: 'turing-reduction',
          knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
          assumptionAndSetup: String.raw`Suppose TM $R$ decides $L = \mathit{RevClosed}_{\mathrm{TM}}$. We construct a TM $S$ that decides $\mathcal{A}_{\mathrm{TM}}$ by letting $M'$ run $M$ on $w$ only on $x = 01$ and reject all other strings (including $10$), then flipping $R$'s decision.`,
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
          outerMachineSpec: String.raw`1. Run $T$ on $\langle M, w \rangle$ to obtain $\langle M' \rangle$.
2. Run $R$ on $\langle M' \rangle$.
3a. If $R$ rejects $\langle M' \rangle$ then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ accepts $\langle M' \rangle$ then $S$ rejects $\langle M, w \rangle$.`,
          innerMachineTitle: String.raw`TM $M'$ (On input $x \in \{0,1\}^*$)`,
          innerMachineSpec: String.raw`1. On input $x = 01$, $M'$ runs $M$ on $w$ and accepts/rejects/diverges for $01$ if $M$ does so for $w$.
2. Otherwise ($x \neq 01$), $M'$ rejects $x$ (in particular $10$).`,
          equivalenceSteps: [
            { formula: String.raw`S \text{ accepts } \langle M, w \rangle`, justification: '' },
            { formula: String.raw`\iff R \text{ rejects } \langle M' \rangle`, justification: String.raw`\text{acceptance/rejection of } R \text{ and } S \text{ are swapped}` },
            { formula: String.raw`\iff M' \text{ accepts a string } v \text{ but rejects } v^R`, justification: String.raw`\text{definition of } L` },
            { formula: String.raw`\iff M' \text{ accepts } 01 \text{ but rejects } 10`, justification: String.raw`01 \text{ is the only string } M' \text{ can accept}` },
            { formula: String.raw`\iff M \text{ accepts } w \iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{definition of } M' \text{ and } \mathcal{A}_{\mathrm{TM}}` },
          ],
          conclusion: String.raw`Since $R$ is a decider, $S$ is a decider deciding $\mathcal{A}_{\mathrm{TM}}$, contradiction. Hence $L$ is undecidable.`,
        },
      },
      {
        title: 'Resit 2020 Q3 Variant (Reduction from E_TM)',
        source: 'exam-and-elab-2020-resit.pdf (Question 3)',
        solution: {
          proofKind: 'turing-reduction',
          knownProblem: String.raw`\mathcal{E}_{\mathrm{TM}}`,
          assumptionAndSetup: String.raw`Suppose TM $R$ decides $L = \mathit{RevClosed}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{E}_{\mathrm{TM}}$. Choose (or add) two symbols $0$ and $1$ to the alphabet of $M$.`,
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M \rangle$)`,
          outerMachineSpec: String.raw`1. Run $T$ on $\langle M \rangle$ to obtain $\langle M' \rangle$.
2. Feed $\langle M' \rangle$ to $R$.
3a. If $R$ accepts $\langle M' \rangle$, then $S$ accepts $\langle M \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, then $S$ rejects $\langle M \rangle$.`,
          innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
          innerMachineSpec: String.raw`1. If $x = 0y1$ for some input $y$ of $M$, run $M$ on $y$, and accept/reject/diverge on $x$ if $M$ does so for $y$.
2. Otherwise ($x \neq 0y1$ for all $y$), $M'$ rejects $x$.`,
          equivalenceSteps: [
            { formula: String.raw`\langle M \rangle \text{ is rejected by } S`, justification: '' },
            { formula: String.raw`\iff \langle M' \rangle \text{ is rejected by } R`, justification: String.raw`\text{definition of } S` },
            { formula: String.raw`\iff M' \text{ accepts a string } x \text{ but doesn't accept } x^R`, justification: String.raw`R \text{ decides } L` },
            { formula: String.raw`\iff M' \text{ accepts some string}`, justification: String.raw`\text{accepted strings start with } 0 \text{ and end with } 1,\; \text{so } x^R \neq 0y'1` },
            { formula: String.raw`\iff M \text{ accepts some string} \iff \mathcal{L}(M) \neq \emptyset \iff \langle M \rangle \notin \mathcal{E}_{\mathrm{TM}}`, justification: String.raw`\text{definition of } M' \text{ and } \mathcal{E}_{\mathrm{TM}}` },
          ],
          conclusion: String.raw`Thus $S$ is a decider for $\mathcal{E}_{\mathrm{TM}}$, contradicting undecidability of $\mathcal{E}_{\mathrm{TM}}$. Hence $L$ is undecidable.`,
        },
      },
    ],
  },

  {
    id: 'tm-s6-ex2-complementary',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 2: Complementary TMs (Complementary_TM, Exam 2025–2026)',
    aliases: ['Complementary_{\\mathrm{TM}}', '\\mathcal{L}(M_1) = \\overline{\\mathcal{L}(M_2)}', 'Exam 2025-2026'],
    category: 'tm-sheet6',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 & Selected Solutions 6 (Ex. 2, Exam 2025-2026)', file: 'exercises/Exercises/selectedsolutions6.pdf', year: '2026', isExam: true },
    ],
    disambiguationNote: String.raw`In the printed PDF of ` + '`selectedsolutions6.pdf`' + ` p. 2, the third bullet mistakenly starts with "If $M$ rejects $w$, then $M_2$ diverges..." (a copy-paste typo for **If $M$ diverges on $w$**, in which case $M_2$ diverges in step 1). Below we preserve the structure while noting that bullet 3 is the divergence case.`,
    statementProse: String.raw`Show that the language $\mathit{Complementary}_{\mathrm{TM}}$ given by
$$\mathit{Complementary}_{\mathrm{TM}} = \{ \langle M_1, M_2 \rangle \mid \text{For TMs } M_1 \text{ and } M_2 \text{ we have } \mathcal{L}(M_1) = \overline{\mathcal{L}(M_2)} \}$$
is undecidable.`,
    formalDefinition: String.raw`\mathit{Complementary}_{\mathrm{TM}} = \{ \langle M_1, M_2 \rangle \mid \mathcal{L}(M_1) = \overline{\mathcal{L}(M_2)} \}`,
    workedExample: {
      input: String.raw`M_1 \text{ rejects all } (\emptyset),\; M_2 \text{ accepts all } (\Sigma^*) \implies \langle M_1, M_2 \rangle \in \mathit{Complementary}_{\mathrm{TM}}`,
      output: String.raw`M_1 \text{ rejects all } (\emptyset),\; M_2 \text{ rejects/diverges on all } (\emptyset) \implies \langle M_1, M_2 \rangle \notin \mathit{Complementary}_{\mathrm{TM}}`,
      explanation: String.raw`Fixing $M_1$ to recognize $\emptyset$ reduces $\mathit{Complementary}_{\mathrm{TM}}$ to checking whether $\mathcal{L}(M_2) = \Sigma^*$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose, to arrive at a contradiction, that TM $R$ decides $\mathit{Complementary}_{\mathrm{TM}}$. We then construct TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ as follows (` + '`selectedsolutions6.pdf`' + ` Ex. 2).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$ where $M$ is a TM and $w$ is a word)`,
      outerMachineSpec: String.raw`1. Compute $\langle M_1, M_2 \rangle$ where $M_1$ is a TM that rejects all input and $M_2$ is defined on the right.
2. Run $R$ on $\langle M_1, M_2 \rangle$.
3a. If $R$ accepts $\langle M_1, M_2 \rangle$ then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M_1, M_2 \rangle$ then $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M_2$ (On input $x$)`,
      innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$ then $M_2$ accepts $x$.
2b. If $M$ rejects $w$ then $M_2$ rejects $x$.`,
      verificationCases: [
        {
          label: String.raw`Termination & Case 1: $M$ accepts $w$`,
          argument: String.raw`TM $S$ is a decider since all steps terminate (in particular step 2 terminates since $R$ is a decider). If $M$ accepts $w$, then $M_2$ accepts all words in step 2a, so $\mathcal{L}(M_2) = \Sigma^*$. Since $M_1$ rejects all words, $\mathcal{L}(M_1) = \emptyset = \overline{\Sigma^*} = \overline{\mathcal{L}(M_2)}$. Therefore $\langle M_1, M_2 \rangle \in \mathit{Complementary}_{\mathrm{TM}}$, so $R$ accepts $\langle M_1, M_2 \rangle$, and $S$ accepts $\langle M, w \rangle$ in step 3a.`,
        },
        {
          label: String.raw`Case 2: $M$ rejects $w$`,
          argument: String.raw`If $M$ rejects $w$, then $M_2$ rejects every word in step 2b, so $\mathcal{L}(M_2) = \emptyset$. Since $M_1$ rejects all words, $\mathcal{L}(M_1) = \emptyset \neq \overline{\emptyset} = \overline{\mathcal{L}(M_2)}$. Therefore $\langle M_1, M_2 \rangle \notin \mathit{Complementary}_{\mathrm{TM}}$, so $R$ rejects $\langle M_1, M_2 \rangle$, and $S$ rejects $\langle M, w \rangle$ in step 3b.`,
        },
        {
          label: String.raw`Case 3: $M$ diverges on $w$`,
          argument: String.raw`If $M$ diverges on $w$ (printed as "rejects" by typo in ` + '`selectedsolutions6.pdf`' + `), then $M_2$ diverges on every word in step 1, so $\mathcal{L}(M_2) = \emptyset$. Again $\mathcal{L}(M_1) = \emptyset \neq \overline{\emptyset} = \overline{\mathcal{L}(M_2)}$, so $\langle M_1, M_2 \rangle \notin \mathit{Complementary}_{\mathrm{TM}}$, $R$ rejects $\langle M_1, M_2 \rangle$, and $S$ rejects $\langle M, w \rangle$ in step 3b.`,
        },
      ],
      conclusion: String.raw`So, $S$ decides $\mathcal{A}_{\mathrm{TM}}$. Contradiction with undecidability of $\mathcal{A}_{\mathrm{TM}}$. Hence $\mathit{Complementary}_{\mathrm{TM}}$ is undecidable.`,
    },
  },

  {
    id: 'tm-s6-ex3-norejects',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 3: No-Rejects TMs (NoRejects_TM)',
    aliases: ['NoRejects_{\\mathrm{TM}}', 'NO\\_REJECTS_{\\mathrm{TM}}'],
    category: 'tm-sheet6',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 3)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
      { label: 'Week 5 Solutions (Ex. 4)', file: 'automatay3/2IRR90_exercises_week5_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`The language $\mathit{NoRejects}_{\mathrm{TM}}$ consists of the codes of all Turing machines that have no rejects, i.e.,
$$\mathit{NoRejects}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall x:\; \text{TM } M \text{ either accepts } x \text{ or diverges on } x \}$$
Prove that the language $\mathit{NoRejects}_{\mathrm{TM}}$ is undecidable.`,
    formalDefinition: String.raw`\mathit{NoRejects}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall x:\; M \text{ accepts } x \text{ or diverges on } x \}`,
    workedExample: {
      input: String.raw`\langle M' \rangle \text{ rejecting } x \text{ iff } M \text{ accepts } w`,
      output: String.raw`\langle M' \rangle \notin \mathit{NoRejects}_{\mathrm{TM}} \iff M \text{ accepts } w`,
      explanation: String.raw`Because $M'$ only reaches its reject state when $M$ accepts $w$ (and accepts when $M$ rejects, or diverges when $M$ diverges), $M'$ rejects some string iff $M$ accepts $w$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose, to arrive at a contradiction, that TM $R$ decides $\mathit{NoRejects}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (official model solution from ` + '`2IRR90_exercises_week5_solutions.pdf`' + ` Ex. 4).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Compute the code $\langle M' \rangle$ of the TM $M'$ defined on the right.
2. Feed $\langle M' \rangle$ to TM $R$ to decide if $\langle M' \rangle \in \mathit{NoRejects}_{\mathrm{TM}}$.
3a. If $R$ rejects $\langle M' \rangle$ then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ accepts $\langle M' \rangle$ then $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$ then $M'$ rejects $x$.
2b. If $M$ rejects $w$ then $M'$ accepts $x$.`,
      verificationCases: [
        {
          label: String.raw`Case (i): $M$ accepts $w$`,
          argument: String.raw`If $M$ accepts $w$, then $M'$ rejects its input $x$, so $M'$ doesn't always accept or diverge, and therefore $\langle M' \rangle \notin \mathit{NoRejects}_{\mathrm{TM}}$.`,
        },
        {
          label: String.raw`Case (ii): $M$ rejects $w$`,
          argument: String.raw`If $M$ rejects $w$, then $M'$ accepts all input, so $M'$ always accepts or diverges, and therefore $\langle M' \rangle \in \mathit{NoRejects}_{\mathrm{TM}}$.`,
        },
        {
          label: String.raw`Case (iii): $M$ diverges on $w$`,
          argument: String.raw`If $M$ diverges on $w$, then $M'$ diverges on all input in step 1, so $M'$ always accepts or diverges, and therefore $\langle M' \rangle \in \mathit{NoRejects}_{\mathrm{TM}}$.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`\text{TM } S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff \text{TM } R \text{ rejects } \langle M' \rangle`, justification: String.raw`S \text{ inverts the decision of } R` },
        { formula: String.raw`\iff \langle M' \rangle \notin \mathit{NoRejects}_{\mathrm{TM}}`, justification: String.raw`R \text{ supposedly decides } \mathit{NoRejects}_{\mathrm{TM}}` },
        { formula: String.raw`\iff M' \text{ rejects some input}`, justification: String.raw`\text{definition of } \mathit{NoRejects}_{\mathrm{TM}}` },
        { formula: String.raw`\iff M \text{ accepts } w \iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{by the observation above and definition of } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`Note that TM $S$ always terminates, hence $S$ is a decider for $\mathcal{A}_{\mathrm{TM}}$. This cannot be. So the assumption that $R$ decides $\mathit{NoRejects}_{\mathrm{TM}}$ is false, and we conclude that $\mathit{NoRejects}_{\mathrm{TM}}$ is undecidable.`,
    },
  },

  {
    id: 'tm-s6-ex4-double-p1p2',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 4: Parametric Predicate Doubling (Double_{p1, p2})',
    aliases: ['Double_{p_1, p_2}'],
    category: 'tm-sheet6',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 4)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
    ],
    disambiguationNote: String.raw`No official solution is included in ` + '`selectedsolutions6.pdf`' + `. Note that the concrete pair $p_1 = \text{terminates on},\; p_2 = \text{diverges on}$ appeared on a past exam as $\mathit{Double}_{\mathrm{TM}}$ (see the Past Exam section!).`,
    statementProse: String.raw`Let $P$ be a set of predicates on machines and words, given by
$$P = \{\text{accepts},\; \text{rejects},\; \text{diverges on},\; \text{does not accept},\; \text{does not reject},\; \text{terminates on}\}.$$
For $p_1, p_2 \in P$, the language $\mathit{Double}_{p_1, p_2}$ is defined by
$$\mathit{Double}_{p_1, p_2} = \{ \langle M \rangle \mid \forall w \neq \varepsilon:\; \text{if } M\; p_1\; w \text{ then } M\; p_2\; ww \}.$$
- **(a)** Pick $p_1, p_2 \in P$, and prove that $\mathit{Double}_{p_1, p_2}$ is undecidable.
- **(b)** Exchange your solution with a peer and review each other's solution.
- **(c) ★** Show that $\mathit{Double}_{p_1, p_2}$ is undecidable for all $p_1, p_2 \in P$ through one general reduction. (*Hint: define your transformed TM generically based on $p_1, p_2$.*)`,
    formalDefinition: String.raw`\mathit{Double}_{p_1, p_2} = \{ \langle M \rangle \mid \forall w \neq \varepsilon:\; \text{if } M\; p_1\; w \text{ then } M\; p_2\; ww \}`,
  },

  {
    id: 'tm-s6-ex5-eqtm',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 5: EQ_TM Many-One Reductions & Non-RE',
    aliases: ['\\mathcal{EQ}_{\\mathrm{TM}}', '\\mathcal{A}_{\\mathrm{TM}} \\leqslant_m \\mathcal{EQ}_{\\mathrm{TM}}', '\\overline{\\mathcal{A}_{\\mathrm{TM}}} \\leqslant_m \\mathcal{EQ}_{\\mathrm{TM}}'],
    category: 'tm-sheet6',
    difficulty: 'extended',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['many-one-reduction', 'turing-reduction', 're-closure'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 & Selected Solutions 6 (Ex. 5)', file: 'exercises/Exercises/selectedsolutions6.pdf', year: '2026' },
      { label: 'Lecture 11 Handout (Slides 5–6, Turing Reduction)', file: 'handout11.pdf', year: '2026' },
    ],
    disambiguationNote: String.raw`In ` + '`selectedsolutions6.pdf`' + ` p. 5, part (b)'s first validation bullet accidentally prints "$\mathcal{L}(M_1) = \Sigma^*$ ... $\langle M_1, M_2 \rangle \notin \mathcal{EQ}_{\mathrm{TM}}$" (copy-pasted from part (a)). Actually, when $\langle M, w \rangle \in \overline{\mathcal{A}_{\mathrm{TM}}}$, $M$ rejects or diverges on $w$, so $\mathcal{L}(M_1) = \emptyset = \mathcal{L}(M_2)$ and $\langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$; when $\langle M, w \rangle \notin \overline{\mathcal{A}_{\mathrm{TM}}}$, $M$ accepts $w$, so $\mathcal{L}(M_1) = \Sigma^* \neq \emptyset = \mathcal{L}(M_2)$ and $\langle M_1, M_2 \rangle \notin \mathcal{EQ}_{\mathrm{TM}}$. Both corrected bullets are presented accurately below.`,
    statementProse: String.raw`Recall the language $\mathcal{EQ}_{\mathrm{TM}}$ defined by
$$\mathcal{EQ}_{\mathrm{TM}} = \{ \langle M_1, M_2 \rangle \mid \text{For TMs } M_1 \text{ and } M_2 \text{ we have } \mathcal{L}(M_1) = \mathcal{L}(M_2) \}.$$
In the lecture we have shown that $\mathcal{A}_{\mathrm{TM}} \leqslant_T \mathcal{EQ}_{\mathrm{TM}}$.
- **(a)** Show that $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$.
- **(b)** Show that $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$.
- **(c)** Show that $\mathcal{EQ}_{\mathrm{TM}}$ is not recursively enumerable.`,
    formalDefinition: String.raw`\mathcal{EQ}_{\mathrm{TM}} = \{ \langle M_1, M_2 \rangle \mid \mathcal{L}(M_1) = \mathcal{L}(M_2) \}`,
    turingSolution: {
      proofKind: 'mixed-parts',
      assumptionAndSetup: String.raw`Parts (a) and (b) fix $M_2$ to recognize $\Sigma^*$ or $\emptyset$, respectively, while $M_1$ recognizes $\Sigma^*$ iff $M$ accepts $w$ (and $\emptyset$ otherwise). Part (c) combines (b) with the RE-completeness of $\mathcal{A}_{\mathrm{TM}}$ (` + '`selectedsolutions6.pdf`' + ` Ex. 5).`,
      subParts: [
        {
          partLabel: '(a) A_TM <=_m EQ_TM',
          verdict: 'proved',
          reductionMethod: String.raw`\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}`,
          solutionText: String.raw`Define the computable function $f(\langle M, w \rangle) = \langle M_1, M_2 \rangle$ where $M_2$ accepts all inputs ($\mathcal{L}(M_2) = \Sigma^*$) and $M_1$ is defined as:
- On input $x$: (1) Run $M$ on $w$; (2a) If $M$ accepts $w$ then $M_1$ accepts $x$; (2b) If $M$ rejects $w$ then $M_1$ rejects $x$.`,
          cases: [
            {
              label: String.raw`$\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}$`,
              argument: String.raw`$M$ accepts $w$, so $M_1$ recognizes $\Sigma^*$ and so does $M_2$, hence $\langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$.`,
            },
            {
              label: String.raw`$\langle M, w \rangle \notin \mathcal{A}_{\mathrm{TM}}$`,
              argument: String.raw`$M$ rejects or diverges on $w$, so $M_1$ recognizes $\emptyset$ while $M_2$ recognizes $\Sigma^*$, hence $\langle M_1, M_2 \rangle \notin \mathcal{EQ}_{\mathrm{TM}}$.`,
            },
          ],
          conclusion: String.raw`Thus $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}} \iff \langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$, so $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$.`,
        },
        {
          partLabel: '(b) co-A_TM <=_m EQ_TM',
          verdict: 'proved',
          reductionMethod: String.raw`\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}`,
          solutionText: String.raw`Define $f(\langle M, w \rangle) = \langle M_1, M_2 \rangle$ where $M_2$ rejects all inputs ($\mathcal{L}(M_2) = \emptyset$) and $M_1$ is the same machine as in part (a):
- On input $x$: (1) Run $M$ on $w$; (2a) If $M$ accepts $w$ then $M_1$ accepts $x$; (2b) If $M$ rejects $w$ then $M_1$ rejects $x$.`,
          cases: [
            {
              label: String.raw`$\langle M, w \rangle \in \overline{\mathcal{A}_{\mathrm{TM}}}$`,
              argument: String.raw`$M$ rejects or diverges on $w$. Then $M_1$ recognizes $\emptyset$ and $M_2$ recognizes $\emptyset$, hence $\langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$.`,
            },
            {
              label: String.raw`$\langle M, w \rangle \notin \overline{\mathcal{A}_{\mathrm{TM}}}$`,
              argument: String.raw`$M$ accepts $w$. Then $M_1$ recognizes $\Sigma^*$ while $M_2$ recognizes $\emptyset$, hence $\langle M_1, M_2 \rangle \notin \mathcal{EQ}_{\mathrm{TM}}$.`,
            },
          ],
          conclusion: String.raw`Thus $\langle M, w \rangle \in \overline{\mathcal{A}_{\mathrm{TM}}} \iff \langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$, so $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$.`,
        },
        {
          partLabel: '(c) EQ_TM is not RE',
          verdict: 'non-re',
          solutionText: String.raw`Suppose that $\mathcal{EQ}_{\mathrm{TM}}$ is recursively enumerable (RE). Since $\mathcal{A}_{\mathrm{TM}}$ is complete for RE, $\mathcal{EQ}_{\mathrm{TM}} \leqslant_m \mathcal{A}_{\mathrm{TM}}$. By part (b), $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$, hence by transitivity of $\leqslant_m$ it follows that $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{A}_{\mathrm{TM}}$. Then $\overline{\mathcal{A}_{\mathrm{TM}}}$ must be RE as well, and therefore since both $\mathcal{A}_{\mathrm{TM}}$ and $\overline{\mathcal{A}_{\mathrm{TM}}}$ are RE, $\mathcal{A}_{\mathrm{TM}}$ is decidable—contradiction.`,
          conclusion: String.raw`Therefore, $\mathcal{EQ}_{\mathrm{TM}}$ is not recursively enumerable (and similarly by (a), $\mathcal{EQ}_{\mathrm{TM}}$ is not co-RE either).`,
        },
      ],
      conclusion: String.raw`Hence $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$, $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$, and $\mathcal{EQ}_{\mathrm{TM}}$ is neither RE nor co-RE.`,
    },
    alternativeTuringSolutions: [
      {
        title: 'Lecture 11 Turing Reduction (A_TM <=_T EQ_TM)',
        source: 'handout11.pdf (Slides 5–6)',
        solution: {
          proofKind: 'turing-reduction',
          knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
          assumptionAndSetup: String.raw`Suppose $\mathcal{EQ}_{\mathrm{TM}}$ is decidable and pick a TM $R$ that decides $\mathcal{EQ}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$.`,
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
          outerMachineSpec: String.raw`1. Compute $\langle M_1, M_2 \rangle$ where $M_1, M_2$ are defined on the right.
2. Run $R$ on $\langle M_1, M_2 \rangle$.
3a. If $R$ accepts $\langle M_1, M_2 \rangle$ then $S$ rejects $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M_1, M_2 \rangle$ then $S$ accepts $\langle M, w \rangle$.`,
          innerMachineTitle: String.raw`TM $M_1$ and TM $M_2$ (On input $x$)`,
          innerMachineSpec: String.raw`TM $M_1$: (1) Run $M$ on $w$; (2a) If $M$ accepts $w$ then $M_1$ accepts $x$; (2b) If $M$ rejects $w$ then $M_1$ rejects $x$.
TM $M_2$: (1) $M_2$ rejects $x$.`,
          verificationCases: [
            {
              label: String.raw`Case 1: $M$ accepts $w$`,
              argument: String.raw`$M_1$ accepts every word in step 2a, so $\mathcal{L}(M_1) = \Sigma^* \neq \emptyset = \mathcal{L}(M_2)$, hence $\langle M_1, M_2 \rangle \notin \mathcal{EQ}_{\mathrm{TM}}$. $R$ rejects, so $S$ accepts $\langle M, w \rangle$ in step 3b.`,
            },
            {
              label: String.raw`Case 2: $M$ rejects $w$`,
              argument: String.raw`$M_1$ rejects every word in step 2b, so $\mathcal{L}(M_1) = \emptyset = \mathcal{L}(M_2)$, hence $\langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$. $R$ accepts, so $S$ rejects $\langle M, w \rangle$ in step 3a.`,
            },
            {
              label: String.raw`Case 3: $M$ diverges on $w$`,
              argument: String.raw`$M_1$ diverges on every word in step 1, so $\mathcal{L}(M_1) = \emptyset = \mathcal{L}(M_2)$, hence $\langle M_1, M_2 \rangle \in \mathcal{EQ}_{\mathrm{TM}}$. $R$ accepts, so $S$ rejects $\langle M, w \rangle$ in step 3a.`,
            },
          ],
          conclusion: String.raw`So $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting undecidability of $\mathcal{A}_{\mathrm{TM}}$. Hence $\mathcal{EQ}_{\mathrm{TM}}$ is undecidable.`,
        },
      },
    ],
  },

  {
    id: 'tm-s6-ex6-trivial-m',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 6: Trivial Languages & Many-One Reductions',
    aliases: ['A \\leqslant_m B', 'Trivial Languages'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['many-one-reduction', 'decidable-re'],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 6)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
    ],
    statementProse: String.raw`Recall the alphabet $\Sigma = \{0, 1\}$ which is used to encode Turing machines and all kinds of other objects. The languages $\emptyset$ and $\Sigma^*$ are called the *trivial languages*.
- **(a)** Prove that if $A$ is decidable and $B$ is non-trivial then $A \leqslant_m B$.
- **(b)** Prove that if $T$ is trivial and $A \leqslant_m T$ then $A = T$.`,
    formalDefinition: String.raw`A \text{ decidable},\; B \notin \{\emptyset, \Sigma^*\} \implies A \leqslant_m B \quad\text{and}\quad T \in \{\emptyset, \Sigma^*\} \land A \leqslant_m T \implies A = T`,
  },

  {
    id: 'tm-s6-ex7-onebug',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 7: Exactly One Diverging Input (OneBug)',
    aliases: ['OneBug'],
    category: 'tm-sheet6',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 7)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that the language $\mathit{OneBug}$ given by
$$\mathit{OneBug} = \{ \langle M \rangle \mid \text{TM } M \text{ diverges on exactly one input} \}$$
is undecidable by reduction from $\mathcal{A}_{\mathrm{TM}}$.`,
    formalDefinition: String.raw`\mathit{OneBug} = \{ \langle M \rangle \mid \text{TM } M \text{ diverges on exactly one input} \}`,
  },

  {
    id: 'tm-s6-ex8-gitblame',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 8: Regression Bugs (GitBlame)',
    aliases: ['GitBlame', 'GITBLAME'],
    category: 'tm-sheet6',
    difficulty: 'extended',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'decidable-re', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 8)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
      { label: 'Week 5 Solutions (Ex. 5 — Part (a) Only)', file: 'automatay3/2IRR90_exercises_week5_solutions.pdf', year: '2024' },
    ],
    disambiguationNote: String.raw`Part (a) has an official solution in ` + '`2IRR90_exercises_week5_solutions.pdf`' + ` Ex. 5. Part (b) ("Is $\mathit{GitBlame}$ RE, co-RE or neither?") has no official solution in the collected files and is left empty.`,
    statementProse: String.raw`New versions of software often come with new bugs. Ideally one would verify automatically whether a new version introduces new bugs, so that we can assign blame and revert the changes. We formulate this decision problem abstractly as follows:
$$\mathit{GitBlame} = \{ \langle M_1, M_2 \rangle \mid \text{TM } M_2 \text{ diverges on an input on which TM } M_1 \text{ does not diverge} \}.$$
- **(a)** Prove that $\mathit{GitBlame}$ is undecidable by reduction from $\mathcal{A}_{\mathrm{TM}}$.
- **(b)** Is $\mathit{GitBlame}$ recursively enumerable, co-recursively enumerable or neither? Support your answer with a proof.`,
    formalDefinition: String.raw`\mathit{GitBlame} = \{ \langle M_1, M_2 \rangle \mid \exists x:\; M_2 \text{ diverges on } x \land M_1 \text{ halts on } x \}`,
    turingSolution: {
      proofKind: 'mixed-parts',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Official archive solution for part (a) from ` + '`2IRR90_exercises_week5_solutions.pdf`' + ` Ex. 5; part (b) has no official solution in the collected course files.`,
      subParts: [
        {
          partLabel: '(a) Undecidability of GitBlame',
          verdict: 'undecidable',
          reductionMethod: String.raw`\mathcal{A}_{\mathrm{TM}} \leqslant_T \mathit{GitBlame}`,
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
          outerMachineSpec: String.raw`Suppose TM $R$ decides $\mathit{GitBlame}$.
1. $S$ computes $\langle M_1, M_2 \rangle$ where $M_1$ and $M_2$ are defined on the right.
2. $S$ runs $R$ on $\langle M_1, M_2 \rangle$.
3a. If $R$ accepts, then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects, then $S$ rejects $\langle M, w \rangle$.`,
          innerMachineTitle: String.raw`TMs $M_1$ and $M_2$ (On input $x$)`,
          innerMachineSpec: String.raw`TM $M_1$:
  1. Check whether $x = 101$.
  2a. If $x \neq 101$, $M_1$ accepts $x$.
  2b. If $x = 101$, $M_1$ runs $M$ on input $w$.
  3a. If $M$ accepts $w$, then $M_1$ accepts $x$.
  3b. If $M$ rejects $w$, then $M_1$ loops forever.
TM $M_2$:
  1. Check whether $x = 101$.
  2a. If $x \neq 101$, $M_2$ accepts $x$.
  2b. If $x = 101$, $M_2$ loops forever.`,
          cases: [
            {
              label: String.raw`Suppose $M$ accepts $w$`,
              argument: String.raw`Then $M_1$ diverges on nothing and $M_2$ diverges on $101$, so $\langle M_1, M_2 \rangle \in \mathit{GitBlame}$. Therefore $R$ accepts $\langle M_1, M_2 \rangle$, hence $S$ accepts $\langle M, w \rangle$ in step 3a.`,
            },
            {
              label: String.raw`Suppose $M$ rejects $w$`,
              argument: String.raw`Then $M_1$ diverges on input $101$ in step 3b, and $M_1$ diverges on no other inputs. But $M_2$ only diverges on $101$ as well, so $\langle M_1, M_2 \rangle \notin \mathit{GitBlame}$. Therefore $R$ rejects $\langle M_1, M_2 \rangle$, hence $S$ rejects $\langle M, w \rangle$ in step 3b.`,
            },
            {
              label: String.raw`Suppose $M$ diverges on $w$`,
              argument: String.raw`Then $M_1$ diverges on input $101$ in step 2b, and $M_1$ diverges on no other inputs. But $M_2$ only diverges on $101$ as well, so $\langle M_1, M_2 \rangle \notin \mathit{GitBlame}$. Therefore $R$ rejects $\langle M_1, M_2 \rangle$, hence $S$ rejects $\langle M, w \rangle$ in step 3b.`,
            },
          ],
          conclusion: String.raw`Since $S$ is a decider for $\mathcal{A}_{\mathrm{TM}}$, we have found a contradiction. So $\mathit{GitBlame}$ is undecidable.`,
        },
        {
          partLabel: '(b) Is GitBlame RE, co-RE, or neither?',
          verdict: 'unsolved',
          solutionText: String.raw`No official solution for part (b) is present in the collected course materials; left empty.`,
        },
      ],
      conclusion: String.raw`Part (a) proves $\mathit{GitBlame}$ is undecidable via $\mathcal{A}_{\mathrm{TM}} \leqslant_T \mathit{GitBlame}$; part (b) is left empty (missing from archive).`,
    },
  },

  {
    id: 'tm-s6-ex9-re-closure',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 9: Closure of Turing-Recognizable / RE Languages (Sipser)',
    aliases: ['RE Closure', 'Union, Concatenation, Kleene Star, Intersection'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['re-closure', 'decidable-re'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 6 & Selected Solutions 6 (Ex. 9, Sipser)', file: 'exercises/Exercises/selectedsolutions6.pdf', year: '2026' },
    ],
    disambiguationNote: String.raw`Note on part (c) from ` + '`selectedsolutions6.pdf`' + ` p. 9: Step 3 literally prints "split into $i$ subwords $w_j$ of equal length" (a minor slip in the official handout—in general for $L_1^*$ the split is into $i$ arbitrary subwords $w_1 \cdots w_i = x$ with $n \leqslant \text{cnt}$ or $i \leqslant |x|$). Below we show the official solution text verbatim alongside this precision note.`,
    statementProse: String.raw`Show that the collection of Turing-recognizable / recursively enumerable languages is closed under the operation of **(a)** union; **(b)** concatenation; **(c)** Kleene star; **(d)** intersection.`,
    formalDefinition: String.raw`L_1, L_2 \in \mathrm{RE} \implies L_1 \cup L_2,\; L_1 \cdot L_2,\; L_1^*,\; L_1 \cap L_2 \in \mathrm{RE}`,
    turingSolution: {
      proofKind: 're-closure',
      assumptionAndSetup: String.raw`Let $L_1, L_2 \subseteq \Sigma^*$ be two Turing-recognizable languages. Suppose Turing machines $M_1$ and $M_2$ recognize $L_1$ and $L_2$, respectively. Thus we have $\mathcal{L}(M_1) = L_1$ and $\mathcal{L}(M_2) = L_2$ (` + '`selectedsolutions6.pdf`' + ` Ex. 9).`,
      subParts: [
        {
          partLabel: '(a) Union (L1 ∪ L2)',
          verdict: 're',
          solutionText: String.raw`Define Turing machine $M$ as follows:
TM $M =$ “On input $x \in \Sigma^*$:
1. Run simultaneously (in parallel/interleaved) $M_1$ on $x$ and $M_2$ on $x$.
2a. If $M_1$ accepts $x$ or $M_2$ accepts $x$, then accept $x$.
2b. If both $M_1$ and $M_2$ reject $x$, then reject $x$.”`,
          conclusion: String.raw`For arbitrary $x \in \Sigma^*$, $M$ accepts $x \iff M_1$ accepts $x$ or $M_2$ accepts $x \iff x \in \mathcal{L}(M_1)$ or $x \in \mathcal{L}(M_2) \iff x \in L_1 \cup L_2$. Hence $\mathcal{L}(M) = L_1 \cup L_2$ and $L_1 \cup L_2$ is Turing-recognizable.`,
        },
        {
          partLabel: '(b) Concatenation (L1 · L2)',
          verdict: 're',
          solutionText: String.raw`Define Turing machine $M$ using step-bounded dovetailing:
TM $M =$ “On input $x \in \Sigma^*$:
1. Initialize the counter $\mathit{max\_nr} = 1$.
2. For all $y, z \in \Sigma^*$ such that $yz = x$ do:
3.   Run $M_1$ on $y$ up to $\mathit{max\_nr}$ steps and run $M_2$ on $z$ up to $\mathit{max\_nr}$ steps.
4.   If $M_1$ accepts $y$ within $\mathit{max\_nr}$ steps and $M_2$ accepts $z$ within $\mathit{max\_nr}$ steps then accept $x$.
5. If all combinations $y$ and $z$ for $x$ have been tried up to $\mathit{max\_nr}$ steps, increment $\mathit{max\_nr}$ and go to step 2.”`,
          conclusion: String.raw`For arbitrary $x \in \Sigma^*$, $M$ accepts $x \iff \exists y, z \in \Sigma^*:\; yz = x \land M_1$ accepts $y \land M_2$ accepts $z \iff x \in L_1 \cdot L_2$. Hence $\mathcal{L}(M) = L_1 \cdot L_2$ and $L_1 \cdot L_2$ is Turing-recognizable.`,
        },
        {
          partLabel: '(c) Kleene Star (L1^*)',
          verdict: 're',
          solutionText: String.raw`Define Turing machine $M$ as follows (as written in ` + '`selectedsolutions6.pdf`' + String.raw` p. 9; note that in general step 3 splits $x$ into any $i$ subwords $w_1 \cdots w_i = x$, plus accepting $x = \varepsilon$ immediately):
TM $M =$ “On input $x \in \Sigma^*$:
1. Initialize $\mathit{cnt} = 1$.
2. For $i = 1$ to $\mathit{cnt}$ do:
3.   If $x$ can be split into $i$ subwords $w_j$ [printed: of equal length; generally: $x = w_1 \cdots w_i$], then accept $x$ if each subword $w_j$ is accepted by $M_1$ within $\mathit{cnt}$ steps.
4. Increment $\mathit{cnt}$ and go to step 2.”`,
          conclusion: String.raw`Then $M$ accepts $x \iff x$ decomposes into subwords in $\mathcal{L}(M_1) = L_1 \iff x \in L_1^*$. Hence $\mathcal{L}(M) = L_1^*$ and $L_1^*$ is Turing-recognizable.`,
        },
        {
          partLabel: '(d) Intersection (L1 ∩ L2)',
          verdict: 're',
          solutionText: String.raw`Define Turing machine $M$ as follows:
TM $M =$ “On input $x \in \Sigma^*$:
1. Run $M_1$ and $M_2$ simultaneously on $x$.
2a. If $M_1$ accepts $x$ and $M_2$ accepts $x$, accept $x$.
2b. If $M_1$ rejects $x$ or $M_2$ rejects $x$, reject $x$.”`,
          conclusion: String.raw`For arbitrary $x \in \Sigma^*$, $M$ accepts $x \iff M_1$ accepts $x$ and $M_2$ accepts $x \iff x \in L_1 \cap L_2$. Hence $\mathcal{L}(M) = L_1 \cap L_2$ and $L_1 \cap L_2$ is Turing-recognizable.`,
        },
      ],
      conclusion: String.raw`Therefore, the class of Turing-recognizable / recursively enumerable languages is closed under union, concatenation, Kleene star, and intersection.`,
    },
  },

  {
    id: 'tm-s6-ex10-enumerator-order',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 10: Decidable iff Enumerable in Standard String Order',
    aliases: ['Lexicographic Enumerator'],
    category: 'tm-re-decidable',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['decidable-re'],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 10)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma$ be an alphabet paired with a linear irreflexive ordering $< \subseteq \Sigma \times \Sigma$. This ordering can be extended to words for all $x_1, \dots, x_m,\; y_1, \dots, y_n \in \Sigma$ by
$$x_1 \dots x_m < y_1 \dots y_n \iff m < n \lor (m = n \land \exists k \text{ with } \forall i < k: x_i = y_i \text{ and } x_k < y_k).$$
(Note: the handout prints $m < n$ or $m = n \land \forall i: x_i < y_i$; this is the standard/lexicographic string order.)
Show that a language is decidable if, and only if, some enumerator enumerates the language in the standard string order.`,
    formalDefinition: String.raw`L \text{ decidable} \iff \exists \text{ enumerator } E \text{ enumerating } L \text{ in standard string order}`,
  },

  {
    id: 'tm-s6-ex11-necessary-cfg',
    midterm: 'midterm3',
    title: 'Sheet 6 Ex 11: Necessary Variable in a CFG (Necessary)',
    aliases: ['Necessary', 'All_{\\mathrm{CFG}} \\leqslant Necessary'],
    category: 'tm-sheet6',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['etm-allcfg-reduction'],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 6 (Ex. 11 ★)', file: 'exercises/Exercises/exercises6.pdf', year: '2026' },
    ],
    statementProse: String.raw`Recall the decision problem $\mathit{All}_{\mathrm{CFG}}$ defined by
$$\mathit{All}_{\mathrm{CFG}} = \{ \langle G \rangle \mid G \text{ is a CFG such that } \mathcal{L}(G) = \Sigma^* \}.$$
It is given that $\mathit{All}_{\mathrm{CFG}}$ is undecidable.
A variable $A$ in a CFG $G$ is said to be *necessary* if there is a word $w \in \mathcal{L}(G)$ such that $A$ occurs in every parse tree of $w$. Prove that the language $\mathit{Necessary}$ given by
$$\mathit{Necessary} = \{ \langle G, A \rangle \mid \text{variable } A \text{ is necessary in CFG } G \}$$
is undecidable by reduction from $\mathit{All}_{\mathrm{CFG}}$.`,
    formalDefinition: String.raw`\mathit{Necessary} = \{ \langle G, A \rangle \mid \exists w \in \mathcal{L}(G):\; A \text{ occurs in every parse tree of } w \}`,
  },

  // =========================================================================
  // LECTURES 10–12 BENCHMARK PROBLEMS
  // =========================================================================
  {
    id: 'tm-lec-atm',
    midterm: 'midterm3',
    title: 'TM Acceptance Problem (A_TM): Recognizable & Undecidable',
    aliases: ['\\mathcal{A}_{\\mathrm{TM}}', 'Diagonalization', 'Sipser 4.11'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['decidable-re'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 10 Handout (Slides 9–11)', file: 'handout10.pdf', year: '2026' },
      { label: 'Collected Exam Questions Q9 (Sipser Thm 4.11)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`The acceptance problem for Turing machines is defined as
$$\mathcal{A}_{\mathrm{TM}} = \{ \langle M, w \rangle \mid M \text{ is a TM that accepts } w \}.$$
Show that $\mathcal{A}_{\mathrm{TM}}$ is Turing-recognizable (RE), yet undecidable.`,
    formalDefinition: String.raw`\mathcal{A}_{\mathrm{TM}} = \{ \langle M, w \rangle \mid M \text{ is a TM that accepts } w \}`,
    turingSolution: {
      proofKind: 'diagonalization',
      assumptionAndSetup: String.raw`We prove both properties as given in Lecture 10 (Slides 9–11): recognizability via a Universal TM $U$, and undecidability via diagonalization.`,
      subParts: [
        {
          partLabel: '(a) A_TM is Turing-recognizable (Universal TM U)',
          verdict: 're',
          solutionText: String.raw`Define TM $U =$ “On input $\langle M, w \rangle$ where $M$ is a TM and $w$ is a word:
1. Simulate/run $M$ on $w$ until reaching the accept or reject state.
2a. If $M$ accepts $w$ then accept.
2b. If $M$ rejects $w$ then reject.”`,
          conclusion: String.raw`If $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}$ then $U$ accepts in step 2a. If $\langle M, w \rangle \notin \mathcal{A}_{\mathrm{TM}}$ then $U$ either rejects in step 2b or diverges in step 1; in both cases $U$ does not accept. So $U$ recognizes $\mathcal{A}_{\mathrm{TM}}$.`,
        },
        {
          partLabel: '(b) A_TM is Undecidable (Diagonalization)',
          verdict: 'undecidable',
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M \rangle$ where $M$ is a TM)`,
          outerMachineSpec: String.raw`Towards a contradiction, suppose $\mathcal{A}_{\mathrm{TM}}$ is decidable, and pick a decider $R$ for $\mathcal{A}_{\mathrm{TM}}$.
1. Run $R$ on input $\langle M, \langle M \rangle \rangle$.
2a. If $R$ accepts, then reject.
2b. If $R$ rejects, then accept.`,
          cases: [
            {
              label: String.raw`Since $R$ is a decider, $S$ is a decider too — run $S$ on $\langle S \rangle$`,
              argument: String.raw`- If $S$ accepts $\langle S \rangle$, it must do so in step 2b, hence $R$ rejects $\langle S, \langle S \rangle \rangle$. Since $R$ decides $\mathcal{A}_{\mathrm{TM}}$, $\langle S, \langle S \rangle \rangle \notin \mathcal{A}_{\mathrm{TM}}$, meaning $S$ does not accept $\langle S \rangle$—contradiction!
- If $S$ rejects $\langle S \rangle$, it must do so in step 2a, hence $R$ accepts $\langle S, \langle S \rangle \rangle$. Since $R$ decides $\mathcal{A}_{\mathrm{TM}}$, $\langle S, \langle S \rangle \rangle \in \mathcal{A}_{\mathrm{TM}}$, meaning $S$ accepts $\langle S \rangle$—contradiction!`,
            },
          ],
          conclusion: String.raw`In both cases we obtain a contradiction. Therefore, $\mathcal{A}_{\mathrm{TM}}$ is undecidable.`,
        },
      ],
      conclusion: String.raw`Hence $\mathcal{A}_{\mathrm{TM}}$ is Turing-recognizable (RE) but not decidable (and consequently $\overline{\mathcal{A}_{\mathrm{TM}}}$ is not even RE).`,
    },
  },

  {
    id: 'tm-lec-htm',
    midterm: 'midterm3',
    title: 'TM Halting Problem (H_TM): Turing & Many-One Reductions',
    aliases: ['\\mathcal{H}_{\\mathrm{TM}}', 'HALT_{\\mathrm{TM}}'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['turing-reduction', 'many-one-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 10 Handout (Slides 13–14, Turing Reduction)', file: 'handout10.pdf', year: '2026' },
      { label: 'Lecture 11 Handout (Slides 10 & 14, Many-One & Oracle)', file: 'handout11.pdf', year: '2026' },
    ],
    statementProse: String.raw`The halting problem for Turing machines is defined as
$$\mathcal{H}_{\mathrm{TM}} = \{ \langle M, w \rangle \mid \text{TM } M \text{ terminates on input } w \}.$$
Prove that $\mathcal{H}_{\mathrm{TM}}$ is undecidable.`,
    formalDefinition: String.raw`\mathcal{H}_{\mathrm{TM}} = \{ \langle M, w \rangle \mid \text{TM } M \text{ terminates on } w \}`,
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose that $\mathcal{H}_{\mathrm{TM}}$ is decidable. Choose a TM $R$ that decides $\mathcal{H}_{\mathrm{TM}}$. We construct TM $S$ that decides $\mathcal{A}_{\mathrm{TM}}$ without needing a transformed machine $M'$ (Lecture 10 Slides 13–14).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$ where $M$ is a TM and $w$ is a word)`,
      outerMachineSpec: String.raw`1. Run $R$ on $\langle M, w \rangle$.
2a. If $R$ rejects, then reject.
2b. If $R$ accepts, then run $M$ on $w$:
  3a. If $M$ accepts, then accept.
  3b. If $M$ rejects, then reject.`,
      verificationCases: [
        {
          label: String.raw`Why $S$ is a Decider`,
          argument: String.raw`Step 1 terminates because $R$ is a decider, and step 2b terminates because it is only executed if $R$ has confirmed that $M$ terminates on $w$.`,
        },
        {
          label: String.raw`Case 1: $M$ accepts $w$`,
          argument: String.raw`Then $M$ terminates on $w$. Since $R$ decides $\mathcal{H}_{\mathrm{TM}}$, $R$ accepts $\langle M, w \rangle$. Then $S$ accepts $\langle M, w \rangle$ in step 3a.`,
        },
        {
          label: String.raw`Case 2: $M$ rejects $w$`,
          argument: String.raw`Then $M$ terminates on $w$. Since $R$ decides $\mathcal{H}_{\mathrm{TM}}$, $R$ accepts $\langle M, w \rangle$. Then $S$ rejects $\langle M, w \rangle$ in step 3b.`,
        },
        {
          label: String.raw`Case 3: $M$ diverges on $w$`,
          argument: String.raw`Since $R$ decides $\mathcal{H}_{\mathrm{TM}}$, $R$ rejects $\langle M, w \rangle$. Then $S$ rejects $\langle M, w \rangle$ in step 2a.`,
        },
      ],
      conclusion: String.raw`So $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting undecidability of $\mathcal{A}_{\mathrm{TM}}$. Hence $\mathcal{H}_{\mathrm{TM}}$ is undecidable.`,
    },
    alternativeTuringSolutions: [
      {
        title: 'Lecture 11 Many-One Reduction (A_TM <=_m H_TM)',
        source: 'handout11.pdf (Slide 10)',
        solution: {
          proofKind: 'many-one-reduction',
          knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
          assumptionAndSetup: String.raw`We prove $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{H}_{\mathrm{TM}}$ by defining $f(\langle M, w \rangle) = \langle M', \varepsilon \rangle$.`,
          innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
          innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$ then $M'$ accepts $x$.
2b. If $M$ rejects $w$ then $M'$ loops forever on $x$.`,
          verificationCases: [
            {
              label: String.raw`$\langle M, w \rangle \notin \mathcal{A}_{\mathrm{TM}}$`,
              argument: String.raw`Then $M$ rejects $w$ or diverges on $w$. If $M$ rejects $w$, $M'$ diverges on $\varepsilon$ in step 2b; if $M$ diverges on $w$, $M'$ diverges on $\varepsilon$ in step 1. In both cases $\langle M', \varepsilon \rangle \notin \mathcal{H}_{\mathrm{TM}}$.`,
            },
            {
              label: String.raw`$\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}$`,
              argument: String.raw`Then $M$ accepts $w$. By construction $M'$ terminates on $\varepsilon$ in step 2a, so $\langle M', \varepsilon \rangle \in \mathcal{H}_{\mathrm{TM}}$.`,
            },
          ],
          conclusion: String.raw`Since $f$ is computable and $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}} \iff \langle M', \varepsilon \rangle \in \mathcal{H}_{\mathrm{TM}}$, we have $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathcal{H}_{\mathrm{TM}}$, so $\mathcal{H}_{\mathrm{TM}}$ is undecidable.`,
        },
      },
    ],
  },

  {
    id: 'tm-lec-etm',
    midterm: 'midterm3',
    title: 'TM Emptiness Problem (E_TM): Turing & Many-One Reductions',
    aliases: ['\\mathcal{E}_{\\mathrm{TM}}', 'E_{\\mathrm{TM}}'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['turing-reduction', 'many-one-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 10 Handout (Slides 17–18) & Lecture 11 (Slides 3, 17)', file: 'handout11.pdf', year: '2026' },
    ],
    statementProse: String.raw`The emptiness problem for Turing machines is defined as
$$\mathcal{E}_{\mathrm{TM}} = \{ \langle M \rangle \mid M \text{ is a TM with } \mathcal{L}(M) = \emptyset \}.$$
Prove that $\mathcal{E}_{\mathrm{TM}}$ is undecidable.`,
    formalDefinition: String.raw`\mathcal{E}_{\mathrm{TM}} = \{ \langle M \rangle \mid \mathcal{L}(M) = \emptyset \}`,
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose that $\mathcal{E}_{\mathrm{TM}}$ is decidable. Pick a TM $R$ that decides $\mathcal{E}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (Lecture 10 Slides 17–18).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Compute $\langle M' \rangle$ where $M'$ is the TM defined on the right.
2. Run $R$ on $\langle M' \rangle$.
3a. If $R$ accepts $\langle M' \rangle$, then $S$ rejects $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, then $S$ accepts $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$, ignoring $x$ intentionally)`,
      innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$, then accept.
2b. If $M$ rejects $w$, then reject.`,
      verificationCases: [
        {
          label: String.raw`Case 1: $M$ accepts $w$`,
          argument: String.raw`Then $M'$ accepts each word in step 2a, hence $\mathcal{L}(M') = \Sigma^*$. Since $\Sigma$ is never empty, $\mathcal{L}(M') \neq \emptyset$. Since $R$ decides $\mathcal{E}_{\mathrm{TM}}$, $R$ rejects $\langle M' \rangle$, so $S$ accepts $\langle M, w \rangle$ in step 3b.`,
        },
        {
          label: String.raw`Case 2: $M$ rejects $w$`,
          argument: String.raw`Then $M'$ rejects each word in step 2b, hence $\mathcal{L}(M') = \emptyset$. So $R$ accepts $\langle M' \rangle$, and $S$ rejects $\langle M, w \rangle$ in step 3a.`,
        },
        {
          label: String.raw`Case 3: $M$ diverges on $w$`,
          argument: String.raw`Then $M'$ diverges in step 1 on each input, hence $\mathcal{L}(M') = \emptyset$. So $R$ accepts $\langle M' \rangle$, and $S$ rejects $\langle M, w \rangle$ in step 3a.`,
        },
      ],
      conclusion: String.raw`Since $S$ is a decider and $M$ accepts $w \iff S$ accepts $\langle M, w \rangle$, $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradiction. Hence $\mathcal{E}_{\mathrm{TM}}$ is undecidable.`,
    },
    alternativeTuringSolutions: [
      {
        title: 'Lecture 11 Many-One Reduction (co-A_TM <=_m E_TM)',
        source: 'handout11.pdf (Slide 17)',
        solution: {
          proofKind: 'many-one-reduction',
          knownProblem: String.raw`\overline{\mathcal{A}_{\mathrm{TM}}}`,
          assumptionAndSetup: String.raw`We show $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{E}_{\mathrm{TM}}$ by defining $f(\langle M, w \rangle) = \langle M' \rangle$ with the same $M'$ (note that $\mathcal{A}_{\mathrm{TM}} \not\leqslant_m \mathcal{E}_{\mathrm{TM}}$, because otherwise $\mathcal{E}_{\mathrm{TM}}$ couldn't be co-RE!).`,
          innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
          innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$ then $M'$ accepts $x$.
2b. If $M$ rejects $w$ then $M'$ rejects $x$.`,
          verificationCases: [
            {
              label: String.raw`$\langle M, w \rangle \in \overline{\mathcal{A}_{\mathrm{TM}}}$`,
              argument: String.raw`$M$ does not accept $w$ (either rejects $w$, so $M'$ rejects all words in 2b, or diverges on $w$, so $M'$ diverges on all words in 1). In both cases $\mathcal{L}(M') = \emptyset$, so $\langle M' \rangle \in \mathcal{E}_{\mathrm{TM}}$.`,
            },
            {
              label: String.raw`$\langle M, w \rangle \notin \overline{\mathcal{A}_{\mathrm{TM}}}$`,
              argument: String.raw`$M$ accepts $w$. By construction $M'$ accepts all words in step 2a, hence $\mathcal{L}(M') = \Sigma^* \neq \emptyset$, so $\langle M' \rangle \notin \mathcal{E}_{\mathrm{TM}}$.`,
            },
          ],
          conclusion: String.raw`Since $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{E}_{\mathrm{TM}}$ and $\overline{\mathcal{A}_{\mathrm{TM}}}$ is undecidable, $\mathcal{E}_{\mathrm{TM}}$ is undecidable.`,
        },
      },
    ],
  },

  {
    id: 'tm-lec-contextfree-tm',
    midterm: 'midterm3',
    title: 'Context-Free Language TMs (ContextFree_TM)',
    aliases: ['ContextFree_{\\mathrm{TM}}'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    turingTechniques: ['many-one-reduction', 'turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 11 Handout (Slides 16–18)', file: 'handout11.pdf', year: '2026' },
    ],
    statementProse: String.raw`The language $\mathit{ContextFree}_{\mathrm{TM}}$ is defined as
$$\mathit{ContextFree}_{\mathrm{TM}} = \{ \langle M \rangle \mid M \text{ is a TM and } \mathcal{L}(M) \text{ is a context-free language} \}.$$
Prove that $\mathit{ContextFree}_{\mathrm{TM}}$ is undecidable.`,
    formalDefinition: String.raw`\mathit{ContextFree}_{\mathrm{TM}} = \{ \langle M \rangle \mid \mathcal{L}(M) \text{ is context-free} \}`,
    turingSolution: {
      proofKind: 'many-one-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Lecture 11 (Slide 16) proves $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathit{ContextFree}_{\mathrm{TM}}$ by defining $f(\langle M, w \rangle) = \langle M' \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. If $x$ is of the form $a^i b^i c^i$ then $M'$ accepts $x$.
2. If $x$ is not of the form $a^i b^i c^i$ then run $M$ on $w$:
  3a. If $M$ accepts $w$, then $M'$ accepts $x$.
  3b. If $M$ rejects $w$, then $M'$ rejects $x$.`,
      verificationCases: [
        {
          label: String.raw`$\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}$`,
          argument: String.raw`If $M$ accepts $w$, then $M'$ accepts all words (either in step 1 or in step 3a), so $\mathcal{L}(M') = \Sigma^*$, which is a context-free language. Thus $\langle M' \rangle \in \mathit{ContextFree}_{\mathrm{TM}}$.`,
        },
        {
          label: String.raw`$\langle M, w \rangle \notin \mathcal{A}_{\mathrm{TM}}$`,
          argument: String.raw`If $M$ rejects or diverges on $w$, then $M'$ accepts only $\{a^i b^i c^i \mid i \geqslant 0\}$, which is not context-free. Thus $\langle M' \rangle \notin \mathit{ContextFree}_{\mathrm{TM}}$.`,
        },
      ],
      conclusion: String.raw`Hence $f$ witnesses $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathit{ContextFree}_{\mathrm{TM}}$, so $\mathit{ContextFree}_{\mathrm{TM}}$ is undecidable.`,
    },
    alternativeTuringSolutions: [
      {
        title: 'Lecture 11 Turing Reduction (Slides 17–18)',
        source: 'handout11.pdf (Slides 17–18)',
        solution: {
          proofKind: 'turing-reduction',
          knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
          assumptionAndSetup: String.raw`Suppose $\mathit{ContextFree}_{\mathrm{TM}}$ is decidable, and pick a decider $R$ for it. Construct $S$ to decide $\mathcal{A}_{\mathrm{TM}}$.`,
          outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
          outerMachineSpec: String.raw`1. Compute $\langle M' \rangle$ where $M'$ is defined on the right.
2. Run $R$ on $\langle M' \rangle$.
3a. If $R$ accepts $\langle M' \rangle$, then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, then $S$ rejects $\langle M, w \rangle$.`,
          innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
          innerMachineSpec: String.raw`1. If $x$ is of the form $a^i b^i c^i$ then $M'$ accepts $x$.
2. If $x$ is not of the form $a^i b^i c^i$ then run $M$ on $w$:
  3a. If $M$ accepts $w$, then $M'$ accepts $x$.
  3b. If $M$ rejects $w$, then $M'$ rejects $x$.`,
          verificationCases: [
            {
              label: String.raw`$M$ accepts $w$`,
              argument: String.raw`$\mathcal{L}(M') = \Sigma^*$ (CFL), so $\langle M' \rangle \in \mathit{ContextFree}_{\mathrm{TM}}$, $R$ accepts, and $S$ accepts $\langle M, w \rangle$ in step 3a.`,
            },
            {
              label: String.raw`$M$ rejects $w$`,
              argument: String.raw`$\mathcal{L}(M') = \{a^i b^i c^i \mid i \geqslant 0\}$ (non-CFL), so $\langle M' \rangle \notin \mathit{ContextFree}_{\mathrm{TM}}$, $R$ rejects, and $S$ rejects $\langle M, w \rangle$ in step 3b.`,
            },
            {
              label: String.raw`$M$ diverges on $w$`,
              argument: String.raw`$M'$ diverges on non-$a^i b^i c^i$ words in step 2, so $\mathcal{L}(M') = \{a^i b^i c^i \mid i \geqslant 0\}$ (non-CFL), $R$ rejects, and $S$ rejects $\langle M, w \rangle$ in step 3b.`,
            },
          ],
          conclusion: String.raw`So $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradiction.`,
        },
      },
    ],
  },

  // =========================================================================
  // PAST EXAM & ARCHIVE TURING MACHINE EXAMPLES (NO PCP ONES)
  // =========================================================================
  {
    id: 'tm-exam23-evenlength',
    midterm: 'midterm3',
    title: 'Even-Length Strings Only (EvenLength_TM, 2023 Final Q3)',
    aliases: ['EvenLength_{\\mathrm{TM}}', 'EL', 'Automata 2023 Final Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Automata 2023 Final Exam Q3 & Model Answer (20 pts.)', file: 'automatay3/exams/Automata 2023 Final Exam.pdf', year: '2023', isExam: true },
    ],
    disambiguationNote: String.raw`Official 2023 exam grader feedback warns: whether even-length words are accepted or not is irrelevant for membership in $EL$—what matters is whether **any word of odd length** is accepted! Accepting $\emptyset$ satisfies $EL$ vacuously.`,
    statementProse: String.raw`Prove that the language $\mathit{EvenLength}_{\mathrm{TM}}$, also $EL$ for short, given by
$$\mathit{EvenLength}_{\mathrm{TM}} = \{ \langle M' \rangle \mid \text{TM } M' \text{ accepts strings of even length only} \}$$
is undecidable.`,
    formalDefinition: String.raw`\mathit{EvenLength}_{\mathrm{TM}} = \{ \langle M' \rangle \mid \forall x \in \mathcal{L}(M'):\; |x| \text{ is even} \}`,
    workedExample: {
      input: String.raw`\mathcal{L}(M') = \emptyset \implies \langle M' \rangle \in EL`,
      output: String.raw`\mathcal{L}(M') = \Sigma^* \implies \langle M' \rangle \notin EL`,
      explanation: String.raw`Since $\Sigma^*$ contains odd-length words (like $0$ or $a$), $\Sigma^* \notin EL$ while $\emptyset \in EL$. Hence $S$ must flip $E$'s decision!`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`For proof by contradiction, assume $EL$ is decided by some TM $E$. We use $E$ to build a decider $S$ for $\mathcal{A}_{\mathrm{TM}}$ (` + '`Automata 2023 Final Exam.pdf`' + ` Q3 model answer).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Use transformer $T$ to create $\langle M' \rangle$ from $\langle M, w \rangle$.
2. Run $E$ on $\langle M' \rangle$.
3a. If $E$ accepts $\langle M' \rangle$ then reject $\langle M, w \rangle$.
3b. If $E$ rejects $\langle M' \rangle$ then accept $\langle M, w \rangle$. (Note the flipping of the result!)`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$, constructed by $T$)`,
      innerMachineSpec: String.raw`1. Run $M$ on $w$.
2a. If $M$ accepts $w$ then $M'$ accepts $x$.
2b. If $M$ rejects $w$ then $M'$ rejects $x$.
(Note: Alternatively one can use any $M'$ that accepts an odd-length string when $M$ accepts $w$ and no odd-length strings when $M$ does not accept $w$.)`,
      verificationCases: [
        {
          label: String.raw`Property of $M'$ & Termination of $S$`,
          argument: String.raw`Note that $\mathcal{L}(M') = \Sigma^*$ (so $\langle M' \rangle \notin EL$) if $M$ accepts $w$, and $\mathcal{L}(M') = \emptyset$ (so $\langle M' \rangle \in EL$) if $M$ rejects or diverges on $w$. Also, $S$ always terminates as both $T$ and $E$ do.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`\langle M, w \rangle \in \mathcal{L}(S)`, justification: '' },
        { formula: String.raw`\iff E \text{ rejects } \langle M' \rangle`, justification: String.raw`\text{Def. } S` },
        { formula: String.raw`\iff M' \text{ accepts an odd-length string}`, justification: String.raw`\text{Def. } E` },
        { formula: String.raw`\iff M \text{ accepts } w`, justification: String.raw`\text{Def. } T / M'` },
        { formula: String.raw`\iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{Def. } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`This $S$ is a decider for $\mathcal{A}_{\mathrm{TM}}$, which gives a contradiction as $\mathcal{A}_{\mathrm{TM}}$ is undecidable. We conclude that our assumption was wrong, so $EL$ is undecidable.`,
    },
  },

  {
    id: 'tm-exam24-resit-accept-reject-rev',
    midterm: 'midterm3',
    title: 'Accept x Implies Reject x^R (2024 Resit / 2023 Resit Q3)',
    aliases: ['\\text{if } M\' \\text{ accepts } x \\text{ then it rejects } x^R', 'Resit 2024 Q3', 'Resit 2023 Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Automata 2024 Resit Exam (Jan 24, 2024) Q3 & Model Answer', file: 'automatay3/exams/Automata 2024 Resit Exam.pdf', year: '2024', isExam: true },
      { label: 'exam-2023-resit.pdf (Jan 24, 2024) Q3 & Elaboration', file: 'automatay3/homewor_folder/Homework/Exams/exam-2023-resit.pdf', year: '2024', isExam: true },
    ],
    promptHint: String.raw`Exam Hint: Consider, when transforming a code $\langle M, w \rangle$ into a code $\langle M' \rangle$, acceptance of strings of the form $0y1$ and conditional rejection of strings of the form $1y0$ in order to construct an alleged decider for $\mathcal{A}_{\mathrm{TM}}$.`,
    statementProse: String.raw`Prove that the language $L$ given by
$$L = \{ \langle M' \rangle \mid \text{if TM } M' \text{ accepts } x \text{ then it rejects } x^R \}$$
is undecidable.`,
    formalDefinition: String.raw`L = \{ \langle M' \rangle \mid \forall x:\; M' \text{ accepts } x \implies M' \text{ rejects } x^R \}`,
    workedExample: {
      input: String.raw`M' \text{ accepts } 0y1 \text{ and rejects } 1y0 \implies \langle M' \rangle \in L`,
      output: String.raw`M' \text{ accepts } 0y1 \text{ and accepts/diverges on } 1y0 \implies \langle M' \rangle \notin L`,
      explanation: String.raw`Notice that $(0y1)^R = 1 y^R 0$, which has the form $1y'0$! And unlike $\mathit{RevClosed}_{\mathrm{TM}}$, here $M'$ must explicitly *reject* $x^R$ (not diverge on it) when $M$ accepts $w$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`For proof by contradiction, assume that TM $R$ decides $L$. We construct, based on $R$, a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (` + '`Automata 2024 Resit Exam.pdf`' + ` Q3 model answer).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$ for TM $M$ and string $w$)`,
      outerMachineSpec: String.raw`1. $S$ calls TM $T$ to transform $\langle M, w \rangle$ into $\langle M' \rangle$ as described on the right.
2. $S$ calls TM $R$ to decide whether $\langle M' \rangle \in L$.
3a. If TM $R$ accepts $\langle M' \rangle$ then TM $S$ accepts $\langle M, w \rangle$.
3b. If TM $R$ rejects $\langle M' \rangle$ then TM $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x \in \{0, 1\}^*$, produced by $T$)`,
      innerMachineSpec: String.raw`1. If $x$ is of the form $0y1$ with $y \in \{0, 1\}^*$ then $M'$ accepts $x$.
2. If $x$ is of the form $1y0$ with $y \in \{0, 1\}^*$ then $M'$ simulates $M$ on $w$:
   - $M'$ rejects $x$ if $M$ accepts $w$,
   - $M'$ accepts $x$ if $M$ rejects $w$.
3. Otherwise $M'$ diverges on $x$.`,
      verificationCases: [
        {
          label: String.raw`Observation on $\langle M' \rangle \in L$`,
          argument: String.raw`(i) $\langle M' \rangle \in L$ if $M$ accepts $w$, since (only) strings starting with $0$ and ending in $1$ are accepted by $M'$ and their reversals, strings starting with $1$ and ending in $0$, are rejected; (ii) $\langle M' \rangle \notin L$ if $M$ doesn't accept $w$, since strings starting with $0$ and ending in $1$ are accepted by $M'$ while their reversals (of the form $1y'0$) are either accepted or diverged upon.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`\text{TM } S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff \text{TM } R \text{ accepts } \langle M' \rangle`, justification: String.raw`\text{definition of } S` },
        { formula: String.raw`\iff M' \text{ accepts every } 0y1 \text{ and rejects every } 1y0`, justification: String.raw`\text{observation above, } R \text{ decides } L` },
        { formula: String.raw`\iff \text{TM } M \text{ accepts string } w`, justification: String.raw`\text{definition of } M'` },
        { formula: String.raw`\iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{definition of } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`We observe that TM $S$ always either accepts or rejects (as $R$ is a decider), so $S$ decides $\mathcal{A}_{\mathrm{TM}}$. This cannot be, since $\mathcal{A}_{\mathrm{TM}}$ is undecidable. Hence $L$ is undecidable.`,
    },
  },

  {
    id: 'tm-exam22-final-double',
    midterm: 'midterm3',
    title: 'Accept w Implies Accept ww (2022 Final Exam Q3)',
    aliases: ['\\text{if TM } M \\text{ accepts } w \\text{ then it accepts } ww', 'Final Exam 2022 Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Final Exam 2022 (Nov 2, 2022) Q3 & Handwritten Elab', file: 'automatay3/homewor_folder/Homework/Exams/elab-final-2022.pdf', year: '2022', isExam: true },
      { label: 'exam-2022-final.pdf Q3', file: 'automatay3/homewor_folder/Homework/Exams/exam-2022-final.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`Prove that the language $L$ given by
$$L = \{ \langle M \rangle \mid \text{for each input } w,\; \text{if TM } M \text{ accepts } w \text{ then it accepts } ww \}$$
is undecidable.`,
    formalDefinition: String.raw`L = \{ \langle M \rangle \mid \forall w:\; w \in \mathcal{L}(M) \implies ww \in \mathcal{L}(M) \}`,
    workedExample: {
      input: String.raw`\mathcal{L}(M') = \{0,1\}^* \implies \langle M' \rangle \in L`,
      output: String.raw`\mathcal{L}(M') = \{10\} \implies 10 \in \mathcal{L}(M') \text{ but } 1010 \notin \mathcal{L}(M') \implies \langle M' \rangle \notin L`,
      explanation: String.raw`Fixing one word $x = 10$ to be unconditionally accepted while all $x \neq 10$ depend on $M$ accepting $w$ forces $\mathcal{L}(M') \in \{\{10\}, \{0,1\}^*\}$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Assume TM $R$ decides $L$. Construct TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (` + '`elab-final-2022.pdf`' + ` pp. 3–4).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Input $\langle M, w \rangle$ is fed through TM $T$ yielding $\langle M' \rangle$ as defined on the right.
2. $\langle M' \rangle$ is presented to $R$ to decide if $\langle M' \rangle \in L$ or not.
3a. If $R$ accepts $\langle M' \rangle$, $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x \in \{0, 1\}^*$)`,
      innerMachineSpec: String.raw`1. If $x = 10$ then $M'$ accepts $x$.
2. If $x \neq 10$ then $M'$ runs $M$ on $w$:
   - $M'$ accepts $x$ if $M$ accepts $w$,
   - $M'$ rejects $x$ if $M$ rejects $w$.`,
      verificationCases: [
        {
          label: String.raw`Dichotomy on $\mathcal{L}(M')$`,
          argument: String.raw`Note: either $\mathcal{L}(M') = \{10\}$ (when $M$ rejects or diverges on $w$) and $\langle M' \rangle \notin L$ (since $10 \in \mathcal{L}(M')$ yet $1010 \notin \mathcal{L}(M')$), or $\mathcal{L}(M') = \{0, 1\}^*$ (when $M$ accepts $w$) and $\langle M' \rangle \in L$.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff R \text{ accepts } \langle M' \rangle`, justification: String.raw`\text{definition of } S` },
        { formula: String.raw`\iff \langle M' \rangle \in L`, justification: String.raw`\text{choice of TM } R` },
        { formula: String.raw`\iff \mathcal{L}(M') = \{0, 1\}^*`, justification: String.raw`\text{property of } M'` },
        { formula: String.raw`\iff M \text{ accepts } w \iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{definition of } M' \text{ and } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`Note, TM $S$ is a decider. Thus TM $S$ decides $\mathcal{A}_{\mathrm{TM}}$, which cannot be. The assumption for $R$ to exist is false. Hence $L$ is undecidable.`,
    },
  },

  {
    id: 'tm-exam22-resit-regular',
    midterm: 'midterm3',
    title: 'Regular Language TMs (REGULAR_TM, 2022 Resit & 2020 Final Q3)',
    aliases: ['REGULAR_{\\mathrm{TM}}', 'REG', 'Sipser Theorem 5.3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Resit Exam 2022 (Jan 25, 2023) Q3 & Handwritten Elab', file: 'automatay3/homewor_folder/Homework/Exams/elab-resit-2022.pdf', year: '2023', isExam: true },
      { label: 'Final Exam 2020 Q3', file: 'automatay3/exams/exam-2020-final.pdf', year: '2020', isExam: true },
      { label: 'Collected Exam Questions Q6 (Sipser Thm 5.3)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`The language $\mathit{REGULAR}_{\mathrm{TM}}$, also $\mathit{REG}$ for short, given by
$$\mathit{REGULAR}_{\mathrm{TM}} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts a regular language} \}$$
is undecidable. Prove this by reduction from $\mathcal{A}_{\mathrm{TM}}$:
- **(a)** Which language that is known to be undecidable can be used in the proof?
- **(b)** Construct, given a decider $R$ for $\mathit{REG}$, a TM $S$ that would decide the proposed language, and prove correctness via an equivalence proof.`,
    formalDefinition: String.raw`\mathit{REGULAR}_{\mathrm{TM}} = \{ \langle M \rangle \mid \mathcal{L}(M) \text{ is regular} \}`,
    workedExample: {
      input: String.raw`M \text{ accepts } w \implies \mathcal{L}(M') = \{0,1\}^* \text{ (regular)}`,
      output: String.raw`M \text{ does not accept } w \implies \mathcal{L}(M') = \{0^n 1^n \mid n \geqslant 0\} \text{ (non-regular)}`,
      explanation: String.raw`Just like $\mathit{ContextFree}_{\mathrm{TM}}$ uses $\{a^i b^i c^i\}$, $\mathit{REGULAR}_{\mathrm{TM}}$ embeds the canonical non-regular language $\{0^n 1^n \mid n \geqslant 0\}$ so $M'$ accepts $\Sigma^*$ iff $M$ accepts $w$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`**(a)** Use $\mathcal{A}_{\mathrm{TM}} = \{\langle M, w \rangle \mid \text{TM } M \text{ accepts input } w\}$.
**(b)** Assume TM $R$ decides $\mathit{REG}$. We construct $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (` + '`elab-resit-2022.pdf`' + ` p. 3).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Call $T$ to transform $\langle M, w \rangle$ into $\langle M' \rangle$ as defined on the right.
2. Call $R$ to decide if $\langle M' \rangle \in \mathit{REG}$.
3a. If $R$ accepts $\langle M' \rangle$, then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$, then $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x \in \{0, 1\}^*$)`,
      innerMachineSpec: String.raw`1. If $x = 0^n 1^n$ for some $n \geqslant 0$ then $M'$ accepts $x$.
2. Otherwise, $M'$ runs $M$ on $w$:
   3a. If $M$ accepts $w$ then $M'$ accepts $x$.
   3b. If $M$ rejects $w$ then $M'$ rejects $x$.`,
      verificationCases: [
        {
          label: String.raw`Note on $\mathcal{L}(M')$ & Termination of $S$`,
          argument: String.raw`Note $\mathcal{L}(M')$ is either $\{0^n 1^n \mid n \geqslant 0\}$ (when $M$ rejects or diverges on $w$) or $\{0, 1\}^*$ (when $M$ accepts $w$). Also, TM $S$ is a decider: TM $T$ always terminates, and TM $R$ is assumed to be a decider.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff R \text{ accepts } \langle M' \rangle`, justification: String.raw`\text{def. of } S` },
        { formula: String.raw`\iff \mathcal{L}(M') \text{ is regular}`, justification: String.raw`\text{choice of } R` },
        { formula: String.raw`\iff \mathcal{L}(M') = \{0, 1\}^*`, justification: String.raw`\text{property } M'` },
        { formula: String.raw`\iff M \text{ accepts } w \iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{def. of } M' \text{ and } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`So $S$ would decide $\mathcal{A}_{\mathrm{TM}}$, which cannot be. Therefore no TM $R$ for $\mathit{REG}$ exists and $\mathit{REG}$ is undecidable.`,
    },
  },

  {
    id: 'tm-exam-undec-double-tm',
    midterm: 'midterm3',
    title: 'Halt on w Implies Diverge on ww (Double_TM, Undecidability Elab Q3)',
    aliases: ['Double_{\\mathrm{TM}}', 'elab-undecidability Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'elab-undecidability.pdf Q3 (with Marking Guidelines)', file: 'automatay3/exams/homewor_folder/Homework/elab-undecidability.pdf', year: '2024', isExam: true },
    ],
    statementProse: String.raw`Consider the language $\mathit{Double}_{\mathrm{TM}}$ given by
$$\mathit{Double}_{\mathrm{TM}} = \{ \langle M \rangle \mid \text{if TM } M \text{ halts on input } w \text{ then } M \text{ diverges on input } ww \}.$$
Prove that the language $\mathit{Double}_{\mathrm{TM}}$ is undecidable by a reduction from $\mathcal{A}_{\mathrm{TM}}$.`,
    formalDefinition: String.raw`\mathit{Double}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall w:\; M \text{ halts on } w \implies M \text{ diverges on } ww \}`,
    workedExample: {
      input: String.raw`M' \text{ accepts length-1 strings and diverges on length } \neq 1 \implies \langle M' \rangle \in \mathit{Double}_{\mathrm{TM}}`,
      output: String.raw`M' \text{ accepts both length-1 and length-2 strings} \implies \langle M' \rangle \notin \mathit{Double}_{\mathrm{TM}}`,
      explanation: String.raw`A length-1 word $w$ satisfies $|ww| = 2$. Accepting $|x|=1$ unconditionally and running $M$ on $w$ when $|x|=2$ means $M'$ halts on length 2 iff $M$ accepts $w$.`,
    },
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`To arrive at a contradiction, suppose that TM $R$ decides $\mathit{Double}_{\mathrm{TM}}$. We construct TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (` + '`elab-undecidability.pdf`' + ` Q3).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$ for TM $M$ and input $w$)`,
      outerMachineSpec: String.raw`1. Transform $\langle M, w \rangle$ into $\langle M' \rangle$ as defined on the right.
2. Run $R$ to decide $\langle M' \rangle$.
3a. If TM $R$ accepts $\langle M' \rangle$: TM $S$ rejects $\langle M, w \rangle$.
3b. If TM $R$ rejects $\langle M' \rangle$: TM $S$ accepts $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. If $|x| = 1$ then $M'$ accepts $x$.
2. If $|x| = 2$ then $M'$ runs $M$ on its input $w$:
   2a. If $M$ accepts $w$: $M'$ accepts $x$.
   2b. Otherwise $M'$ diverges on $x$ (i.e. if $M$ rejects $w$, diverge; if $M$ diverges on $w$, step 2 diverges).
3. If $|x| = 0$ or $|x| > 2$ then $M'$ diverges on $x$.`,
      verificationCases: [
        {
          label: String.raw`Observation (i), (ii), (iii) on $M'$`,
          argument: String.raw`(i) If $M$ accepts $w$, then $M'$ accepts all strings of length $1$ and of length $2$, so $\langle M' \rangle \notin L$.
(ii) If $M$ rejects $w$, then $M'$ accepts all strings of length $1$ and diverges on all other strings, so $\langle M' \rangle \in L$.
(iii) If $M$ diverges on $w$, then also $M'$ accepts all strings of length $1$ and diverges on all other strings, so $\langle M' \rangle \in L$.
Therefore, $M \text{ accepts } w \iff \langle M' \rangle \notin L$.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`\text{TM } S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff \text{TM } R \text{ rejects } \langle M' \rangle`, justification: String.raw`\text{TM } S \text{ flips the decision of TM } R` },
        { formula: String.raw`\iff \langle M' \rangle \notin L`, justification: String.raw`R \text{ is assumed to decide } L` },
        { formula: String.raw`\iff \text{TM } M \text{ accepts } w`, justification: String.raw`\text{by the observation above}` },
        { formula: String.raw`\iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{definition } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`TM $S$ always terminates, hence $S$ is a decider for $\mathcal{A}_{\mathrm{TM}}$, which cannot be since $\mathcal{A}_{\mathrm{TM}}$ is undecidable. Contradiction. We conclude that $\mathit{Double}_{\mathrm{TM}}$ is undecidable.`,
    },
  },

  {
    id: 'tm-exam22-extra-inf-acc-rej',
    midterm: 'midterm3',
    title: 'Infinitely Many Accepts & Infinitely Many Rejects (2022 Extra Exam Q3)',
    aliases: ['\\text{accepts infinitely many and rejects infinitely many}', 'Extra Exam 2022 Q3'],
    category: 'tm-exams',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: false,
    sources: [
      { label: 'Extra Exam 2022 (Aug 16, 2023) Q3', file: 'automatay3/homewor_folder/Homework/Exams/exam-2022-extra.pdf', year: '2023', isExam: true },
    ],
    statementProse: String.raw`The language $L$ given by
$$L = \{ \langle M' \rangle \mid \text{TM } M' \text{ accepts infinitely many inputs and rejects infinitely many inputs} \}$$
is undecidable. Prove that $L$ is undecidable following this scheme:
- **(a)** Give a definition of the undecidable language $K$ that you aim to use.
- **(b)** Construct, given the assumed Turing machine $R$ for $L$, a Turing machine $S$ that would decide $K$. In particular, describe how transformer $T$ processes its input.
- **(c)** Prove, e.g. via an equivalence proof, that the constructed Turing machine $S$ indeed would decide $K$.`,
    formalDefinition: String.raw`L = \{ \langle M' \rangle \mid |\mathcal{L}(M')| = \infty \land |\{x \mid M' \text{ rejects } x\}| = \infty \}`,
  },

  {
    id: 'tm-exam20-extra-aeps',
    midterm: 'midterm3',
    title: 'Empty-String Acceptance (A_EPS, 2020 Extra Exam Q3)',
    aliases: ['A_{\\mathrm{EPS}}', 'Extra Exam 2020 Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'many-one-reduction'],
    hasSolution: false,
    sources: [
      { label: 'Extra Exam 2020 (Aug 16, 2021) Q3', file: 'automatay3/homewor_folder/Homework/Exams/exam-2020-extra.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`Prove that the language $A_{\mathrm{EPS}}$ given by
$$A_{\mathrm{EPS}} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts } \varepsilon \}$$
is undecidable.`,
    formalDefinition: String.raw`A_{\mathrm{EPS}} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts } \varepsilon \}`,
  },

  {
    id: 'tm-archive-pal-tm',
    midterm: 'midterm3',
    title: 'Accepts All Palindromes (PAL_TM)',
    aliases: ['PAL_{\\mathrm{TM}}', 'Week 5 Archive Ex. 3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Week 5 Solutions (Ex. 3)', file: 'automatay3/2IRR90_exercises_week5_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`Show that the language $\mathit{PAL}_{\mathrm{TM}}$ given by
$$\mathit{PAL}_{\mathrm{TM}} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts all palindromes over its input alphabet} \}$$
is undecidable.`,
    formalDefinition: String.raw`\mathit{PAL}_{\mathrm{TM}} = \{ \langle M \rangle \mid \forall x \in \Sigma^*:\; x = x^R \implies x \in \mathcal{L}(M) \}`,
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose, to arrive at a contradiction, that TM $R$ decides $\mathit{PAL}_{\mathrm{TM}}$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ (` + '`2IRR90_exercises_week5_solutions.pdf`' + ` Ex. 3).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Compute the code $\langle M' \rangle$ of the TM $M'$ defined on the right.
2. Feed $\langle M' \rangle$ to $R$ to decide if $\langle M' \rangle \in \mathit{PAL}_{\mathrm{TM}}$.
3a. If $R$ accepts $\langle M' \rangle$ then $S$ accepts $\langle M, w \rangle$.
3b. If $R$ rejects $\langle M' \rangle$ then $S$ rejects $\langle M, w \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. $M'$ runs $M$ on $w$.
2a. If $M$ accepts $w$ then $M'$ accepts $x$.
2b. If $M$ rejects $w$ then $M'$ rejects $x$.`,
      verificationCases: [
        {
          label: String.raw`Cases (i), (ii), (iii) for $M$ on $w$`,
          argument: String.raw`(i) If $M$ accepts $w$, then $M'$ accepts all input, hence also all palindromes, so $\langle M' \rangle \in \mathit{PAL}_{\mathrm{TM}}$.
(ii) If $M$ rejects $w$, then $M'$ rejects all input, hence doesn't accept all palindromes, so $\langle M' \rangle \notin \mathit{PAL}_{\mathrm{TM}}$.
(iii) If $M$ diverges on $w$, then $M'$ diverges on all input, hence doesn't accept all palindromes, so $\langle M' \rangle \notin \mathit{PAL}_{\mathrm{TM}}$.`,
        },
      ],
      equivalenceSteps: [
        { formula: String.raw`\text{TM } S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff \text{TM } R \text{ accepts } \langle M' \rangle`, justification: String.raw`S \text{ copies decision of } R` },
        { formula: String.raw`\iff \langle M' \rangle \in \mathit{PAL}_{\mathrm{TM}}`, justification: String.raw`R \text{ decides } \mathit{PAL}_{\mathrm{TM}}` },
        { formula: String.raw`\iff M \text{ accepts } w \iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{observation above and definition } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`Because $S$ always terminates, $S$ decides $\mathcal{A}_{\mathrm{TM}}$. This cannot be. Hence $\mathit{PAL}_{\mathrm{TM}}$ is undecidable.`,
    },
  },

  {
    id: 'tm-archive-five',
    midterm: 'midterm3',
    title: 'Accepts a String of Length 5 (FIVE, Linz 12.2.2a)',
    aliases: ['FIVE', 'Linz 12.2.2a'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['turing-reduction', 'accept-reject-diverge'],
    hasSolution: true,
    sources: [
      { label: 'Collected Exam Questions Q1 & Elaboration (Linz 12.2.2a)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`Prove that the language $\mathit{FIVE}$ given by
$$\mathit{FIVE} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts a string of length } 5 \}$$
is undecidable.`,
    formalDefinition: String.raw`\mathit{FIVE} = \{ \langle M \rangle \mid \exists x \in \mathcal{L}(M):\; |x| = 5 \}`,
    turingSolution: {
      proofKind: 'turing-reduction',
      knownProblem: String.raw`\mathcal{A}_{\mathrm{TM}}`,
      assumptionAndSetup: String.raw`Suppose that TM $R$ decides $\mathit{FIVE}$. To arrive at a contradiction we construct a TM $S$ that decides $\mathcal{A}_{\mathrm{TM}}$ (` + '`collected-exam-level-questions.pdf`' + ` Elaboration 1).`,
      outerMachineTitle: String.raw`TM $S$ (On input $\langle M, w \rangle$)`,
      outerMachineSpec: String.raw`1. Run $T$ on $\langle M, w \rangle$ to obtain $\langle M' \rangle$.
2. Run $R$ on $\langle M' \rangle$.
3. $S$ accepts/rejects $\langle M, w \rangle$ if $R$ accepts/rejects $\langle M' \rangle$.`,
      innerMachineTitle: String.raw`TM $M'$ (On input $x$)`,
      innerMachineSpec: String.raw`1. If $|x| = 5$, $M'$ runs $M$ on $w$ and accepts/rejects/diverges for $x$ if $M$ does so for $w$.
2. If $|x| \neq 5$, $M'$ rejects $x$.`,
      equivalenceSteps: [
        { formula: String.raw`S \text{ accepts } \langle M, w \rangle`, justification: '' },
        { formula: String.raw`\iff R \text{ accepts } \langle M' \rangle`, justification: String.raw`\text{def. of } S` },
        { formula: String.raw`\iff M' \text{ accepts a string } x \text{ of length } 5`, justification: String.raw`R \text{ decides } \mathit{FIVE}` },
        { formula: String.raw`\iff M \text{ accepts } w`, justification: String.raw`\text{def. of } M'` },
        { formula: String.raw`\iff \langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}`, justification: String.raw`\text{def. of } \mathcal{A}_{\mathrm{TM}}` },
      ],
      conclusion: String.raw`Note that TM $S$ is a decider since $R$ is. So $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting undecidability of $\mathcal{A}_{\mathrm{TM}}$. Hence $\mathit{FIVE}$ is undecidable.`,
    },
  },

  {
    id: 'tm-archive-fin-tm',
    midterm: 'midterm3',
    title: 'Finite Language TMs (FIN_TM, Final Exam 2019 Q3)',
    aliases: ['FIN_{\\mathrm{TM}}', 'Final Exam 2019 Q3'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['many-one-reduction', 'turing-reduction'],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q3 (Final Exam 2019 Q3)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    promptHint: String.raw`Printed Hint: You may want to use a reduction $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathit{FIN}_{\mathrm{TM}}$ (or $\mathcal{A}_{\mathrm{TM}} \leqslant_m \mathit{FIN}_{\mathrm{TM}}$; wait: note in the original sheet $\overline{\mathcal{A}_{\mathrm{TM}}}$ vs $\mathcal{A}_{\mathrm{TM}}$ depends on whether $M'$ accepts finite vs $\Sigma^*$).`,
    statementProse: String.raw`The language $\mathit{FIN}_{\mathrm{TM}}$ consists of the codes of all Turing machines of which the language is finite, i.e.,
$$\mathit{FIN}_{\mathrm{TM}} = \{ \langle M \rangle \mid \text{TM } M \text{ accepts finitely many strings only} \}.$$
Prove that the language $\mathit{FIN}_{\mathrm{TM}}$ is undecidable.`,
    formalDefinition: String.raw`\mathit{FIN}_{\mathrm{TM}} = \{ \langle M \rangle \mid |\mathcal{L}(M)| < \infty \}`,
  },

  {
    id: 'tm-archive-int-tm',
    midterm: 'midterm3',
    title: 'Exact Intersection Cardinality (INT_TM, HMU 9.3.5 Variant)',
    aliases: ['INT_{\\mathrm{TM}}', 'HMU 9.3.5'],
    category: 'tm-exams',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'many-one-reduction'],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q2 (HMU 9.3.5 variant)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`Prove that the language $\mathit{INT}_{\mathrm{TM}}$ given by
$$\mathit{INT}_{\mathrm{TM}} = \{ \langle M_1, M_2, k \rangle \mid |\mathcal{L}(M_1) \cap \mathcal{L}(M_2)| = k \text{ for TMs } M_1, M_2 \text{ and } k \geqslant 0 \}$$
is undecidable.`,
    formalDefinition: String.raw`\mathit{INT}_{\mathrm{TM}} = \{ \langle M_1, M_2, k \rangle \mid |\mathcal{L}(M_1) \cap \mathcal{L}(M_2)| = k,\; k \geqslant 0 \}`,
  },

  {
    id: 'tm-archive-unreachable',
    midterm: 'midterm3',
    title: 'Unreachable State in a TM (Sipser 5.29 / 5.13)',
    aliases: ['Unreachable State', 'Sipser 5.29'],
    category: 'tm-exams',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    turingTechniques: ['turing-reduction', 'many-one-reduction'],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q4 (Sipser 5.29 / 5.13)', file: 'automatay3/homewor_folder/Homework/Exams/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`A *reachable state* in a Turing machine—being a regular state or the accept state or the reject state—is a state that is entered during the computation for at least one input string. An *unreachable state* is a state that is not reachable.
Consider the problem of determining whether for Turing machine $M$ the state $q$ is unreachable. Formulate this problem as a language and show that it is undecidable.`,
    formalDefinition: String.raw`\mathit{UNREACHABLE}_{\mathrm{TM}} = \{ \langle M, q \rangle \mid \text{state } q \text{ of TM } M \text{ is never entered on any input } x \in \Sigma^* \}`,
  },

  {
    id: 'tm-archive-dfa-decidable',
    midterm: 'midterm3',
    title: 'DFA Decidability Benchmarks (ALL_DFA & Reversal-Closed DFA)',
    aliases: ['ALL_{\\mathrm{DFA}}', 'EQ_{\\mathrm{DFA}}', 'Week 5 Archive Ex. 1 & 2'],
    category: 'tm-re-decidable',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    turingTechniques: ['decidable-re'],
    hasSolution: true,
    sources: [
      { label: 'Week 5 Solutions (Ex. 1 & Ex. 2)', file: 'automatay3/2IRR90_exercises_week5_solutions.pdf', year: '2024' },
    ],
    disambiguationNote: String.raw`Contrast this with $\mathit{RevClosed}_{\mathrm{TM}}$ (Sheet 6 Ex. 1): for **TMs**, reversal closure is undecidable, whereas for **DFAs**, because $\mathcal{L}(D)^R$ is regular and $\mathcal{EQ}_{\mathrm{DFA}}$ is decidable, the exact same property is **decidable**!`,
    statementProse: String.raw`Prove that the following two DFA languages are **decidable**:
- **(a)** (Sipser 4.3) $\mathit{ALL}_{\mathrm{DFA}} = \{ \langle A \rangle \mid \text{DFA } A \text{ accepts } \Sigma^* \}$.
- **(b)** (Sipser 4.20) $L = \{ \langle D \rangle \mid \text{if DFA } D \text{ accepts } w \text{ then } D \text{ accepts } w^R \}$, using the fact that $\mathcal{EQ}_{\mathrm{DFA}}$ is decidable.`,
    formalDefinition: String.raw`\mathit{ALL}_{\mathrm{DFA}} = \{ \langle A \rangle \mid \mathcal{L}(A) = \Sigma^* \} \quad\text{and}\quad L_{\mathrm{Rev,DFA}} = \{ \langle D \rangle \mid \mathcal{L}(D) = \mathcal{L}(D)^R \}`,
    turingSolution: {
      proofKind: 'mixed-parts',
      assumptionAndSetup: String.raw`Both proofs appear in ` + '`2IRR90_exercises_week5_solutions.pdf`' + ` Exercises 1 & 2 (note: in part (b), checking $w \in \mathcal{L}(D) \implies w^R \in \mathcal{L}(D)$ directly by words may require infinitely many checks, so we reduce to $\mathcal{EQ}_{\mathrm{DFA}}$).`,
      subParts: [
        {
          partLabel: '(a) ALL_DFA is Decidable',
          verdict: 'decidable',
          solutionText: String.raw`Given the code $\langle A \rangle$ of a DFA $A$, we need only check (via graph reachability from $q_0$) that **all reachable states of $A$ are accepting** (equivalently, complement $A$ and run the decider for $\mathcal{E}_{\mathrm{DFA}}$). Since $A$ has finitely many states, reachability terminates on every input.`,
          conclusion: String.raw`Thus $\mathit{ALL}_{\mathrm{DFA}}$ is decidable.`,
        },
        {
          partLabel: '(b) Reversal-Closed DFA Language is Decidable',
          verdict: 'decidable',
          outerMachineTitle: String.raw`TM $S$ (Deciding $L$ using decider $R$ for $\mathcal{EQ}_{\mathrm{DFA}}$)`,
          outerMachineSpec: String.raw`1. Given input $\langle D \rangle$, compute the code $\langle D^R \rangle$ of the DFA $D^R$ accepting $\mathcal{L}(D)^R$ (by (i) building an NFA for $\mathcal{L}(D)^R$: add a new initial state with $\varepsilon$-moves to each final state of $D$, make $D$'s initial state final, reverse every transition; and (ii) determinizing this NFA to a DFA).
2. Feed $\langle D, D^R \rangle$ to TM $R$.
3. $S$ accepts $\langle D \rangle$ if $R$ accepts $\langle D, D^R \rangle$, and rejects if $R$ rejects.`,
          cases: [
            {
              label: String.raw`Correctness Equivalence`,
              argument: String.raw`$S$ accepts $\langle D \rangle \iff R$ accepts $\langle D, D^R \rangle \iff \langle D, D^R \rangle \in \mathcal{EQ}_{\mathrm{DFA}} \iff \mathcal{L}(D) = \mathcal{L}(D^R) \iff \forall w \in \Sigma^*:\; (D \text{ accepts } w \iff D^R \text{ accepts } w) \iff \forall w \in \Sigma^*:\; (D \text{ accepts } w \iff D \text{ accepts } w^R) \iff \langle D \rangle \in L$. (Note: $\mathcal{L}(D) \subseteq \mathcal{L}(D)^R \iff \mathcal{L}(D) = \mathcal{L}(D)^R$ because $|w| = |w^R|$ and reversal is an involution.)`,
            },
          ],
          conclusion: String.raw`Since $S$ always terminates, $S$ decides $L$, so $L$ is decidable.`,
        },
      ],
      conclusion: String.raw`Both $\mathit{ALL}_{\mathrm{DFA}}$ and reversal-closedness for DFAs are decidable.`,
    },
  },
];
