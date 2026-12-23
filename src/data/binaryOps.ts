import { Exercise } from './types';

export const BINARY_OPS_EXERCISES: Exercise[] = [
  {
    id: 'two-pieces',
    title: 'TWOPIECES',
    aliases: ['\\mathit{TWOPIECES}(A, B)', '\\text{Prefix}(A) \\circ \\text{Suffix}(B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Week 2 Solutions Ex. 2 (Q2.2, Sipser)', file: 'automatay2/2IRR90_exercises_week2_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`For languages $A, B \subseteq \Sigma^*$, the language $\mathit{TWOPIECES}(A, B)$ consists of all strings formed by concatenating a prefix of a word in $A$ with a suffix of a word in $B$. Construct an NFA $N$ from DFAs $D_1$ and $D_2$ for $A$ and $B$ (assuming disjoint state sets) and prove that $\mathcal{L}(N) = \mathit{TWOPIECES}(A, B)$.`,
    formalDefinition: String.raw`\mathit{TWOPIECES}(A, B) = \{ xy' \mid \exists u \in A\; \exists v \in B : x \text{ is a prefix of } u \land y' \text{ is a suffix of } v \}`,
    workedExample: {
      input: String.raw`A = \{ ab \},\; B = \{ cd \}`,
      output: String.raw`\mathit{TWOPIECES}(A, B) = \{ \varepsilon, d, cd, a, ad, acd, ab, abd, abcd \}`,
      explanation: String.raw`Prefixes of $ab$ are $\{\varepsilon, a, ab\}$ and suffixes of $cd$ are $\{\varepsilon, d, cd\}$; $\mathit{TWOPIECES}(A, B)$ is their concatenation.`,
    },
    hint: String.raw`Take the disjoint union $Q \cup P$, start in $q_0$, accept in $F_2$, and add $\varepsilon$-transitions from every **productive** state $q \in Q$ (can reach $F_1$ in $D_1$) to every **reachable** state $p \in P$ (reachable from $p_0$ in $D_2$)!`,
    intuition: String.raw`Reading $x$ inside $D_1$ to a productive state $q$ guarantees that $x$ can be extended by some $x'$ to $xx' \in A$ (so $x$ is a prefix of a word in $A$). Jumping via $\varepsilon$ into a reachable state $p$ of $D_2$ guarantees some $y$ reaches $p$ from $p_0$; finishing $y'$ from $p$ to $F_2$ guarantees $yy' \in B$ (so $y'$ is a suffix of a word in $B$).`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A$ and $B$ are regular. Pick DFAs $D_1 = (Q, \Sigma, \delta_1, q_0, F_1)$ and $D_2 = (P, \Sigma, \delta_2, p_0, F_2)$ accepting $A$ and $B$, respectively. Without loss of generality, assume $Q \cap P = \emptyset$. Recall that $q \in Q$ is *productive* in $D_1$ iff $\exists x' \in \Sigma^* \exists q_f \in F_1 : (q, x') \vdash_{D_1}^* (q_f, \varepsilon)$, and $p \in P$ is *reachable* in $D_2$ iff $\exists y \in \Sigma^* : (p_0, y) \vdash_{D_2}^* (p, \varepsilon)$.`,
      tupleDefinition: String.raw`N = (Q \cup P,\; \Sigma,\; \delta,\; q_0,\; F_2)`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_1(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\{ p \in P \mid p \text{ is reachable in } D_2 \}`, condition: String.raw`\text{for all } q \in Q \text{ that are productive in } D_1` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q \text{ that are not productive in } D_1` },
        { lhs: String.raw`\delta(p, a)`, rhs: String.raw`\{\delta_2(p, a)\}`, condition: String.raw`\text{for all } p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(p, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $p_f \in F_2$ such that $(q_0, w) \vdash_N^* (p_f, \varepsilon)$. By the structure of $N$ (since $q_0 \in Q$, $p_f \in P$, $Q \cap P = \emptyset$, and by definition of $\delta$ the only transitions from $Q$ to $P$ are $\varepsilon$-transitions from productive states of $D_1$ to reachable states of $D_2$), there exist $x, y' \in \Sigma^*$ with $w = xy'$, a productive state $q \in Q$, and a reachable state $p \in P$ such that
$$(q_0, xy') \vdash_N^* (q, y') \vdash_N (p, y') \vdash_N^* (p_f, \varepsilon).$$
Since $N$ inherits the transitions of $D_1$ on $Q$ and $D_2$ on $P$, by properties of $\vdash^*$ (independence of future input) we have $(q_0, x) \vdash_{D_1}^* (q, \varepsilon)$ and $(p, y') \vdash_{D_2}^* (p_f, \varepsilon)$. Because $q$ is productive in $D_1$, by definition of productive there exist $x' \in \Sigma^*$ and $q_f \in F_1$ with $(q, x') \vdash_{D_1}^* (q_f, \varepsilon)$, so by properties of $\vdash_{D_1}^*$ (independence of future input and transitivity) we obtain $(q_0, xx') \vdash_{D_1}^* (q, x') \vdash_{D_1}^* (q_f, \varepsilon)$; by definition of $\mathcal{L}$, $u = xx' \in \mathcal{L}(D_1) = A$ has $x$ as a prefix. Because $p$ is reachable in $D_2$, by definition of reachable there exists $y \in \Sigma^*$ with $(p_0, y) \vdash_{D_2}^* (p, \varepsilon)$, so by properties of $\vdash_{D_2}^*$ (independence of future input and transitivity) we obtain $(p_0, yy') \vdash_{D_2}^* (p, y') \vdash_{D_2}^* (p_f, \varepsilon)$; by definition of $\mathcal{L}$, $v = yy' \in \mathcal{L}(D_2) = B$ has $y'$ as a suffix. Therefore, by definition of $\mathit{TWOPIECES}$, $w = xy' \in \mathit{TWOPIECES}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{TWOPIECES}(A, B)$. By definition of $\mathit{TWOPIECES}$, there exist $x, y', x', y \in \Sigma^*$ such that $w = xy'$, $u = xx' \in A$, and $v = yy' \in B$. Since $A = \mathcal{L}(D_1)$ and $B = \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ there exist $q_f \in F_1$ and $p_f \in F_2$ with $(q_0, xx') \vdash_{D_1}^* (q_f, \varepsilon)$ and $(p_0, yy') \vdash_{D_2}^* (p_f, \varepsilon)$. Expanding both computations yields states $q \in Q$ and $p \in P$ such that
$$(q_0, xx') \vdash_{D_1}^* (q, x') \vdash_{D_1}^* (q_f, \varepsilon) \quad \text{and} \quad (p_0, yy') \vdash_{D_2}^* (p, y') \vdash_{D_2}^* (p_f, \varepsilon).$$
By properties of $\vdash_{D_1}^*$ and $\vdash_{D_2}^*$ (independence of future input), we have $(q_0, x) \vdash_{D_1}^* (q, \varepsilon)$ and $(p_0, y) \vdash_{D_2}^* (p, \varepsilon)$. Since $(q, x') \vdash_{D_1}^* (q_f, \varepsilon)$ with $q_f \in F_1$, $q$ is productive in $D_1$ by definition; and since $(p_0, y) \vdash_{D_2}^* (p, \varepsilon)$, $p$ is reachable in $D_2$ by definition. Hence $p \in \delta(q, \varepsilon)$ by definition of $\delta$, giving $(q, \varepsilon) \vdash_N (p, \varepsilon)$ by definition of $\vdash_N$. Moreover, since $N$ inherits $D_1$'s transitions on $Q$ and $D_2$'s transitions on $P$, we have $(q_0, x) \vdash_N^* (q, \varepsilon)$ and $(p, y') \vdash_N^* (p_f, \varepsilon)$. By properties of $\vdash_N^*$ (independence of future input and transitivity), we obtain
$$(q_0, xy') \vdash_N^* (q, y') \vdash_N (p, y') \vdash_N^* (p_f, \varepsilon).$$
Since $p_f \in F_2$, by definition of $\mathcal{L}$ we conclude that $w = xy' \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\mathit{TWOPIECES}(A, B)$, it follows that $\mathit{TWOPIECES}(A, B)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Week 2 Solutions Ex. 2 (2024 Official & Q2.2)',
      oldConstructionSummary: String.raw`Same disjoint-union NFA $N = (Q \cup P, \Sigma, \delta, q_0, F_2)$ with $\varepsilon$-jumps from productive states in $Q$ to reachable states in $P$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists p_f \in F_2 : (q_0, w) \vdash_N^* (p_f, \varepsilon)`, justification: 'def. L(N)' },
        { formula: String.raw`\iff \exists q \in Q \exists p \in P \exists p_f \in F_2 \exists x, y' \in \Sigma^* : w = xy' \land (q_0, xy') \vdash_N^* (q, y') \vdash_N (p, y') \vdash_N^* (p_f, \varepsilon) \text{ with } q \text{ productive in } D_1,\; p \text{ reachable in } D_2`, justification: 'only way from Q to P is via ε-transition' },
        { formula: String.raw`\iff \exists q \in Q \exists p \in P \exists q_f \in F_1 \exists p_f \in F_2 \exists x, x', y, y' \in \Sigma^* : w = xy' \land (q_0, x) \vdash_{D_1}^* (q, \varepsilon) \land (q, x') \vdash_{D_1}^* (q_f, \varepsilon) \land (p_0, y) \vdash_{D_2}^* (p, \varepsilon) \land (p, y') \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'def. δ, productive, reachable' },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 \exists x, x', y, y' \in \Sigma^* : w = xy' \land (q_0, xx') \vdash_{D_1}^* (q_f, \varepsilon) \land (p_0, yy') \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'property of ⊢*_{D_1} and ⊢*_{D_2}' },
        { formula: String.raw`\iff \exists u \in A \exists v \in B \exists x, y' \in \Sigma^* : w = xy' \land x \text{ prefix of } u \land y' \text{ suffix of } v`, justification: 'L(D_1)=A, L(D_2)=B' },
        { formula: String.raw`\iff w \in \mathit{TWOPIECES}(A, B)`, justification: 'def. TWOPIECES(A, B)' },
      ],
      styleShiftNotes: [
        'Fixes two minor typos in the 2024 Week 2 PDFs (a chaining slip (q_0, x) ⊢*_N (q, ε) ⊢_N (p, y\') on p. 2, and wrong subscripts ⊢*_N instead of ⊢*_{D_1}, ⊢*_{D_2} in Q2.2 on p. 6).',
        'Rewrites the equivalence chain into crisp natural-language ⊆ and ⊇ inclusions.',
      ],
    },
  },
  {
    id: 'matched',
    title: 'Matched',
    aliases: ['\\text{Matched}(A, B)', '\\mathit{MATCHED}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['product'],
    sources: [
      { label: 'Bundle 1 Ex. 7 / Exercise Sheet 2 Ex. 8', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Week 2 Solutions Ex. 3* (Q2.3)', file: 'automatay2/2IRR90_exercises_week2_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`Define for languages $A, B \subseteq \Sigma^*$ the language $\text{Matched}(A, B)$ of all words in $A$ whose length equals the length of at least one word in $B$. Prove that the class of regular languages is closed under $\text{Matched}$.`,
    formalDefinition: String.raw`\text{Matched}(A, B) = \{ u \in A \mid \exists v \in B : |u| = |v| \}`,
    workedExample: {
      input: String.raw`A = \{ a, ab, bbb \},\; B = \{ 00, 1111 \}`,
      output: String.raw`\text{Matched}(A, B) = \{ ab \}`,
      explanation: String.raw`Only $ab \in A$ (length 2) has a matching-length partner in $B$ (namely $00$).`,
    },
    hint: String.raw`Use a product NFA $Q \times P$ with NO $\varepsilon$-transitions: on reading symbol $a$, advance $D_1$ on $a$ while simultaneously advancing $D_2$ on *any* guessed symbol $b \in \Sigma$!`,
    intuition: String.raw`Simulate $D_1$ deterministically on the actual input $u$ while running $D_2$ nondeterministically on an arbitrary word $v$ of the exact same length: each input symbol $a$ triggers $\delta_1(q, a)$ in coordinate 1 and $\delta_2(p, b)$ (for any $b \in \Sigma$) in coordinate 2.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular and pick DFAs $D_1 = (Q, \Sigma, \delta_1, q_0, F_1)$ and $D_2 = (P, \Sigma, \delta_2, p_0, F_2)$ accepting $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`N = (Q \times P,\; \Sigma,\; \delta,\; \langle q_0, p_0 \rangle,\; F_1 \times F_2)`,
      transitions: [
        { lhs: String.raw`\delta(\langle q, p \rangle, a)`, rhs: String.raw`\{ \langle \delta_1(q, a), \delta_2(p, b) \rangle \mid b \in \Sigma \}`, condition: String.raw`\text{for all } q \in Q,\; p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle q, p \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$, all $q, q' \in Q$, and all $p, p' \in P$: $(\langle q, p \rangle, w) \vdash_N^* (\langle q', p' \rangle, \varepsilon)$ if, and only if, $(q, w) \vdash_{D_1}^* (q', \varepsilon)$ and there exists $v \in \Sigma^*$ such that $|v| = |w|$ and $(p, v) \vdash_{D_2}^* (p', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$.

**Base case** ($w = \varepsilon$): By definition of $\delta$, $N$ has no $\varepsilon$-transitions, so by definition of $\vdash_N^*$, $(\langle q, p \rangle, \varepsilon) \vdash_N^* (\langle q', p' \rangle, \varepsilon)$ holds iff $q = q'$ and $p = p'$. The unique word $v$ with $|v| = 0$ is $v = \varepsilon$, and by definition of $\vdash_{D_1}^*$ and $\vdash_{D_2}^*$, $(q, \varepsilon) \vdash_{D_1}^* (q', \varepsilon) \land (p, \varepsilon) \vdash_{D_2}^* (p', \varepsilon)$ likewise holds iff $q = q'$ and $p = p'$.

**Induction step**: Let $w = au$ with $a \in \Sigma$ and $u \in \Sigma^*$, and assume the claim holds for $u$ (IH).
- $\Rightarrow$: Suppose $(\langle q, p \rangle, au) \vdash_N^* (\langle q', p' \rangle, \varepsilon)$. By definition of $\delta$ (since $N$ has no $\varepsilon$-transitions), the first step reaches some $\langle r, s \rangle \in \delta(\langle q, p \rangle, a)$, so $r = \delta_1(q, a)$, $s = \delta_2(p, b)$ for some $b \in \Sigma$, and $(\langle r, s \rangle, u) \vdash_N^* (\langle q', p' \rangle, \varepsilon)$. By IH, $(r, u) \vdash_{D_1}^* (q', \varepsilon)$ and there exists $v' \in \Sigma^*$ with $|v'| = |u|$ and $(s, v') \vdash_{D_2}^* (p', \varepsilon)$. Setting $v = bv'$ gives $|v| = 1 + |v'| = |au| = |w|$; by definition of $\vdash_{D_1}, \vdash_{D_2}$ and transitivity, $(q, au) \vdash_{D_1} (r, u) \vdash_{D_1}^* (q', \varepsilon)$ and $(p, bv') \vdash_{D_2} (s, v') \vdash_{D_2}^* (p', \varepsilon)$.
- $\Leftarrow$: Suppose $(q, au) \vdash_{D_1}^* (q', \varepsilon)$ and there exists $v \in \Sigma^*$ with $|v| = |au|$ and $(p, v) \vdash_{D_2}^* (p', \varepsilon)$. Since $|v| \geqslant 1$, write $v = bv'$ with $b \in \Sigma$ and $|v'| = |u|$. Expanding the first step of both runs gives $r = \delta_1(q, a)$ with $(r, u) \vdash_{D_1}^* (q', \varepsilon)$ and $s = \delta_2(p, b)$ with $(s, v') \vdash_{D_2}^* (p', \varepsilon)$ by definition of $\vdash_{D_1}$ and $\vdash_{D_2}$. By IH, $(\langle r, s \rangle, u) \vdash_N^* (\langle q', p' \rangle, \varepsilon)$. Since $\langle r, s \rangle \in \delta(\langle q, p \rangle, a)$ by definition of $\delta$, prepending $(\langle q, p \rangle, au) \vdash_N (\langle r, s \rangle, u)$ (by definition of $\vdash_N$ and transitivity) completes the step.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_f \in F_1$ and $p_f \in F_2$ such that $(\langle q_0, p_0 \rangle, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$. By the auxiliary lemma, we obtain $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$ and some $v \in \Sigma^*$ with $|v| = |w|$ and $(p_0, v) \vdash_{D_2}^* (p_f, \varepsilon)$. Since $q_f \in F_1$ and $p_f \in F_2$, by definition of $\mathcal{L}$ we have $w \in \mathcal{L}(D_1) = A$ and $v \in \mathcal{L}(D_2) = B$ with $|w| = |v|$, hence by definition of $\text{Matched}$, $w \in \text{Matched}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Matched}(A, B)$. By definition of $\text{Matched}$, $w \in A$ and there exists $v \in B$ such that $|w| = |v|$. Since $A = \mathcal{L}(D_1)$ and $B = \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ there exist $q_f \in F_1$ and $p_f \in F_2$ with $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$ and $(p_0, v) \vdash_{D_2}^* (p_f, \varepsilon)$. By the auxiliary lemma, it follows that $(\langle q_0, p_0 \rangle, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$. Since $\langle q_f, p_f \rangle \in F_1 \times F_2$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Matched}(A, B)$, it follows that $\text{Matched}(A, B)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Week 2 Solutions Ex. 3* (2024 Official p. 3 & Q2.3 p. 7)',
      oldConstructionSummary: String.raw`Identical product NFA $N = (Q \times P, \Sigma, \delta, \langle q_0, p_0 \rangle, F_1 \times F_2)$ with no $\varepsilon$-transitions.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 : (\langle q_0, p_0 \rangle, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)`, justification: 'definition L(N)' },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 \exists v \in \Sigma^* : (q_0, w) \vdash_{D_1}^* (q_f, \varepsilon) \land (p_0, v) \vdash_{D_2}^* (p_f, \varepsilon) \land |w| = |v|`, justification: 'correspondence of δ with δ_1, δ_2 (asserted without induction in 2024 official p. 3; expanded with ellipses in Q2.3)' },
        { formula: String.raw`\iff w \in \mathcal{L}(D_1) \land \exists v \in \mathcal{L}(D_2) : |w| = |v|`, justification: 'definition L(D_1), L(D_2)' },
        { formula: String.raw`\iff w \in \mathit{MATCHED}(A, B)`, justification: 'choice of D_1, D_2 and def. MATCHED' },
      ],
      styleShiftNotes: [
        'Closes the gap from 2024 Official p. 3 (which jumped straight from ⊢*_N to ⊢*_{D_1} ∧ ⊢*_{D_2} ∧ |w|=|v| in one unannotated step) by providing a rigorous collapsible structural-induction lemma.',
        'Rewrites the top-level proof into explicit ⊆ and ⊇ inclusions.',
      ],
    },
  },
  {
    id: 'match-ones',
    title: 'MatchOnes (B ←¹ C)',
    aliases: ['\\text{MatchOnes}(A, B)', 'B \\xleftarrow{1} C'],
    category: 'binary',
    difficulty: 'extended',
    provenance: 'official-2026',
    flavors: ['product', 'new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 8 ★ (Sipser — Official 2026, proof completed)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
      { label: 'Collected Exam-Level Questions Q9 (Sipser 1.34 / 1.44)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`Let $\Sigma = \{0, 1\}$. For languages $A, B \subseteq \Sigma^*$, the language $\text{MatchOnes}(A, B)$ (written $B \xleftarrow{1} C$ in Sipser / Collected Q9) consists of all words $u \in A$ that have the same number of $1$'s as some word $v \in B$. Prove that the class of regular languages is closed under $\text{MatchOnes}$. (Official 2026 solutions give both Sipser's NFA and a large-step NFA with a partial induction proof; the omitted $\Leftarrow$ and $\supseteq$ parts are completed and typos fixed here.)`,
    formalDefinition: String.raw`\text{MatchOnes}(A, B) = \{ u \in A \mid \exists v \in B : \#_1(u) = \#_1(v) \}`,
    workedExample: {
      input: String.raw`A = \{ 00, 010, 111 \},\; B = \{ 1, 0010, 101 \}`,
      output: String.raw`\text{MatchOnes}(A, B) = \{ 010 \}`,
      explanation: String.raw`$010 \in A$ has one $1$, matching $1, 0010 \in B$; $00$ (zero $1$'s) and $111$ (three $1$'s) have no match in $B$.`,
    },
    hint: String.raw`In Sipser's construction, $D_1$ advances on $0$, both $D_1, D_2$ advance on $1$, and $D_2$ silently advances on $0$ via $\varepsilon$-transitions. For an even cleaner proof without interleaving $\varepsilon$-steps, let $D_2$ take **large steps** $0^k$ at the start and $10^k$ whenever $D_1$ reads a $1$!`,
    intuition: String.raw`Using Rick Erkens's **large-step NFA** (from Bundle Selected Solutions 1 pp. 8–9), we avoid arbitrary interleaving of $\varepsilon$-steps in $D_2$:
- From a fresh start state $pq$, an $\varepsilon$-transition advances $D_2$ through $0^k$ ($k \geqslant 0$) into $\langle q_0, p \rangle$.
- On input $0$, only $D_1$ moves ($\langle \delta_1(q, 0), p \rangle$).
- On input $1$, $D_1$ reads $1$ while $D_2$ jumps over $10^k$ for any $k \geqslant 0$!
Now $N$ has zero $\varepsilon$-transitions inside $Q \times P$, making induction on $\#_1(w)$ super clean.`,
    construction: {
      label: 'Construction 1: Large-Step Product NFA (Official 2026 — Proof-Friendly)',
      model: 'NFA',
      assumptions: String.raw`Let $\Sigma = \{0, 1\}$. Suppose $A, B \subseteq \Sigma^*$ are regular and pick DFAs $D_1 = (Q, \Sigma, \delta_1, q_0, F_1)$ and $D_2 = (P, \Sigma, \delta_2, p_0, F_2)$ accepting $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`N = (\{pq\} \cup (Q \times P),\; \Sigma,\; \delta,\; pq,\; F_1 \times F_2) \quad \text{where } pq \notin Q \times P \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta(pq, \varepsilon)`, rhs: String.raw`\{ \langle q_0, p \rangle \mid \exists k \geqslant 0 : (p_0, 0^k) \vdash_{D_2}^* (p, \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta(pq, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta(\langle q, p \rangle, 0)`, rhs: String.raw`\{ \langle \delta_1(q, 0), p \rangle \}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
        { lhs: String.raw`\delta(\langle q, p \rangle, 1)`, rhs: String.raw`\{ \langle \delta_1(q, 1), p' \rangle \mid \exists k \geqslant 0 : (p, 10^k) \vdash_{D_2}^* (p', \varepsilon) \}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
        { lhs: String.raw`\delta(\langle q, p \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
      ],
      notes: String.raw`Fixes two typos in bundleselectedsolutions1.pdf pp. 8–9 (which printed $\vdash_{D_1}^*$ instead of $\vdash_{D_2}^*$ in $\delta(pq, \varepsilon)$ and $\delta(\langle q, p \rangle, 1)$, and left the $\Leftarrow$ direction of the induction step and $\supseteq$ proof as TODO).`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $n \geqslant 0$, all $w \in \{0, 1\}^*$ with $\#_1(w) = n$, and all $q \in Q, p \in P$: $(pq, w) \vdash_N^* (\langle q, p \rangle, \varepsilon)$ if, and only if, $(q_0, w) \vdash_{D_1}^* (q, \varepsilon)$ and there exists $u \in \{0, 1\}^*$ with $\#_1(u) = n$ and $(p_0, u) \vdash_{D_2}^* (p, \varepsilon)$.`,
        proof: String.raw`We prove this by induction on $n = \#_1(w)$.

**Base case** ($n = 0$): Let $w \in \{0, 1\}^*$ with $\#_1(w) = 0$, so $w \in \{0\}^*$.
- $\Rightarrow$: Suppose $(pq, w) \vdash_N^* (\langle q, p \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta$ (since $pq \notin Q \times P$ has only $\varepsilon$-transitions, and $0$-transitions inside $Q \times P$ leave the second coordinate unchanged), the computation consists of an initial $\varepsilon$-step into $\langle q_0, p \rangle$ followed by $0$-steps: $(pq, w) \vdash_N (\langle q_0, p \rangle, w) \vdash_N^* (\langle q, p \rangle, \varepsilon)$. By definition of $\delta(pq, \varepsilon)$, there exists $k \geqslant 0$ with $(p_0, 0^k) \vdash_{D_2}^* (p, \varepsilon)$ (and $\#_1(0^k) = 0$). Since $N$ inherits $D_1$'s $0$-transitions in the first coordinate, $(q_0, w) \vdash_{D_1}^* (q, \varepsilon)$.
- $\Leftarrow$: Suppose $(q_0, w) \vdash_{D_1}^* (q, \varepsilon)$ and there exists $u$ with $\#_1(u) = 0$ and $(p_0, u) \vdash_{D_2}^* (p, \varepsilon)$. Then $u = 0^k$ for some $k \geqslant 0$, so $\langle q_0, p \rangle \in \delta(pq, \varepsilon)$ by definition of $\delta$, giving $(pq, w) \vdash_N (\langle q_0, p \rangle, w)$. Since $w \in \{0\}^*$ and $N$ inherits $D_1$'s $0$-transitions while keeping $p$ fixed, $(\langle q_0, p \rangle, w) \vdash_N^* (\langle q, p \rangle, \varepsilon)$, so by transitivity of $\vdash_N^*$, $(pq, w) \vdash_N (\langle q_0, p \rangle, w) \vdash_N^* (\langle q, p \rangle, \varepsilon)$.

**Induction step**: Let $n \geqslant 0$ and assume the claim holds for all words with $n$ ones (IH). Let $w \in \{0, 1\}^*$ with $\#_1(w) = n + 1$. Then $w$ decomposes uniquely around its last $1$ as $w = w' 1 0^k$ with $k \geqslant 0$ and $\#_1(w') = n$.
- $\Rightarrow$: Suppose $(pq, w' 1 0^k) \vdash_N^* (\langle q, p \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta$ (since $0$-transitions do not change the second coordinate and there are no $\varepsilon$-transitions inside $Q \times P$), splitting at the last $1$-step yields $q', q'' \in Q$ and $p' \in P$ such that
  $$(pq, w' 1 0^k) \vdash_N^* (\langle q', p' \rangle, 10^k) \vdash_N (\langle q'', p \rangle, 0^k) \vdash_N^* (\langle q, p \rangle, \varepsilon).$$
  By properties of $\vdash_N^*$ (independence of future input), $(pq, w') \vdash_N^* (\langle q', p' \rangle, \varepsilon)$. By IH (since $\#_1(w') = n$), $(q_0, w') \vdash_{D_1}^* (q', \varepsilon)$ and there exists $u' \in \{0, 1\}^*$ with $\#_1(u') = n$ and $(p_0, u') \vdash_{D_2}^* (p', \varepsilon)$. From the $1$-step, by definition of $\delta$ we have $q'' = \delta_1(q', 1)$ and some $\ell \geqslant 0$ with $(p', 10^\ell) \vdash_{D_2}^* (p, \varepsilon)$; from the trailing $0^k$-steps, since $N$ inherits $D_1$'s $0$-transitions, $(q'', 0^k) \vdash_{D_1}^* (q, \varepsilon)$. Putting these together by definition of $\vdash_{D_1}$ and properties of $\vdash_{D_1}^*$ and $\vdash_{D_2}^*$ (independence of future input and transitivity) yields $(q_0, w' 1 0^k) \vdash_{D_1}^* (q', 10^k) \vdash_{D_1} (q'', 0^k) \vdash_{D_1}^* (q, \varepsilon)$ and $(p_0, u' 1 0^\ell) \vdash_{D_2}^* (p', 10^\ell) \vdash_{D_2}^* (p, \varepsilon)$ with $\#_1(u' 1 0^\ell) = n + 1$.
- $\Leftarrow$: Suppose $(q_0, w' 1 0^k) \vdash_{D_1}^* (q, \varepsilon)$ and there exists $u \in \{0, 1\}^*$ with $\#_1(u) = n + 1$ and $(p_0, u) \vdash_{D_2}^* (p, \varepsilon)$. Decompose $u = u' 1 0^\ell$ with $\ell \geqslant 0$ and $\#_1(u') = n$. Expanding both DFA runs around their last $1$ (and applying independence of future input and definition of $\vdash_{D_1}$) yields $q', q'' \in Q$ and $p' \in P$ such that $(q_0, w') \vdash_{D_1}^* (q', \varepsilon)$, $\delta_1(q', 1) = q''$, $(q'', 0^k) \vdash_{D_1}^* (q, \varepsilon)$, $(p_0, u') \vdash_{D_2}^* (p', \varepsilon)$, and $(p', 10^\ell) \vdash_{D_2}^* (p, \varepsilon)$. By IH, $(pq, w') \vdash_N^* (\langle q', p' \rangle, \varepsilon)$. By definition of $\delta$, $\langle q'', p \rangle \in \delta(\langle q', p' \rangle, 1)$, giving $(\langle q', p' \rangle, 1) \vdash_N (\langle q'', p \rangle, \varepsilon)$; and since $N$ inherits $D_1$'s $0$-transitions, $(\langle q'', p \rangle, 0^k) \vdash_N^* (\langle q, p \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields $(pq, w' 1 0^k) \vdash_N^* (\langle q', p' \rangle, 10^k) \vdash_N (\langle q'', p \rangle, 0^k) \vdash_N^* (\langle q, p \rangle, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_f \in F_1$ and $p_f \in F_2$ such that $(pq, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$. By the auxiliary lemma (with $n = \#_1(w)$), it follows that $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_1) = A$; and there exists $u \in \{0, 1\}^*$ with $\#_1(u) = \#_1(w)$ and $(p_0, u) \vdash_{D_2}^* (p_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $u \in \mathcal{L}(D_2) = B$. Therefore, by definition of $\text{MatchOnes}$, $w \in \text{MatchOnes}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{MatchOnes}(A, B)$. By definition of $\text{MatchOnes}$, $w \in A$ and there exists $u \in B$ such that $\#_1(w) = \#_1(u)$. Since $A = \mathcal{L}(D_1)$ and $B = \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ there exist $q_f \in F_1$ and $p_f \in F_2$ with $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$ and $(p_0, u) \vdash_{D_2}^* (p_f, \varepsilon)$. By the auxiliary lemma (with $n = \#_1(w)$), it follows that $(pq, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$. Since $\langle q_f, p_f \rangle \in F_1 \times F_2$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`There is an NFA that accepts $\text{MatchOnes}(A, B)$, so $\text{MatchOnes}(A, B)$ is regular.`,
    },
    alternativeSolutions: [
      {
        title: 'Construction 2: Sipser\'s Compact NFA (with ε-steps for 0 in D₂)',
        intuition: String.raw`Simpler to write down, though trickier to prove directly due to interleaved $\varepsilon$-steps: $D_1$ moves on $0$, both $D_1$ and $D_2$ move on $1$, and $D_2$ silently reads $0$'s via $\varepsilon$-transitions.`,
        construction: {
          label: 'Sipser\'s Product NFA',
          model: 'NFA',
          assumptions: String.raw`Suppose DFAs $D_1 = (Q, \Sigma, \delta_1, q_0, F_1)$ and $D_2 = (P, \Sigma, \delta_2, p_0, F_2)$ accept $A$ and $B$, respectively.`,
          tupleDefinition: String.raw`N = (Q \times P,\; \{0, 1\},\; \delta,\; \langle q_0, p_0 \rangle,\; F_1 \times F_2)`,
          transitions: [
            { lhs: String.raw`\delta(\langle q, p \rangle, 0)`, rhs: String.raw`\{\langle \delta_1(q, 0), p \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
            { lhs: String.raw`\delta(\langle q, p \rangle, 1)`, rhs: String.raw`\{\langle \delta_1(q, 1), \delta_2(p, 1) \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
            { lhs: String.raw`\delta(\langle q, p \rangle, \varepsilon)`, rhs: String.raw`\{\langle q, \delta_2(p, 0) \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
          ],
        },
        proof: {
          kind: 'equivalence',
          subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_f \in F_1$ and $p_f \in F_2$ such that $(\langle q_0, p_0 \rangle, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$. By definition of $\delta$, every $0$-step and $1$-step advances the first coordinate according to $\delta_1$ while $\varepsilon$-steps leave it unchanged, so projecting the first coordinate yields $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$; since $q_f \in F_1$, by definition of $\mathcal{L}$ we have $w \in \mathcal{L}(D_1) = A$. Likewise, by definition of $\delta$, the second coordinate advances according to $\delta_2$ on $0$ during each $\varepsilon$-step and on $1$ during each $1$-step of $w$ (while $0$-steps of $w$ leave it unchanged); collecting those symbols yields a word $u \in \{0, 1\}^*$ with $\#_1(u) = \#_1(w)$ and $(p_0, u) \vdash_{D_2}^* (p_f, \varepsilon)$. Since $p_f \in F_2$, by definition of $\mathcal{L}$ we obtain $u \in \mathcal{L}(D_2) = B$, and therefore by definition of $\text{MatchOnes}$, $w \in \text{MatchOnes}(A, B)$ as required.`,
          supersetProof: String.raw`Let $w \in \text{MatchOnes}(A, B)$. By definition of $\text{MatchOnes}$, $w \in A$ and there exists $u \in B$ with $\#_1(w) = \#_1(u) = n$ for some $n \geqslant 0$. Write $w = 0^{a_0} 1 0^{a_1} \cdots 1 0^{a_n}$ and $u = 0^{b_0} 1 0^{b_1} \cdots 1 0^{b_n}$. Since $A = \mathcal{L}(D_1)$ and $B = \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ there exist $q_f \in F_1$ and $p_f \in F_2$ with $(q_0, w) \vdash_{D_1}^* (q_f, \varepsilon)$ and $(p_0, u) \vdash_{D_2}^* (p_f, \varepsilon)$. Expanding both computations around the $n$ occurrences of $1$ and applying the definition of $\delta$ on each block, $N$ reads each $0^{a_i}$ (advancing $D_1$ alone), takes $b_i$ $\varepsilon$-steps (advancing $D_2$ along $0^{b_i}$ alone), and synchronizes both coordinates on each $1$. Chaining these blocks by properties of $\vdash_N^*$ (independence of future input and transitivity) yields $(\langle q_0, p_0 \rangle, w) \vdash_N^* (\langle q_f, p_f \rangle, \varepsilon)$ with $\langle q_f, p_f \rangle \in F_1 \times F_2$. Hence, by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
          conclusion: String.raw`Thus $\mathcal{L}(N) = \text{MatchOnes}(A, B)$, showing $\text{MatchOnes}(A, B)$ is regular.`,
        },
      },
    ],
  },
  {
    id: 'overlap',
    title: 'Overlap',
    aliases: ['\\text{Overlap}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 5 / Exercise Sheet 2 Ex. 11', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for languages $A, B \subseteq \Sigma^*$ the language $\text{Overlap}(A, B)$ consisting of words $uv$ where there is a single shared symbol $x \in \Sigma$ such that $ux \in A$ and $xv \in B$ (the overlapping symbol $x$ is omitted from the output). Prove that the class of regular languages is closed under $\text{Overlap}$.`,
    formalDefinition: String.raw`\text{Overlap}(A, B) = \{ uv \mid u, v \in \Sigma^* \land \exists x \in \Sigma : ux \in A \land xv \in B \}`,
    workedExample: {
      input: String.raw`A = \{ ab, ba \},\; B = \{ bc, aa \}`,
      output: String.raw`\text{Overlap}(A, B) = \{ ac, ba \}`,
      explanation: String.raw`$ab \in A, bc \in B$ overlap on $b$ giving $ac$; $ba \in A, aa \in B$ overlap on $a$ giving $ba$.`,
    },
    hint: String.raw`Take the disjoint union $Q_A \cup Q_B$ (like concatenation!), start at $q_A$, accept in $F_B$, and add an $\varepsilon$-transition from $p \in Q_A$ to $q \in Q_B$ whenever there exists a single symbol $x \in \Sigma$ with $\delta_A(p, x) \in F_A$ and $\delta_B(q_B, x) = q$!`,
    intuition: String.raw`Read $u$ inside $D_A$ until reaching a state $p \in Q_A$. If some single symbol $x \in \Sigma$ would both finish $ux$ in $F_A$ (i.e., $\delta_A(p, x) \in F_A$) and start $xv$ in $D_B$ at state $q = \delta_B(q_B, x)$, allow an $\varepsilon$-jump directly from $p$ to $q$. From $q$, read $v$ in $D_B$ and accept in $F_B$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular. Pick DFAs $D_A = (Q_A, \Sigma, \delta_A, q_A, F_A)$ and $D_B = (Q_B, \Sigma, \delta_B, q_B, F_B)$ recognizing $A$ and $B$, respectively. Without loss of generality, assume $Q_A \cap Q_B = \emptyset$.`,
      tupleDefinition: String.raw`N = (Q_A \cup Q_B,\; \Sigma,\; \delta,\; q_A,\; F_B)`,
      transitions: [
        { lhs: String.raw`\delta(p, a)`, rhs: String.raw`\{\delta_A(p, a)\}`, condition: String.raw`\text{for all } p \in Q_A,\; a \in \Sigma` },
        { lhs: String.raw`\delta(p, \varepsilon)`, rhs: String.raw`\{ \delta_B(q_B, x) \mid x \in \Sigma \land \delta_A(p, x) \in F_A \}`, condition: String.raw`\text{for all } p \in Q_A` },
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_B(q, a)\}`, condition: String.raw`\text{for all } q \in Q_B,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q_B` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F_B$ such that $(q_A, w) \vdash_N^* (q_f, \varepsilon)$. By the structure of $N$ (since $q_A \in Q_A$, $q_f \in Q_B$, $Q_A \cap Q_B = \emptyset$, and by definition of $\delta$ the automaton can only move from $Q_A$ to $Q_B$ via a single $\varepsilon$-transition), there exist $u, v \in \Sigma^*$ with $w = uv$, $p \in Q_A$, and $q \in Q_B$ such that
$$(q_A, uv) \vdash_N^* (p, v) \vdash_N (q, v) \vdash_N^* (q_f, \varepsilon).$$
Since $N$ inherits the transitions of $D_A$ on $Q_A$ and $D_B$ on $Q_B$, by properties of $\vdash^*$ (independence of future input) we have $(q_A, u) \vdash_{D_A}^* (p, \varepsilon)$ and $(q, v) \vdash_{D_B}^* (q_f, \varepsilon)$. From $(p, v) \vdash_N (q, v)$, by definition of $\delta(p, \varepsilon)$ there exists $x \in \Sigma$ such that $p_f = \delta_A(p, x) \in F_A$ and $q = \delta_B(q_B, x)$. By definition of $\vdash_{D_A}$ and $\vdash_{D_B}$, we have $(p, x) \vdash_{D_A} (p_f, \varepsilon)$ and $(q_B, x) \vdash_{D_B} (q, \varepsilon)$. Combining these by properties of $\vdash_{D_A}^*$ and $\vdash_{D_B}^*$ (independence of future input and transitivity) yields $(q_A, ux) \vdash_{D_A}^* (p, x) \vdash_{D_A} (p_f, \varepsilon)$ and $(q_B, xv) \vdash_{D_B} (q, v) \vdash_{D_B}^* (q_f, \varepsilon)$. Since $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we obtain $ux \in \mathcal{L}(D_A) = A$ and $xv \in \mathcal{L}(D_B) = B$. Hence, by definition of $\text{Overlap}$, $w = uv \in \text{Overlap}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Overlap}(A, B)$. By definition of $\text{Overlap}$, there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uv$, $ux \in A$, and $xv \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ with $(q_A, ux) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_B, xv) \vdash_{D_B}^* (q_f, \varepsilon)$. Expanding the last step of the first run and the first step of the second run yields $p \in Q_A$ and $q \in Q_B$ such that
$$(q_A, ux) \vdash_{D_A}^* (p, x) \vdash_{D_A} (p_f, \varepsilon) \quad \text{and} \quad (q_B, xv) \vdash_{D_B} (q, v) \vdash_{D_B}^* (q_f, \varepsilon).$$
By definition of $\vdash_{D_A}$ and $\vdash_{D_B}$, we have $\delta_A(p, x) = p_f \in F_A$ and $q = \delta_B(q_B, x)$, so $q \in \delta(p, \varepsilon)$ by definition of $\delta$, and hence $(p, \varepsilon) \vdash_N (q, \varepsilon)$ by definition of $\vdash_N$. Moreover, by properties of $\vdash_{D_A}^*$ (independence of future input) we have $(q_A, u) \vdash_{D_A}^* (p, \varepsilon)$, and since $N$ inherits $D_A$'s transitions on $Q_A$ and $D_B$'s transitions on $Q_B$, we have $(q_A, u) \vdash_N^* (p, \varepsilon)$ and $(q, v) \vdash_N^* (q_f, \varepsilon)$. By properties of $\vdash_N^*$ (independence of future input and transitivity), we obtain
$$(q_A, uv) \vdash_N^* (p, v) \vdash_N (q, v) \vdash_N^* (q_f, \varepsilon).$$
Since $q_f \in F_B$, by definition of $\mathcal{L}$ we conclude that $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Overlap}(A, B)$, it follows that $\text{Overlap}(A, B)$ is regular.`,
    },
  },
  {
    id: 'perfect-shuffle',
    title: 'PerfectShuffle (A ∥ B)',
    aliases: ['\\text{PerfectShuffle}(A, B)', '\\mathit{SHUFFLE}(A, B)', 'A \\parallel B'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['product', 'multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 14 / Exercise Sheet 2 Ex. 9 (Sipser 1.31)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Final Exam 2020 (Oct 28, 2020) Q1 / Collected Q3', file: 'automatay2/exams/exam-2020-final.pdf', year: '2020', isExam: true },
    ],
    statementProse: String.raw`For languages $A, B \subseteq \Sigma^*$, the perfect shuffle $\text{PerfectShuffle}(A, B)$ (denoted $A \parallel B$ or $\mathit{SHUFFLE}(A, B)$ in the 2020 Final Exam) interleaves words of equal length from $A$ and $B$ strictly one symbol at a time. Prove that $A \parallel B$ is regular whenever $A$ and $B$ are regular by constructing a DFA.`,
    formalDefinition: String.raw`\text{PerfectShuffle}(A, B) = \{ x_1 y_1 x_2 y_2 \cdots x_k y_k \mid k \geqslant 0 \land \forall i : x_i, y_i \in \Sigma \land x_1 \cdots x_k \in A \land y_1 \cdots y_k \in B \}`,
    workedExample: {
      input: String.raw`A = \{ ab \},\; B = \{ 01, 1 \}`,
      output: String.raw`\text{PerfectShuffle}(A, B) = \{ a0b1 \}`,
      explanation: String.raw`Only equal-length pairs interleave: $ab$ and $01$ yield $a0b1$; $1$ has length 1 so it has no match in $A$.`,
    },
    hint: String.raw`Use a 2-copy product **DFA** $P \times Q \times \{1, 2\}$ where the turn bit toggles $1 \leftrightarrow 2$ on every symbol: turn 1 advances $D_A$, turn 2 advances $D_B$, and we accept in $F_A \times F_B \times \{1\}$!`,
    intuition: String.raw`Because the input strictly alternates between a symbol of $A$ (odd positions) and a symbol of $B$ (even positions), no nondeterminism is needed! A product DFA with a 1-bit turn flag $\{1, 2\}$ advances $D_A$ on turn 1 (flipping to 2) and advances $D_B$ on turn 2 (flipping back to 1). Accepting on turn 1 guarantees even length and equal symbol counts.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular. Pick DFAs $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ accepting $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`D = (P \times Q \times \{1, 2\},\; \Sigma,\; \delta,\; \langle p_0, q_0, 1 \rangle,\; F_A \times F_B \times \{1\})`,
      transitions: [
        { lhs: String.raw`\delta(\langle p, q, 1 \rangle, a)`, rhs: String.raw`\langle \delta_A(p, a), q, 2 \rangle`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle p, q, 2 \rangle, a)`, rhs: String.raw`\langle p, \delta_B(q, a), 1 \rangle`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $p, p' \in P,\; q, q' \in Q$: $(\langle p, q, 1 \rangle, w) \vdash_D^* (\langle p', q', 1 \rangle, \varepsilon)$ if, and only if, there exist $k \geqslant 0$ and $x_1, \dots, x_k, y_1, \dots, y_k \in \Sigma$ such that $w = x_1 y_1 \cdots x_k y_k$, $(p, x_1 \cdots x_k) \vdash_{D_A}^* (p', \varepsilon)$, and $(q, y_1 \cdots y_k) \vdash_{D_B}^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by induction on $|w|$. Since every step flips the turn bit between $1$ and $2$, starting and ending at bit $1$ requires $|w|$ to be even ($|w| = 2k$).

**Base case** ($|w| = 0$, $w = \varepsilon$): $(\langle p, q, 1 \rangle, \varepsilon) \vdash_D^* (\langle p', q', 1 \rangle, \varepsilon) \iff (p = p' \land q = q')$, matching $k = 0$ with $(p, \varepsilon) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, \varepsilon) \vdash_{D_B}^* (q', \varepsilon)$.

**Odd length**: If $|w|$ is odd, after $|w|$ steps $D$ ends in turn bit $2 \neq 1$, so neither side can hold.

**Induction step** ($|w| = 2(k + 1)$): Write $w = x_1 y_1 w'$ with $x_1, y_1 \in \Sigma$ and $|w'| = 2k$, and assume the claim holds for $w'$ (IH). By definition of $\delta$, the first two deterministic steps are
$$(\langle p, q, 1 \rangle, x_1 y_1 w') \vdash_D (\langle \delta_A(p, x_1), q, 2 \rangle, y_1 w') \vdash_D (\langle \delta_A(p, x_1), \delta_B(q, y_1), 1 \rangle, w').$$
Thus $(\langle p, q, 1 \rangle, w) \vdash_D^* (\langle p', q', 1 \rangle, \varepsilon)$ holds iff $(\langle \delta_A(p, x_1), \delta_B(q, y_1), 1 \rangle, w') \vdash_D^* (\langle p', q', 1 \rangle, \varepsilon)$, which by IH holds iff $w' = x_2 y_2 \cdots x_{k+1} y_{k+1}$ with $(\delta_A(p, x_1), x_2 \cdots x_{k+1}) \vdash_{D_A}^* (p', \varepsilon)$ and $(\delta_B(q, y_1), y_2 \cdots y_{k+1}) \vdash_{D_B}^* (q', \varepsilon)$, which by determinism of $D_A, D_B$ holds iff $(p, x_1 \cdots x_{k+1}) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, y_1 \cdots y_{k+1}) \vdash_{D_B}^* (q', \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(\langle p_0, q_0, 1 \rangle, w) \vdash_D^* (\langle p_f, q_f, 1 \rangle, \varepsilon)$. By the auxiliary lemma, there exist $k \geqslant 0$ and symbols $x_1, \dots, x_k, y_1, \dots, y_k \in \Sigma$ such that $w = x_1 y_1 \cdots x_k y_k$, $(p_0, x_1 \cdots x_k) \vdash_{D_A}^* (p_f, \varepsilon)$, and $(q_0, y_1 \cdots y_k) \vdash_{D_B}^* (q_f, \varepsilon)$. Since $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we have $x_1 \cdots x_k \in \mathcal{L}(D_A) = A$ and $y_1 \cdots y_k \in \mathcal{L}(D_B) = B$. Hence, by definition of $\text{PerfectShuffle}$, $w \in \text{PerfectShuffle}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{PerfectShuffle}(A, B)$. By definition of $\text{PerfectShuffle}$, there exist $k \geqslant 0$ and $x_1, \dots, x_k, y_1, \dots, y_k \in \Sigma$ such that $w = x_1 y_1 \cdots x_k y_k$, $x_1 \cdots x_k \in A$, and $y_1 \cdots y_k \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ with $(p_0, x_1 \cdots x_k) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, y_1 \cdots y_k) \vdash_{D_B}^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle p_0, q_0, 1 \rangle, w) \vdash_D^* (\langle p_f, q_f, 1 \rangle, \varepsilon)$. Since $\langle p_f, q_f, 1 \rangle \in F_A \times F_B \times \{1\}$, by definition of $\mathcal{L}$ we have $w \in \mathcal{L}(D)$ as needed.`,
      conclusion: String.raw`Since DFA $D$ recognizes $\text{PerfectShuffle}(A, B)$, it follows that $\text{PerfectShuffle}(A, B)$ is regular.`,
    },
    oldComparison: {
      sourceLabel: 'Collected Exam-Level Questions Q3 (p. 4) / Final Exam 2020 Q1',
      oldConstructionSummary: String.raw`Identical 2-copy product DFA $\tilde{D} = (Q \times Q' \times \{1, 2\}, \Sigma, \tilde{\delta}, (q_0, q_0', 1), F \times F' \times \{1\})$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(\tilde{D})` },
        { formula: String.raw`\iff \exists q \in F \exists q' \in F' : ((q_0, q_0', 1), w) \vdash_{\tilde{D}}^* ((q, q', 1), \varepsilon)`, justification: 'definition L(D̃)' },
        { formula: String.raw`\iff \exists n \geqslant 0 \exists a_1, \dots, a_n, b_1, \dots, b_n \in \Sigma \exists q_1, \dots, q_n \in Q \exists q_1', \dots, q_n' \in Q' : w = a_1 b_1 \cdots a_n b_n \land ((q_0, q_0', 1), a_1 b_1 \cdots a_n b_n) \vdash_{\tilde{D}} ((q_1, q_0', 2), b_1 \cdots a_n b_n) \vdash_{\tilde{D}} \cdots \vdash_{\tilde{D}} ((q_n, q_n', 1), \varepsilon) \land q_n \in F \land q_n' \in F'`, justification: 'definition D̃' },
        { formula: String.raw`\iff \exists n \geqslant 0 \exists a_1, \dots, a_n, b_1, \dots, b_n \in \Sigma \exists q_n \in F \exists q_n' \in F' : w = a_1 b_1 \cdots a_n b_n \land (q_0, a_1 \cdots a_n) \vdash_D^* (q_n, \varepsilon) \land (q_0', b_1 \cdots b_n) \vdash_{D'}^* (q_n', \varepsilon)`, justification: 'definition D̃' },
        { formula: String.raw`\iff \exists n \geqslant 0 \exists a_1, \dots, a_n, b_1, \dots, b_n \in \Sigma : w = a_1 b_1 \cdots a_n b_n \land a_1 \cdots a_n \in A \land b_1 \cdots b_n \in B`, justification: 'D accepts A, D\' accepts B' },
        { formula: String.raw`\iff w \in A \parallel B`, justification: 'definition A ∥ B' },
      ],
      styleShiftNotes: [
        'Uses 2026 angle-bracket state notation ⟨p, q, 1⟩ (instead of round parentheses (q, q\', 1), which 2026 reserves strictly for configurations).',
        'Replaces the informal ellipsis expansion with a formal induction lemma on |w| and clean ⊆ / ⊇ natural-language inclusions.',
      ],
    },
  },
  {
    id: 'shuffle',
    title: 'Shuffle',
    aliases: ['\\text{Shuffle}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['product'],
    sources: [
      { label: 'Bundle 1 Ex. 15 / Exercise Sheet 2 Ex. 10 (Sipser)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`For languages $A, B \subseteq \Sigma^*$, the (arbitrary) shuffle $\text{Shuffle}(A, B)$ interleaves any word from $A$ and any word from $B$ in arbitrary chunks (like shuffling two decks of cards). Prove that the class of regular languages is closed under $\text{Shuffle}$.`,
    formalDefinition: String.raw`\text{Shuffle}(A, B) = \{ u_1 t_1 u_2 t_2 \cdots u_k t_k \mid k \geqslant 0 \land \forall i : u_i, t_i \in \Sigma^* \land u_1 \cdots u_k \in A \land t_1 \cdots t_k \in B \}`,
    workedExample: {
      input: String.raw`A = \{ ab \},\; B = \{ 0 \}`,
      output: String.raw`\text{Shuffle}(A, B) = \{ 0ab, a0b, ab0 \}`,
      explanation: String.raw`The single symbol $0$ can be interleaved before $a$, between $a$ and $b$, or after $b$.`,
    },
    hint: String.raw`Use a product **NFA** $P \times Q$ with NO $\varepsilon$-transitions: on reading any symbol $a \in \Sigma$, nondeterministically advance *either* $D_A$ or $D_B$ (leaving the other component unchanged)!`,
    intuition: String.raw`Each symbol of an interleaved word belongs either to the word from $A$ or to the word from $B$. From state $\langle p, q \rangle$, on reading $a$, the NFA guesses whether $a$ came from $A$ (moving to $\langle \delta_A(p, a), q \rangle$) or from $B$ (moving to $\langle p, \delta_B(q, a) \rangle$). Accept when both DFAs reach accepting states.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular and pick DFAs $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognizing $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`N = (P \times Q,\; \Sigma,\; \delta,\; \langle p_0, q_0 \rangle,\; F_A \times F_B)`,
      transitions: [
        { lhs: String.raw`\delta(\langle p, q \rangle, a)`, rhs: String.raw`\{ \langle \delta_A(p, a), q \rangle,\; \langle p, \delta_B(q, a) \rangle \}`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle p, q \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P,\; q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $p, p' \in P,\; q, q' \in Q$: $(\langle p, q \rangle, w) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$ if, and only if, there exist $k \geqslant 0$ and $u_1, \dots, u_k, t_1, \dots, t_k \in \Sigma^*$ such that $w = u_1 t_1 \cdots u_k t_k$, $(p, u_1 \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$, and $(q, t_1 \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$.

**Base case** ($w = \varepsilon$): By definition of $\delta$, $N$ has no $\varepsilon$-transitions, so by definition of $\vdash_N^*$, $(\langle p, q \rangle, \varepsilon) \vdash_N^* (\langle p', q' \rangle, \varepsilon) \iff (p = p' \land q = q')$, which matches $k = 0$ (all empty chunks) by definition of $\vdash_{D_A}^*$ and $\vdash_{D_B}^*$.

**Induction step**: Let $w = av$ with $a \in \Sigma$ and $v \in \Sigma^*$, and assume the claim holds for $v$ (IH).
- $\Rightarrow$: Suppose $(\langle p, q \rangle, av) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$. By definition of $\delta$, the first step either moves to $\langle \delta_A(p, a), q \rangle$ or to $\langle p, \delta_B(q, a) \rangle$.
  - Case 1: $(\langle \delta_A(p, a), q \rangle, v) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$. By IH, $v = u_1 t_1 \cdots u_k t_k$ with $(\delta_A(p, a), u_1 \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, t_1 \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$. Prepending $a$ to $u_1$ (or adding chunk $u_0 = a, t_0 = \varepsilon$) gives $w = (au_1)t_1 \cdots u_k t_k$, and by definition of $\vdash_{D_A}$ and transitivity we have $(p, au_1 \cdots u_k) \vdash_{D_A} (\delta_A(p, a), u_1 \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$ alongside $(q, t_1 \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$.
  - Case 2: $(\langle p, \delta_B(q, a) \rangle, v) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$. Symmetrically, adding leading chunk $u_0 = \varepsilon, t_0 = a$ gives $w = \varepsilon \cdot a \cdot u_1 t_1 \cdots u_k t_k$ with $(p, u_1 \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, a t_1 \cdots t_k) \vdash_{D_B} (\delta_B(q, a), t_1 \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$.
- $\Leftarrow$: Suppose $w = av = u_1 t_1 \cdots u_k t_k$ with $(p, u_1 \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, t_1 \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$. Look at the first non-empty chunk in $u_1 t_1 \cdots u_k t_k$: it must begin with $a$.
  - If it is some $u_i = a u_i'$ (so all earlier $u_j, t_j$ are $\varepsilon$), then $v = u_i' t_i \cdots u_k t_k$, and expanding the first step of $D_A$'s run gives $(\delta_A(p, a), u_i' \cdots u_k) \vdash_{D_A}^* (p', \varepsilon)$ alongside $(q, t_i \cdots t_k) \vdash_{D_B}^* (q', \varepsilon)$. By IH, $(\langle \delta_A(p, a), q \rangle, v) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$, so by definition of $\delta$ and transitivity of $\vdash_N^*$, $(\langle p, q \rangle, av) \vdash_N (\langle \delta_A(p, a), q \rangle, v) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$.
  - If it is some $t_i = a t_i'$, symmetrically by IH, definition of $\delta$, and transitivity of $\vdash_N^*$, $(\langle p, q \rangle, av) \vdash_N (\langle p, \delta_B(q, a) \rangle, v) \vdash_N^* (\langle p', q' \rangle, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(\langle p_0, q_0 \rangle, w) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon)$. By the auxiliary lemma, there exist $k \geqslant 0$ and $u_1, \dots, u_k, t_1, \dots, t_k \in \Sigma^*$ such that $w = u_1 t_1 \cdots u_k t_k$, $(p_0, u_1 \cdots u_k) \vdash_{D_A}^* (p_f, \varepsilon)$, and $(q_0, t_1 \cdots t_k) \vdash_{D_B}^* (q_f, \varepsilon)$. Since $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we have $u_1 \cdots u_k \in \mathcal{L}(D_A) = A$ and $t_1 \cdots t_k \in \mathcal{L}(D_B) = B$, so by definition of $\text{Shuffle}$, $w \in \text{Shuffle}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Shuffle}(A, B)$. By definition of $\text{Shuffle}$, $w = u_1 t_1 \cdots u_k t_k$ for some $k \geqslant 0$ and $u_1, \dots, u_k, t_1, \dots, t_k \in \Sigma^*$ with $u_1 \cdots u_k \in A$ and $t_1 \cdots t_k \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ with $(p_0, u_1 \cdots u_k) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, t_1 \cdots t_k) \vdash_{D_B}^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle p_0, q_0 \rangle, w) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon)$. Since $\langle p_f, q_f \rangle \in F_A \times F_B$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{Shuffle}(A, B)$, it follows that $\text{Shuffle}(A, B)$ is regular.`,
    },
  },
  {
    id: 'skew',
    title: 'Skew',
    aliases: ['\\text{Skew}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['product', 'quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 16 / Exercise Sheet 2 Ex. 7 (Official 2026)', file: 'exercises/Exercises/selectedsolutions2.pdf', year: '2026' },
      { label: 'Bundle Selected Solutions 1 Ex. 16', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma = \{0, 1\}$ and define for languages $A, B \subseteq \Sigma^*$ the language $\text{Skew}(A, B)$ of all words $w$ such that $000w11 \in A$ and $00w111 \in B$. Prove that the class of regular languages is closed under $\text{Skew}$.`,
    formalDefinition: String.raw`\text{Skew}(A, B) = \{ w \in \{0, 1\}^* \mid 000w11 \in A \land 00w111 \in B \}`,
    workedExample: {
      input: String.raw`A = \{ 00011, 0001011 \},\; B = \{ 00111, 0010111, 000111 \}`,
      output: String.raw`\text{Skew}(A, B) = \{ \varepsilon, 10 \}`,
      explanation: String.raw`For $w = \varepsilon$: $00011 \in A$ and $00111 \in B$; for $w = 10$: $0001011 \in A$ and $0010111 \in B$.`,
    },
    hint: String.raw`Use a product **DFA** $P \times Q$: shift the initial state forward to $\langle p_A', q_B' \rangle$ after reading $000$ in $D_A$ and $00$ in $D_B$, and shift the final set backward by $11$ in $D_A$ and $111$ in $D_B$!`,
    intuition: String.raw`Because the prefixes ($000$ and $00$) and suffixes ($11$ and $111$) are fixed, a single deterministic product automaton suffices! Pre-consume $000$ in $D_A$ and $00$ in $D_B$ to determine the unique starting pair $\langle p_A', q_B' \rangle$, run $D_A$ and $D_B$ in parallel on $w$, and accept at $\langle p, q \rangle$ iff $11$ takes $p$ into $F_A$ and $111$ takes $q$ into $F_B$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Let $A, B \subseteq \{0, 1\}^*$ be regular languages. Pick DFAs $D_A = (P, \Sigma, \delta_A, p_A, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_B, F_B)$ such that $\mathcal{L}(D_A) = A$ and $\mathcal{L}(D_B) = B$.`,
      tupleDefinition: String.raw`D = (P \times Q,\; \Sigma,\; \delta,\; \langle p_A', q_B' \rangle,\; F) \quad \text{where } (p_A, 000) \vdash_{D_A}^* (p_A', \varepsilon),\; (q_B, 00) \vdash_{D_B}^* (q_B', \varepsilon),\; \text{and } F = \{ \langle p, q \rangle \in P \times Q \mid \exists p_f \in F_A\; \exists q_f \in F_B : (p, 11) \vdash_{D_A}^* (p_f, \varepsilon) \land (q, 111) \vdash_{D_B}^* (q_f, \varepsilon) \}`,
      transitions: [
        { lhs: String.raw`\delta(\langle p, q \rangle, a)`, rhs: String.raw`\langle \delta_A(p, a), \delta_B(q, a) \rangle`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
      ],
      notes: String.raw`Fixes minor typo in bundleselectedsolutions1.pdf p. 17 ($q_A, q_A' \to q_B, q_B'$ in the $\supseteq$ proof; the updated course export PDF already corrected $\mathcal{L}(N)$/NFA to $\mathcal{L}(D)$/DFA).`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $\langle p, q \rangle \in F$ such that $(\langle p_A', q_B' \rangle, w) \vdash_D^* (\langle p, q \rangle, \varepsilon)$. By definition of $\delta$, it follows that $(p_A', w) \vdash_{D_A}^* (p, \varepsilon)$ and $(q_B', w) \vdash_{D_B}^* (q, \varepsilon)$. By choice of $p_A'$ we know $(p_A, 000) \vdash_{D_A}^* (p_A', \varepsilon)$, and by definition of $F$ there exists $p_f \in F_A$ such that $(p, 11) \vdash_{D_A}^* (p_f, \varepsilon)$. Putting these together by properties of $\vdash_{D_A}^*$ (independence of future input and transitivity) yields $(p_A, 000w11) \vdash_{D_A}^* (p_A', w11) \vdash_{D_A}^* (p, 11) \vdash_{D_A}^* (p_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $000w11 \in \mathcal{L}(D_A) = A$. In a completely symmetric fashion, combining $(q_B, 00) \vdash_{D_B}^* (q_B', \varepsilon)$, $(q_B', w) \vdash_{D_B}^* (q, \varepsilon)$, and $(q, 111) \vdash_{D_B}^* (q_f, \varepsilon)$ (for some $q_f \in F_B$, by definition of $F$) by properties of $\vdash_{D_B}^*$ (independence of future input and transitivity) yields $00w111 \in \mathcal{L}(D_B) = B$ by definition of $\mathcal{L}$. Hence, by definition of $\text{Skew}$, $w \in \text{Skew}(A, B)$ as needed.`,
      supersetProof: String.raw`Let $w \in \text{Skew}(A, B)$. By definition of $\text{Skew}$, it follows that $000w11 \in A$ and $00w111 \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(p_A, 000w11) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_B, 00w111) \vdash_{D_B}^* (q_f, \varepsilon)$. Expanding these two computations (and using determinism of $D_A, D_B$ for the unique states $p_A', q_B'$) yields $p \in P$ and $q \in Q$ such that
$$(p_A, 000w11) \vdash_{D_A}^* (p_A', w11) \vdash_{D_A}^* (p, 11) \vdash_{D_A}^* (p_f, \varepsilon)$$
and
$$(q_B, 00w111) \vdash_{D_B}^* (q_B', w111) \vdash_{D_B}^* (q, 111) \vdash_{D_B}^* (q_f, \varepsilon).$$
- We know $\langle p_A', q_B' \rangle$ is the initial state of $D$.
- By properties of $\vdash_{D_A}^*$ and $\vdash_{D_B}^*$ (independence of future input), $(p_A', w) \vdash_{D_A}^* (p, \varepsilon)$ and $(q_B', w) \vdash_{D_B}^* (q, \varepsilon)$, so by definition of $\delta$ it follows that $(\langle p_A', q_B' \rangle, w) \vdash_D^* (\langle p, q \rangle, \varepsilon)$.
- From $(p, 11) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q, 111) \vdash_{D_B}^* (q_f, \varepsilon)$, by definition of $F$ we have $\langle p, q \rangle \in F$.

Hence, by definition of $\mathcal{L}$, $w \in \mathcal{L}(D)$ as needed.`,
      conclusion: String.raw`Since there exists a DFA that accepts $\text{Skew}(A, B)$, we have shown that $\text{Skew}(A, B)$ is regular.`,
    },
  },
  {
    id: 'common-prefix-2026',
    title: 'CommonPrefix (2026) / HasPrefix (2025 Resit)',
    aliases: ['\\text{CommonPrefix}(A, B)', '\\mathit{HasPrefix}(B, A)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['product', 'multi-copy'],
    sources: [
      { label: 'Lecture 4 Handout (Slides 16–19 — Official 2026)', file: 'handout4.pdf', year: '2026' },
      { label: 'Bundle 1 Ex. 17', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Resit Exam 2025 Q1 (as HasPrefix(A, B) with swapped args)', file: 'automatay3/failed_exams/Screenshot 2025-06-14 111241.png', year: '2025', isExam: true },
    ],
    disambiguationNote: String.raw`**Name Collision Alert:** The 2026 Handout 4 / Bundle 1 defines $\text{CommonPrefix}(A, B) = \{ uv \mid uv \in A \land u \in B \}$ (*words in $A$ having a prefix in $B$*, identical to 2025 Resit $\mathit{HasPrefix}(B, A)$). In contrast, the **2023 Final Exam** defined $\mathit{CommonPrefix}(A, B) = \{ w \mid \exists x, y : wx \in A \land wy \in B \}$ (see the separate exercise *CommonPrefix (2023 Final)*).`,
    statementProse: String.raw`Prove that the class of regular languages is closed under $\text{CommonPrefix}$ (2026 definition: every word in $A$ that has a prefix in $B$; equivalent to $\mathit{HasPrefix}(B, A)$ from the 2025 Resit Exam).`,
    formalDefinition: String.raw`\text{CommonPrefix}(A, B) = \{ uv \mid u, v \in \Sigma^* \land uv \in A \land u \in B \}`,
    workedExample: {
      input: String.raw`A = \{ ab, bcd, cdd \},\; B = \{ a, ab, c \}`,
      output: String.raw`\text{CommonPrefix}(A, B) = \{ ab, cdd \}`,
      explanation: String.raw`$ab \in A$ has prefix $a \in B$ (and $ab \in B$); $cdd \in A$ has prefix $c \in B$; $bcd \in A$ has no prefix in $B$.`,
    },
    hint: String.raw`Do NOT run $D_A$ and $D_B$ sequentially (that gives $A \circ B$!). Run them **in parallel** in stage 1 on $u$, then $\varepsilon$-jump to stage 2 where only $D_A$ continues reading $v$ while $D_B$'s state is frozen (or dropped once in $F_B$)!`,
    intuition: String.raw`Use a 2-stage product NFA $P \times Q \times \{1, 2\}$ (Handout 4):
- **Stage 1**: reads $u$ in $D_A$ and $D_B$ in parallel, then nondeterministically $\varepsilon$-jumps to stage 2.
- **Stage 2**: reads $v$ only in $D_A$, keeping $D_B$'s state frozen. Accept in $F_A \times F_B \times \{2\}$.
*(Alternative from 2025 Resit: $(P \times Q) \cup P$ drops $Q$ completely when $\varepsilon$-jumping from $q \in F_B$!)*`,
    construction: {
      label: 'Construction 1: 2-Stage Product NFA (Handout 4 — Official 2026)',
      model: 'NFA',
      assumptions: String.raw`Suppose DFA $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ recognizes $A$ and DFA $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognizes $B$.`,
      tupleDefinition: String.raw`N = (P \times Q \times \{1, 2\},\; \Sigma,\; \delta,\; \langle p_0, q_0, 1 \rangle,\; F_A \times F_B \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta(\langle p, q, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta_A(p, a), \delta_B(q, a), 1 \rangle\}`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle p, q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{\langle p, q, 2 \rangle\}`, condition: String.raw`\text{for all } p \in P,\; q \in Q` },
        { lhs: String.raw`\delta(\langle p, q, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta_A(p, a), q, 2 \rangle\}`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle p, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P,\; q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(\langle p_0, q_0, 1 \rangle, w) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$. By the structure of $N$, this computation happens in two stages separated by a single $\varepsilon$-transition. Formally, there exist $u, v \in \Sigma^*$ with $w = uv$ and states $p \in P$, $q \in Q$ such that
$$(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q, 1 \rangle, v) \vdash_N (\langle p, q, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon).$$
Since $N$ inherits the transitions from $D_A$ and $D_B$ in stage 1, and inherits only the transitions from $D_A$ in stage 2 (while keeping the $D_B$ component unchanged, by definition of $\delta$), we have $q = q_f$ as well as, by properties of $\vdash^*$ (independence of future input):
- $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, and
- $(q_0, u) \vdash_{D_B}^* (q, \varepsilon) = (q_f, \varepsilon)$.

By transitivity of $\vdash_{D_A}^*$, $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ is an accepting computation in $D_A$, and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$ is an accepting computation in $D_B$. By definition of $\mathcal{L}$, we have $uv \in \mathcal{L}(D_A) = A$ and $u \in \mathcal{L}(D_B) = B$, and therefore by definition of $\text{CommonPrefix}$, $w = uv \in \text{CommonPrefix}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{CommonPrefix}(A, B)$. By definition of $\text{CommonPrefix}$, there exist $u, v \in \Sigma^*$ such that $w = uv$, $uv \in A$, and $u \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$. Expanding the computation in $D_A$ yields some $p \in P$ such that $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, and by properties of $\vdash_{D_A}^*$ (independence of future input) we have $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$. Since $N$ inherits transitions from $D_A$ and $D_B$ in stage 1 and from $D_A$ in stage 2, we have $(\langle p_0, q_0, 1 \rangle, u) \vdash_N^* (\langle p, q_f, 1 \rangle, \varepsilon)$ and $(\langle p, q_f, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$; moreover, by definition of $\delta$, $\langle p, q_f, 2 \rangle \in \delta(\langle p, q_f, 1 \rangle, \varepsilon)$, giving $(\langle p, q_f, 1 \rangle, \varepsilon) \vdash_N (\langle p, q_f, 2 \rangle, \varepsilon)$. By properties of $\vdash_N^*$ (independence of future input and transitivity), the following is an accepting computation of $uv$ in $N$:
$$(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q_f, 1 \rangle, v) \vdash_N (\langle p, q_f, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon).$$
Since $\langle p_f, q_f, 2 \rangle \in F_A \times F_B \times \{2\}$, by definition of $\mathcal{L}$ we have $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{CommonPrefix}(A, B)$, it follows that $\text{CommonPrefix}(A, B)$ is regular.`,
    },
    alternativeSolutions: [
      {
        title: 'Construction 2: Compact (P × Q) ∪ P NFA (2025 Resit Model Answer)',
        intuition: String.raw`Instead of carrying the frozen state $q \in F_B$ around in stage 2, simply $\varepsilon$-jump from $\langle p, q \rangle$ into $p \in P$ ONLY when $q \in F_B$! (Here written for $\text{CommonPrefix}(A, B)$; swap $A, B$ to get $\mathit{HasPrefix}(A, B)$.)`,
        construction: {
          label: '2025 Resit Compact NFA on (P × Q) ∪ P',
          model: 'NFA',
          assumptions: String.raw`Pick DFAs $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognizing $A$ and $B$ (with $P \cap (P \times Q) = \emptyset$).`,
          tupleDefinition: String.raw`N = ((P \times Q) \cup P,\; \Sigma,\; \delta,\; \langle p_0, q_0 \rangle,\; F_A)`,
          transitions: [
            { lhs: String.raw`\delta(\langle p, q \rangle, a)`, rhs: String.raw`\{\langle \delta_A(p, a), \delta_B(q, a) \rangle\}`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta(\langle p, q \rangle, \varepsilon)`, rhs: String.raw`\{ p \}`, condition: String.raw`\text{for all } p \in P,\; q \in F_B` },
            { lhs: String.raw`\delta(\langle p, q \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P,\; q \in Q \setminus F_B` },
            { lhs: String.raw`\delta(p, a)`, rhs: String.raw`\{\delta_A(p, a)\}`, condition: String.raw`\text{for all } p \in P,\; a \in \Sigma` },
            { lhs: String.raw`\delta(p, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P` },
          ],
        },
        proof: {
          kind: 'equivalence',
          subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $p_f \in F_A$ such that $(\langle p_0, q_0 \rangle, w) \vdash_N^* (p_f, \varepsilon)$. By the structure of $N$ (since $\langle p_0, q_0 \rangle \in P \times Q$, $p_f \in P$, and by definition of $\delta$ the only transitions from $P \times Q$ to $P$ are $\varepsilon$-transitions $\langle p, q_f \rangle \xrightarrow{\varepsilon} p$ with $q_f \in F_B$), there exist $u, v \in \Sigma^*$ with $w = uv$, $p \in P$, and $q_f \in F_B$ such that $(\langle p_0, q_0 \rangle, uv) \vdash_N^* (\langle p, q_f \rangle, v) \vdash_N (p, v) \vdash_N^* (p_f, \varepsilon)$. Since $N$ inherits the transitions of $D_A$ and $D_B$ on $P \times Q$ and those of $D_A$ on $P$, by properties of $\vdash^*$ (independence of future input) we obtain $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$, $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$, and $(p, v) \vdash_{D_A}^* (p_f, \varepsilon)$. By properties of $\vdash_{D_A}^*$ (independence of future input and transitivity), $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$. Since $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we have $uv \in \mathcal{L}(D_A) = A$ and $u \in \mathcal{L}(D_B) = B$, so by definition of $\text{CommonPrefix}$, $w = uv \in \text{CommonPrefix}(A, B)$ as required.`,
          supersetProof: String.raw`Let $w \in \text{CommonPrefix}(A, B)$. By definition of $\text{CommonPrefix}$, there exist $u, v \in \Sigma^*$ such that $w = uv$, $uv \in A$, and $u \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ with $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$. Expanding the computation in $D_A$ yields some $p \in P$ with $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, and by properties of $\vdash_{D_A}^*$ (independence of future input) we have $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$. Since $N$ inherits transitions from $D_A$ and $D_B$ on $P \times Q$ and from $D_A$ on $P$, we have $(\langle p_0, q_0 \rangle, u) \vdash_N^* (\langle p, q_f \rangle, \varepsilon)$ and $(p, v) \vdash_N^* (p_f, \varepsilon)$; moreover, since $q_f \in F_B$, by definition of $\delta$ we have $p \in \delta(\langle p, q_f \rangle, \varepsilon)$, giving $(\langle p, q_f \rangle, \varepsilon) \vdash_N (p, \varepsilon)$. By properties of $\vdash_N^*$ (independence of future input and transitivity), $(\langle p_0, q_0 \rangle, uv) \vdash_N^* (\langle p, q_f \rangle, v) \vdash_N (p, v) \vdash_N^* (p_f, \varepsilon)$. Since $p_f \in F_A$, by definition of $\mathcal{L}$ we conclude that $w = uv \in \mathcal{L}(N)$ as needed.`,
          conclusion: String.raw`Thus $\mathcal{L}(N) = \text{CommonPrefix}(A, B)$, so it is regular.`,
        },
      },
    ],
    oldComparison: {
      sourceLabel: 'Resit Exam 2025 Q1 — HasPrefix(A, B) = {uv | u ∈ A ∧ uv ∈ B} (Model Answer)',
      oldConstructionSummary: String.raw`NFA $N = ((Q \times P) \cup P, \Sigma, \delta, \langle q_0, p_0 \rangle, F_2)$ with $D_1$ for $A$ (prefix) and $D_2$ for $B$ (full word). (Official Ans note corrected a PDF typo $(Q \times P) \times P \to (Q \times P) \cup P$.)`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists p_f \in F_2 : (\langle q_0, p_0 \rangle, w) \vdash_N^* (p_f, \varepsilon)`, justification: 'definition of L(N)' },
        { formula: String.raw`\iff \exists p_f \in F_2 \exists q_f \in F_1 \exists p \in P \exists u, v \in \Sigma^* : w = uv \land (\langle q_0, p_0 \rangle, uv) \vdash_N^* (\langle q_f, p \rangle, v) \vdash_N (p, v) \vdash_N^* (p_f, \varepsilon)`, justification: 'definition of N' },
        { formula: String.raw`\iff \exists p_f \in F_2 \exists q_f \in F_1 \exists p \in P \exists u, v \in \Sigma^* : w = uv \land (q_0, uv) \vdash_{D_1}^* (q_f, v) \land (p_0, uv) \vdash_{D_2}^* (p, v) \land (p, v) \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'relation of δ and δ_1, δ_2' },
        { formula: String.raw`\iff \exists p_f \in F_2 \exists q_f \in F_1 \exists u, v \in \Sigma^* : w = uv \land (q_0, u) \vdash_{D_1}^* (q_f, \varepsilon) \land (p_0, uv) \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'properties of ⊢_{D_1} and ⊢_{D_2}' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = uv \land u \in \mathcal{L}(D_1) \land uv \in \mathcal{L}(D_2)`, justification: 'definition L(D_1) and L(D_2)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = uv \land u \in A \land uv \in B`, justification: 'choice of D_1 and D_2' },
        { formula: String.raw`\iff w \in \mathit{HasPrefix}(A, B)`, justification: 'definition HasPrefix(A, B)' },
      ],
      styleShiftNotes: [
        'Note the swapped parameter order: 2025 Resit HasPrefix(A, B) has u ∈ A ∧ uv ∈ B, whereas 2026 Handout 4 CommonPrefix(A, B) has uv ∈ A ∧ u ∈ B.',
        '2025 Resit used the compact state set (Q × P) ∪ P with a 7-step ⇔ chain; 2026 Handout 4 uses the uniform 2-stage state set P × Q × {1, 2} with natural-language ⊆ and ⊇ inclusions.',
      ],
    },
  },
  {
    id: 'common-prefix-2023',
    title: 'CommonPrefix (2023 Final)',
    aliases: ['\\mathit{CP}(A, B)', '\\text{Prefix}(A) \\cap \\text{Prefix}(B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['product', 'quotient-shift'],
    sources: [
      { label: 'Final Exam 2023, Q1', file: 'automatay2/exams/Automata 2023 Final Exam.pdf', year: '2023', isExam: true },
    ],
    disambiguationNote: String.raw`**Name Collision Alert:** This is the **2023 Final Exam** definition $\mathit{CommonPrefix}(A, B) = \{ w \mid \exists x, y : wx \in A \land wy \in B \}$ (*prefixes shared by some word in $A$ and some word in $B$*). Do not confuse it with the 2026 Handout 4 definition $\{uv \mid uv \in A \land u \in B\}$!`,
    statementProse: String.raw`For languages $A, B \subseteq \Sigma^*$, the 2023 Final Exam defined $\mathit{CommonPrefix}(A, B)$ as the set of words $w$ that are a prefix of some word in $A$ and also a prefix of some word in $B$. Construct a DFA (or NFA) from DFAs $D_A, D_B$ and verify that it accepts $\mathit{CommonPrefix}(A, B)$.`,
    formalDefinition: String.raw`\mathit{CommonPrefix}_{2023}(A, B) = \{ w \in \Sigma^* \mid \exists x, y \in \Sigma^* : wx \in A \land wy \in B \}`,
    workedExample: {
      input: String.raw`A = \{ abcd \},\; B = \{ abxy \}`,
      output: String.raw`\mathit{CommonPrefix}_{2023}(A, B) = \{ \varepsilon, a, ab \}`,
      explanation: String.raw`$\varepsilon$, $a$, and $ab$ can each be extended to $abcd \in A$ and to $abxy \in B$.`,
    },
    hint: String.raw`Combine the **Product DFA** ($Q_A \times Q_B$) with **Prefix** ($F_A' \times F_B'$, where $F_A'$ and $F_B'$ are the productive states of $D_A$ and $D_B$)!`,
    intuition: String.raw`Notice that $\mathit{CommonPrefix}_{2023}(A, B) = \text{Prefix}(A) \cap \text{Prefix}(B)$. So a single product **DFA** running $D_A$ and $D_B$ in parallel accepts $w$ iff it ends in a pair $\langle q, p \rangle$ where $q$ can still reach $F_A$ (by some $x$) and $p$ can still reach $F_B$ (by some $y$).`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular. Pick DFAs $D_A = (Q_A, \Sigma, \delta_A, q_0^A, F_A)$ and $D_B = (Q_B, \Sigma, \delta_B, q_0^B, F_B)$ accepting $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`D = (Q_A \times Q_B,\; \Sigma,\; \delta,\; \langle q_0^A, q_0^B \rangle,\; F_A' \times F_B') \quad \text{where } F_A' = \{ q \in Q_A \mid \exists x \in \Sigma^*\; \exists q_f \in F_A : (q, x) \vdash_{D_A}^* (q_f, \varepsilon) \},\; F_B' = \{ p \in Q_B \mid \exists y \in \Sigma^*\; \exists p_f \in F_B : (p, y) \vdash_{D_B}^* (p_f, \varepsilon) \}`,
      transitions: [
        { lhs: String.raw`\delta(\langle q, p \rangle, a)`, rhs: String.raw`\langle \delta_A(q, a), \delta_B(p, a) \rangle`, condition: String.raw`\text{for all } q \in Q_A,\; p \in Q_B,\; a \in \Sigma` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exist $q \in F_A'$ and $p \in F_B'$ such that $(\langle q_0^A, q_0^B \rangle, w) \vdash_D^* (\langle q, p \rangle, \varepsilon)$. By definition of $\delta$ (since $D$ runs $D_A$ and $D_B$ in parallel), we obtain $(q_0^A, w) \vdash_{D_A}^* (q, \varepsilon)$ and $(q_0^B, w) \vdash_{D_B}^* (p, \varepsilon)$. By definition of $F_A'$ and $F_B'$, there exist $x, y \in \Sigma^*$, $q_f \in F_A$, and $p_f \in F_B$ such that $(q, x) \vdash_{D_A}^* (q_f, \varepsilon)$ and $(p, y) \vdash_{D_B}^* (p_f, \varepsilon)$. Putting these together by properties of $\vdash_{D_A}^*$ and $\vdash_{D_B}^*$ (independence of future input and transitivity) gives $(q_0^A, wx) \vdash_{D_A}^* (q, x) \vdash_{D_A}^* (q_f, \varepsilon)$ and $(q_0^B, wy) \vdash_{D_B}^* (p, y) \vdash_{D_B}^* (p_f, \varepsilon)$. Since $q_f \in F_A$ and $p_f \in F_B$, by definition of $\mathcal{L}$ we obtain $wx \in \mathcal{L}(D_A) = A$ and $wy \in \mathcal{L}(D_B) = B$, so by definition of $\mathit{CommonPrefix}_{2023}$, $w \in \mathit{CommonPrefix}_{2023}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{CommonPrefix}_{2023}(A, B)$. By definition of $\mathit{CommonPrefix}_{2023}$, there exist $x, y \in \Sigma^*$ such that $wx \in A$ and $wy \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $q_f \in F_A$ and $p_f \in F_B$ with $(q_0^A, wx) \vdash_{D_A}^* (q_f, \varepsilon)$ and $(q_0^B, wy) \vdash_{D_B}^* (p_f, \varepsilon)$. Expanding both computations yields $q \in Q_A$ and $p \in Q_B$ such that
$$(q_0^A, wx) \vdash_{D_A}^* (q, x) \vdash_{D_A}^* (q_f, \varepsilon) \quad \text{and} \quad (q_0^B, wy) \vdash_{D_B}^* (p, y) \vdash_{D_B}^* (p_f, \varepsilon).$$
From $(q, x) \vdash_{D_A}^* (q_f, \varepsilon)$ with $q_f \in F_A$ and $(p, y) \vdash_{D_B}^* (p_f, \varepsilon)$ with $p_f \in F_B$, by definition of $F_A'$ and $F_B'$ we have $q \in F_A'$ and $p \in F_B'$. By properties of $\vdash_{D_A}^*$ and $\vdash_{D_B}^*$ (independence of future input), we have $(q_0^A, w) \vdash_{D_A}^* (q, \varepsilon)$ and $(q_0^B, w) \vdash_{D_B}^* (p, \varepsilon)$, so by definition of $\delta$ (running $D_A$ and $D_B$ in parallel in $D$) we obtain $(\langle q_0^A, q_0^B \rangle, w) \vdash_D^* (\langle q, p \rangle, \varepsilon)$ with $\langle q, p \rangle \in F_A' \times F_B'$. Thus, by definition of $\mathcal{L}$, $w \in \mathcal{L}(D)$ as needed.`,
      conclusion: String.raw`Since DFA $D$ recognizes $\mathit{CommonPrefix}_{2023}(A, B)$, it follows that $\mathit{CommonPrefix}_{2023}(A, B)$ is regular.`,
    },
    oldComparison: {
      sourceLabel: 'Automata 2023 Final Exam, Model Answer Q1 (p. 1)',
      oldConstructionSummary: String.raw`Identical product DFA $D = (Q_A \times Q_B, \Sigma, \delta, \langle q_0^A, q_0^B \rangle, F_A' \times F_B')$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(D)` },
        { formula: String.raw`\iff \exists \langle q, p \rangle \in F_A' \times F_B' : (\langle q_0^A, q_0^B \rangle, w) \vdash_D^* (\langle q, p \rangle, \varepsilon)`, justification: 'definition L(D) and D' },
        { formula: String.raw`\iff \exists q \in F_A' : (q_0^A, w) \vdash_{D_A}^* (q, \varepsilon) \land \exists p \in F_B' : (q_0^B, w) \vdash_{D_B}^* (p, \varepsilon)`, justification: 'definition δ' },
        { formula: String.raw`\iff \exists q \in F_A' \exists x \in \Sigma^* \exists q_f \in F_A : (q_0^A, w) \vdash_{D_A}^* (q, \varepsilon) \land (q, x) \vdash_{D_A}^* (q_f, \varepsilon) \land \exists p \in F_B' \exists y \in \Sigma^* \exists p_f \in F_B : (q_0^B, w) \vdash_{D_B}^* (p, \varepsilon) \land (p, y) \vdash_{D_B}^* (p_f, \varepsilon)`, justification: 'definition F_A\' and F_B\'' },
        { formula: String.raw`\iff \exists x \in \Sigma^* \exists q_f \in F_A : (q_0^A, wx) \vdash_{D_A}^* (q_f, \varepsilon) \land \exists y \in \Sigma^* \exists p_f \in F_B : (q_0^B, wy) \vdash_{D_B}^* (p_f, \varepsilon)`, justification: 'property D_A and D_B' },
        { formula: String.raw`\iff \exists x \in \Sigma^* : wx \in \mathcal{L}(D_A) \land \exists y \in \Sigma^* : wy \in \mathcal{L}(D_B)`, justification: 'definition L(D_A) and L(D_B)' },
        { formula: String.raw`\iff \exists x \in \Sigma^* : wx \in A \land \exists y \in \Sigma^* : wy \in B`, justification: 'choice of D_A and D_B' },
        { formula: String.raw`\iff w \in \mathit{CP}(A, B)`, justification: 'definition CP(A, B)' },
      ],
      styleShiftNotes: [
        'Fixes two minor typos in step 3 of the 2023 Model Answer PDF (missing * on ⊢_{D_B} and missing ∧ between (p, ε) and (p, y)).',
        'Rewrites the 7-step bi-implication chain into clear ⊆ and ⊇ prose in the 2026 style.',
      ],
    },
  },
  {
    id: 'common-suffix',
    title: 'CommonSuffix / Pre',
    aliases: ['\\text{CommonSuffix}(A, B)', '\\mathit{Pre}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['product', 'multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 18', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Exemplary Exam 2024 (Jan 22, 2025) Q1 (as Pre(A, B))', file: 'automatay2/exams/exam-2024-exemplary.pdf', year: '2025', isExam: true },
    ],
    statementProse: String.raw`Define for languages $A, B \subseteq \Sigma^*$ the language $\text{CommonSuffix}(A, B)$ (called $\mathit{Pre}(A, B)$ in the 2024 Exemplary Exam), consisting of all words in $A$ that have a suffix in $B$. Prove that the class of regular languages is closed under $\text{CommonSuffix}$.`,
    formalDefinition: String.raw`\text{CommonSuffix}(A, B) = \mathit{Pre}(A, B) = \{ uv \mid u, v \in \Sigma^* \land uv \in A \land v \in B \}`,
    workedExample: {
      input: String.raw`A = \{ ab, bcd, cdd \},\; B = \{ b, cd, d \}`,
      output: String.raw`\text{CommonSuffix}(A, B) = \{ ab, bcd, cdd \}`,
      explanation: String.raw`$ab$ ends in $b \in B$; $bcd$ ends in $cd, d \in B$; $cdd$ ends in $d \in B$.`,
    },
    hint: String.raw`Exact dual of 2026 $\text{CommonPrefix}(A, B)$: in stage 1 run ONLY $D_A$ on $u$, then $\varepsilon$-jump to stage 2 and run BOTH $D_A$ and $D_B$ in parallel on $v$!`,
    intuition: String.raw`Use a 2-stage NFA $P \cup (P \times Q)$ (or $P \times Q \times \{1, 2\}$):
- **Stage 1** ($p \in P$): reads $u$ in $D_A$ alone. Nondeterministically $\varepsilon$-jumps from $p$ to $\langle p, q_0 \rangle \in P \times Q$ when guessing that the suffix $v \in B$ begins.
- **Stage 2** ($\langle p, q \rangle \in P \times Q$): runs $D_A$ and $D_B$ in parallel on $v$, accepting in $F_A \times F_B$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular. Pick DFAs $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognizing $A$ and $B$, respectively (assuming $P \cap (P \times Q) = \emptyset$).`,
      tupleDefinition: String.raw`N = (P \cup (P \times Q),\; \Sigma,\; \delta,\; p_0,\; F_A \times F_B)`,
      transitions: [
        { lhs: String.raw`\delta(p, a)`, rhs: String.raw`\{\delta_A(p, a)\}`, condition: String.raw`\text{for all } p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(p, \varepsilon)`, rhs: String.raw`\{\langle p, q_0 \rangle\}`, condition: String.raw`\text{for all } p \in P` },
        { lhs: String.raw`\delta(\langle p, q \rangle, a)`, rhs: String.raw`\{\langle \delta_A(p, a), \delta_B(q, a) \rangle\}`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle p, q \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in P,\; q \in Q` },
      ],
      notes: String.raw`One may equivalently use $P \times Q \times \{1, 2\}$ (holding $q_0$ fixed in copy 1), matching the Handout 4 style for $\text{CommonPrefix}(A, B)$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(p_0, w) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon)$. By the structure of $N$ (since $p_0 \in P$, $\langle p_f, q_f \rangle \in P \times Q$, and by definition of $\delta$ the automaton only moves from $P$ to $P \times Q$ via an $\varepsilon$-transition of the form $p \xrightarrow{\varepsilon} \langle p, q_0 \rangle$), there exist $u, v \in \Sigma^*$ with $w = uv$ and $p \in P$ such that
$$(p_0, uv) \vdash_N^* (p, v) \vdash_N (\langle p, q_0 \rangle, v) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D_A$ in stage 1 ($P$) and both $D_A$ and $D_B$ in parallel in stage 2 ($P \times Q$), by properties of $\vdash^*$ (independence of future input) we obtain $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$, $(p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, and $(q_0, v) \vdash_{D_B}^* (q_f, \varepsilon)$. Combining the first two by properties of $\vdash_{D_A}^*$ (independence of future input and transitivity) gives $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$. Since $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we obtain $uv \in \mathcal{L}(D_A) = A$ and $v \in \mathcal{L}(D_B) = B$. Therefore, by definition of $\text{CommonSuffix}$, $w = uv \in \text{CommonSuffix}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{CommonSuffix}(A, B)$. By definition of $\text{CommonSuffix}$, there exist $u, v \in \Sigma^*$ such that $w = uv$, $uv \in A$, and $v \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $p_f \in F_A$ and $q_f \in F_B$ with $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, v) \vdash_{D_B}^* (q_f, \varepsilon)$. Expanding the run in $D_A$ yields some $p \in P$ such that $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, and by properties of $\vdash_{D_A}^*$ (independence of future input) we have $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$. Since $N$ inherits the transitions of $D_A$ in stage 1 and both $D_A$ and $D_B$ in stage 2, we have $(p_0, u) \vdash_N^* (p, \varepsilon)$ and $(\langle p, q_0 \rangle, v) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon)$; moreover, by definition of $\delta$, $\langle p, q_0 \rangle \in \delta(p, \varepsilon)$, giving $(p, \varepsilon) \vdash_N (\langle p, q_0 \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) produces the accepting computation
$$(p_0, uv) \vdash_N^* (p, v) \vdash_N (\langle p, q_0 \rangle, v) \vdash_N^* (\langle p_f, q_f \rangle, \varepsilon)$$
with $\langle p_f, q_f \rangle \in F_A \times F_B$. Thus, by definition of $\mathcal{L}$, $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{CommonSuffix}(A, B)$, it follows that $\text{CommonSuffix}(A, B)$ is regular.`,
    },
  },
  {
    id: 'cross-over',
    title: 'CROSS_OVER',
    aliases: ['\\mathit{CROSS\\_OVER}(A, B)'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['product', 'multi-copy'],
    sources: [
      { label: 'Final Exam 2025, Q1 (Ans Model Answer Screenshot)', file: 'automatay3/failed_exams/Screenshot 2025-04-01 180941.png', year: '2025', isExam: true },
    ],
    statementProse: String.raw`For languages $A, B \subseteq \Sigma^*$, the language $\mathit{CROSS\_OVER}(A, B)$ consists of all strings $xyz$ such that the prefix $xy$ belongs to $A$ and the overlapping suffix $yz$ belongs to $B$. Prove that $\mathit{CROSS\_OVER}(A, B)$ is regular if $A$ and $B$ are regular.`,
    formalDefinition: String.raw`\mathit{CROSS\_OVER}(A, B) = \{ w \in \Sigma^* \mid \exists x, y, z \in \Sigma^* : w = xyz \land xy \in A \land yz \in B \}`,
    workedExample: {
      input: String.raw`A = \{ abc \},\; B = \{ bcd \}`,
      output: String.raw`\mathit{CROSS\_OVER}(A, B) = \{ abcd,\; abcbcd \}`,
      explanation: String.raw`With $x = a, y = bc, z = d$ we get $abcd$; with $x = abc, y = \varepsilon, z = bcd$ (empty overlap!) we also get $abcbcd$.`,
    },
    hint: String.raw`Use a **3-stage** product NFA on $Q \times P \times \{1, 2, 3\}$: stage 1 advances only $D_1$ (on $x$), stage 2 advances both $D_1$ and $D_2$ in parallel (on $y$), and stage 3 advances only $D_2$ (on $z$)!`,
    intuition: String.raw`A word $w = xyz$ has three contiguous zones:
- **Stage 1** (reading $x$): only $D_1$ moves while $D_2$ waits at $p_0$. Nondeterministically $\varepsilon$-jump to stage 2 when $y$ starts.
- **Stage 2** (reading $y$): $D_1$ and $D_2$ move **in parallel** on the shared overlap $y$. Nondeterministically $\varepsilon$-jump to stage 3 when $y$ ends (recording $D_1$'s state—which must be in $F_1$!).
- **Stage 3** (reading $z$): only $D_2$ moves while $D_1$'s state remains frozen in $F_1$. Accept in $F_1 \times F_2 \times \{3\}$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $A, B \subseteq \Sigma^*$ are regular and let DFAs $D_1 = (Q, \Sigma, \delta_1, q_0, F_1)$ and $D_2 = (P, \Sigma, \delta_2, p_0, F_2)$ recognize $A$ and $B$, respectively.`,
      tupleDefinition: String.raw`N = (Q \times P \times \{1, 2, 3\},\; \Sigma,\; \delta,\; \langle q_0, p_0, 1 \rangle,\; F_1 \times F_2 \times \{3\})`,
      transitions: [
        { lhs: String.raw`\delta(\langle q, p, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta_1(q, a), p, 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle q, p, 1 \rangle, \varepsilon)`, rhs: String.raw`\{\langle q, p, 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
        { lhs: String.raw`\delta(\langle q, p, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta_1(q, a), \delta_2(p, a), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle q, p, 2 \rangle, \varepsilon)`, rhs: String.raw`\{\langle q, p, 3 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
        { lhs: String.raw`\delta(\langle q, p, 3 \rangle, a)`, rhs: String.raw`\{\langle q, \delta_2(p, a), 3 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; p \in P,\; a \in \Sigma` },
        { lhs: String.raw`\delta(\langle q, p, 3 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; p \in P` },
      ],
      notes: String.raw`Notice that in stage 1, $p$ never changes from $p_0$, and in stage 3, $q$ never changes from $q_f \in F_1$ (alternatively, one may restrict the stage $2 \to 3$ $\varepsilon$-jump to $q \in F_1$, which accepts the exact same language).`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_f \in F_1$ and $p_f \in F_2$ such that $(\langle q_0, p_0, 1 \rangle, w) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon)$. By the structure of $N$ (three strictly ordered stages $1 \to 2 \to 3$ separated by single $\varepsilon$-transitions) and by definition of $\delta$ (which keeps $p_0$ fixed in stage 1 and $q_f$ fixed in stage 3), there exist $x, y, z \in \Sigma^*$ with $w = xyz$ and states $q \in Q$, $p \in P$ such that
$$(\langle q_0, p_0, 1 \rangle, xyz) \vdash_N^* (\langle q, p_0, 1 \rangle, yz) \vdash_N (\langle q, p_0, 2 \rangle, yz) \vdash_N^* (\langle q_f, p, 2 \rangle, z) \vdash_N (\langle q_f, p, 3 \rangle, z) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D_1$ in stages 1–2 and $D_2$ in stages 2–3, by properties of $\vdash^*$ (independence of future input) tracking the $D_1$-component across stages 1 and 2 gives $(q_0, x) \vdash_{D_1}^* (q, \varepsilon)$ and $(q, y) \vdash_{D_1}^* (q_f, \varepsilon)$, which combine by properties of $\vdash_{D_1}^*$ (independence of future input and transitivity) to $(q_0, xy) \vdash_{D_1}^* (q_f, \varepsilon)$; since $q_f \in F_1$, by definition of $\mathcal{L}$ we have $xy \in \mathcal{L}(D_1) = A$. Likewise, tracking the $D_2$-component across stages 2 and 3 gives $(p_0, y) \vdash_{D_2}^* (p, \varepsilon)$ and $(p, z) \vdash_{D_2}^* (p_f, \varepsilon)$, which combine by properties of $\vdash_{D_2}^*$ (independence of future input and transitivity) to $(p_0, yz) \vdash_{D_2}^* (p_f, \varepsilon)$; since $p_f \in F_2$, by definition of $\mathcal{L}$ we have $yz \in \mathcal{L}(D_2) = B$. Hence, by definition of $\mathit{CROSS\_OVER}$, $w = xyz \in \mathit{CROSS\_OVER}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{CROSS\_OVER}(A, B)$. By definition of $\mathit{CROSS\_OVER}$, there exist $x, y, z \in \Sigma^*$ such that $w = xyz$, $xy \in A$, and $yz \in B$. Since $A = \mathcal{L}(D_1)$ and $B = \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ there exist $q_f \in F_1$ and $p_f \in F_2$ such that $(q_0, xy) \vdash_{D_1}^* (q_f, \varepsilon)$ and $(p_0, yz) \vdash_{D_2}^* (p_f, \varepsilon)$. Expanding both computations yields $q \in Q$ and $p \in P$ such that
$$(q_0, xy) \vdash_{D_1}^* (q, y) \vdash_{D_1}^* (q_f, \varepsilon) \quad \text{and} \quad (p_0, yz) \vdash_{D_2}^* (p, z) \vdash_{D_2}^* (p_f, \varepsilon).$$
By properties of $\vdash_{D_1}^*$ and $\vdash_{D_2}^*$ (independence of future input), we have $(q_0, x) \vdash_{D_1}^* (q, \varepsilon)$ and $(p_0, y) \vdash_{D_2}^* (p, \varepsilon)$. Since $N$ inherits the transitions of $D_1$ in stage 1, both $D_1$ and $D_2$ in stage 2, and $D_2$ in stage 3, we obtain $(\langle q_0, p_0, 1 \rangle, x) \vdash_N^* (\langle q, p_0, 1 \rangle, \varepsilon)$, $(\langle q, p_0, 2 \rangle, y) \vdash_N^* (\langle q_f, p, 2 \rangle, \varepsilon)$, and $(\langle q_f, p, 3 \rangle, z) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon)$. By definition of $\delta$, we also have $\langle q, p_0, 2 \rangle \in \delta(\langle q, p_0, 1 \rangle, \varepsilon)$ and $\langle q_f, p, 3 \rangle \in \delta(\langle q_f, p, 2 \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields the accepting computation
$$(\langle q_0, p_0, 1 \rangle, xyz) \vdash_N^* (\langle q, p_0, 1 \rangle, yz) \vdash_N (\langle q, p_0, 2 \rangle, yz) \vdash_N^* (\langle q_f, p, 2 \rangle, z) \vdash_N (\langle q_f, p, 3 \rangle, z) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon).$$
Since $\langle q_f, p_f, 3 \rangle \in F_1 \times F_2 \times \{3\}$, by definition of $\mathcal{L}$ we conclude that $w = xyz \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\mathit{CROSS\_OVER}(A, B)$, it follows that $\mathit{CROSS\_OVER}(A, B)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Final Exam 2025 Q1 (Ans Model Answer Screenshot)',
      oldConstructionSummary: String.raw`Identical 3-stage product NFA $N = (Q \times P \times \{1, 2, 3\}, \Sigma, \delta, \langle q_0, p_0, 1 \rangle, F_1 \times F_2 \times \{3\})$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 : (\langle q_0, p_0, 1 \rangle, w) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon)`, justification: 'definition L(N)' },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 \exists q \in Q \exists p \in P \exists x, y, z \in \Sigma^* : xyz = w \land (\langle q_0, p_0, 1 \rangle, xyz) \vdash_N^* (\langle q, p_0, 1 \rangle, yz) \land (\langle q, p_0, 1 \rangle, yz) \vdash_N (\langle q, p_0, 2 \rangle, yz) \land (\langle q, p_0, 2 \rangle, yz) \vdash_N^* (\langle q_f, p, 2 \rangle, z) \land (\langle q_f, p, 2 \rangle, z) \vdash_N (\langle q_f, p, 3 \rangle, z) \land (\langle q_f, p, 3 \rangle, z) \vdash_N^* (\langle q_f, p_f, 3 \rangle, \varepsilon)`, justification: 'structure of computation in N' },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 \exists q \in Q \exists p \in P \exists x, y, z \in \Sigma^* : xyz = w \land (q_0, xyz) \vdash_{D_1}^* (q, yz) \land (q, yz) \vdash_{D_1}^* (q_f, z) \land (p_0, yz) \vdash_{D_2}^* (p, z) \land (p, z) \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'relationship δ and δ_1, δ_2' },
        { formula: String.raw`\iff \exists q_f \in F_1 \exists p_f \in F_2 \exists x, y, z \in \Sigma^* : xyz = w \land (q_0, xy) \vdash_{D_1}^* (q_f, \varepsilon) \land (p_0, yz) \vdash_{D_2}^* (p_f, \varepsilon)`, justification: 'property of ⊢*_{D_1} and ⊢*_{D_2}' },
        { formula: String.raw`\iff \exists x, y, z \in \Sigma^* : xyz = w \land xy \in \mathcal{L}(D_1) \land yz \in \mathcal{L}(D_2)`, justification: 'definition of L(D_1) and L(D_2)' },
        { formula: String.raw`\iff \exists x, y, z \in \Sigma^* : xyz = w \land xy \in A \land yz \in B`, justification: 'choice of D_1 and D_2' },
        { formula: String.raw`\iff w \in \mathit{CROSS\_OVER}(A, B)`, justification: 'definition of CROSS_OVER(A, B)' },
      ],
      styleShiftNotes: [
        'Rewrites the 7-step bi-implication chain from the 2025 Final Exam into explicit ⊆ and ⊇ natural-language inclusions.',
        'Explicitly explains why p_0 stays fixed in stage 1 and q_f stays fixed in stage 3, matching the 2026 Handout 4 CommonPrefix proof style.',
      ],
    },
  },
  {
    id: 'right-quotient',
    title: 'RightQuotient(A, B)',
    aliases: ['\\text{RightQuotient}(A, B)', 'A / B'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 25 (Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for languages $A, B \subseteq \Sigma^*$ the right quotient $\text{RightQuotient}(A, B)$. Prove that if $A$ is regular and $B$ is **any** language (not necessarily regular, or even undecidable!), then $\text{RightQuotient}(A, B)$ is regular.`,
    formalDefinition: String.raw`\text{RightQuotient}(A, B) = \{ u \in \Sigma^* \mid \exists v \in B : uv \in A \}`,
    workedExample: {
      input: String.raw`A = \{ a^i b^j \mid i, j \geqslant 0 \},\; B = \{ a^n b^n \mid n \geqslant 1 \} \text{ (non-regular!)}`,
      output: String.raw`\text{RightQuotient}(A, B) = \{ a^k \mid k \geqslant 0 \} = L(a^*)`,
      explanation: String.raw`Only words of the form $a^k$ can be extended by some $a^n b^n \in B$ to stay in $a^* b^*$—and the result $a^*$ is regular even though $B$ is not!`,
    },
    hint: String.raw`You cannot assume a DFA for $B$! Instead, start only from a DFA $D$ for $A$ and change its accepting set $F'$ using an existential quantifier over $v \in B$.`,
    intuition: String.raw`Keep the DFA $D$ for $A$ completely unchanged except for $F'$: include a state $q \in Q$ in $F'$ iff *there exists* some word $v \in B$ taking $q$ to $F$ in $D$. Because $F'$ is a subset of the finite set $Q$, this defines a valid DFA proving *existence* of a DFA for $\text{RightQuotient}(A, B)$ (even if $F'$ cannot be computed algorithmically when $B$ is undecidable!).`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose that $A \subseteq \Sigma^*$ is regular and $B \subseteq \Sigma^*$ is an arbitrary language. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = A$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in Q \mid \exists v \in B\; \exists q_f \in F : (q, v) \vdash_D^* (q_f, \varepsilon) \}`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ (unchanged from } D\text{)}` },
      ],
      notes: String.raw`**Non-constructivity remark (Bundle 1 p. 26):** Even when $B$ is undecidable, the subset $F' \subseteq Q$ mathematically *exists* (there are only finitely many subsets of $Q$), so a DFA recognizing $\text{RightQuotient}(A, B)$ exists—we just may not be able to compute $F'$ algorithmically! Also fixes two minor typos in the PDF (duplicate $\subseteq$ label and writing $\text{RightQuotient}(L)$ at the end).`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$. By definition of $F'$, there exist $v \in B$ and $q_f \in F$ such that $(q, v) \vdash_D^* (q_f, \varepsilon)$. Since $D'$ has the same transitions as $D$, we have $(q_0, w) \vdash_D^* (q, \varepsilon)$, and by properties of $\vdash_D^*$ (independence of future input and transitivity) it follows that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we obtain $wv \in \mathcal{L}(D) = A$ with $v \in B$, and therefore by definition of $\text{RightQuotient}$, $w \in \text{RightQuotient}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{RightQuotient}(A, B)$. By definition of $\text{RightQuotient}$, there exists $v \in B$ such that $wv \in A$. Since $A = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ such that $(q_0, wv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ such that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$. Because $v \in B$ and $q_f \in F$, it follows by definition of $F'$ that $q \in F'$. By properties of $\vdash_D^*$ (independence of future input) we have $(q_0, w) \vdash_D^* (q, \varepsilon)$, and since $D'$ has the same transitions as $D$, we obtain $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$. Therefore, by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{RightQuotient}(A, B)$, it follows that $\text{RightQuotient}(A, B)$ is regular.`,
    },
  },
  {
    id: 'left-quotient',
    title: 'LeftQuotient(A, B)',
    aliases: ['\\text{LeftQuotient}(A, B)', 'B \\backslash A'],
    category: 'binary',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 26', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for languages $A, B \subseteq \Sigma^*$ the left quotient $\text{LeftQuotient}(A, B)$ of $A$ with respect to $B$. Prove that if $A$ is regular and $B$ is **any** language (not necessarily regular!), then $\text{LeftQuotient}(A, B)$ is regular.`,
    formalDefinition: String.raw`\text{LeftQuotient}(A, B) = \{ v \in \Sigma^* \mid \exists u \in B : uv \in A \}`,
    workedExample: {
      input: String.raw`A = \{ a^i b^j \mid i, j \geqslant 0 \},\; B = \{ a^n b^n \mid n \geqslant 1 \} \text{ (non-regular!)}`,
      output: String.raw`\text{LeftQuotient}(A, B) = \{ b^k \mid k \geqslant 0 \} = L(b^*)`,
      explanation: String.raw`Any suffix $b^k$ can be prefixed by $a^n b^n \in B$ to land in $a^* b^*$, yielding the regular language $b^*$.`,
    },
    hint: String.raw`Exact dual of $\text{RightQuotient}(A, B)$ and generalization of $\text{Suffix}(A)$: add a fresh initial state $q_0'$ with $\varepsilon$-transitions to all states $q \in Q$ reachable from $q_0$ by *some word $u \in B$*!`,
    intuition: String.raw`Start only from a DFA $D$ for $A$ (making no regularity assumption on $B$). Add a fresh initial state $q_0'$ whose $\varepsilon$-transitions jump directly to the finite set $\{ q \in Q \mid \exists u \in B : (q_0, u) \vdash_D^* (q, \varepsilon) \}$. Just as in $\text{RightQuotient}$, this subset of $Q$ exists regardless of how complex $B$ is.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $A \subseteq \Sigma^*$ is regular and $B \subseteq \Sigma^*$ is an arbitrary language. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = A$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\},\; \Sigma,\; \delta',\; q_0',\; F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ q \in Q \mid \exists u \in B : (q_0, u) \vdash_D^* (q, \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
      notes: String.raw`Note that $\text{Suffix}(A) = \text{LeftQuotient}(A, \Sigma^*)$ and $\text{Deriv}_a(A) = \text{LeftQuotient}(A, \{a\})$ are special cases! As with $\text{RightQuotient}(A, B)$, this proves *existence* of an NFA for $\text{LeftQuotient}(A, B)$ even when $B$ is non-regular or undecidable.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0', w) \vdash_N^* (q_f, \varepsilon)$. By the structure of $N$ (since $q_0' \notin F$ and by definition of $\delta'$ state $q_0'$ has no symbol transitions), the first step must be an $\varepsilon$-transition into some $q \in Q$, giving $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$. By definition of $\delta'(q_0', \varepsilon)$, there exists $u \in B$ such that $(q_0, u) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits the transitions of $D$ on $Q$, we also have $(q, w) \vdash_D^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. Because $q_f \in F$, by definition of $\mathcal{L}$ we obtain $uw \in \mathcal{L}(D) = A$ with $u \in B$, hence by definition of $\text{LeftQuotient}$, $w \in \text{LeftQuotient}(A, B)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{LeftQuotient}(A, B)$. By definition of $\text{LeftQuotient}$, there exists $u \in B$ such that $uw \in A$. Since $A = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ such that $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$, so since $u \in B$, by definition of $\delta'$ we have $q \in \delta'(q_0', \varepsilon)$, giving $(q_0', \varepsilon) \vdash_N (q, \varepsilon)$ by definition of $\vdash_N$. Moreover, since $N$ inherits the transitions of $D$ on $Q$, we have $(q, w) \vdash_N^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{LeftQuotient}(A, B)$, it follows that $\text{LeftQuotient}(A, B)$ is regular.`,
    },
  },
];
