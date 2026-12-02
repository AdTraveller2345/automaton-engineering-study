import { Exercise } from './types';

export const UNARY_BASIC_EXERCISES: Exercise[] = [
  {
    id: 'deriv-a',
    title: 'Deriv_a / Left Quotient a\\L',
    aliases: ['\\text{Deriv}_a(L)', 'a \\backslash L', '\\mathit{DERIV}_a(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 1 / Exercise Sheet 2 Ex. 3 (Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
      { label: 'Week 2 Solutions Ex. 1 (Q2.1)', file: 'automatay2/2IRR90_exercises_week2_solutions.pdf', year: '2024' },
      { label: 'Collected Exam-Level Questions Q7 (HMU 4.2.3)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`Let $a \in \Sigma$ and define for a language $L \subseteq \Sigma^*$ the Brzozowski derivative (or left quotient by $a$) $\text{Deriv}_a(L) \subseteq \Sigma^*$. Prove that the class of regular languages is closed under $\text{Deriv}_a$.`,
    formalDefinition: String.raw`\text{Deriv}_a(L) = a \backslash L = \{ w \in \Sigma^* \mid aw \in L \}`,
    workedExample: {
      input: String.raw`a = 0,\; L = \{ 0, 01, 011, 10, \varepsilon \}`,
      output: String.raw`\text{Deriv}_0(L) = \{ \varepsilon, 1, 11 \}`,
      explanation: String.raw`We keep every string $w$ such that prepending $0$ yields a string in $L$: $0\varepsilon = 0 \in L$, $01 \in L$, $011 \in L$, while $10$ and $\varepsilon$ do not start with $0$.`,
    },
    hint: String.raw`You do not even need an NFA! Just shift the initial state of $D$ one $a$-step forward.`,
    intuition: String.raw`Since we want $D'$ to accept $w$ precisely when $D$ accepts $aw$, we simply pre-consume the fixed symbol $a$ by setting the new initial state to $q_0' = \delta(q_0, a)$ and leaving everything else in $D$ untouched.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Let $L$ be a regular language. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0', F) \quad \text{where } q_0' = \delta(q_0, a)`,
      transitions: [
        { lhs: String.raw`\delta(q, b)`, rhs: String.raw`\delta(q, b)`, condition: String.raw`\text{for all } q \in Q,\; b \in \Sigma \text{ (identical to } D\text{)}` },
      ],
      notes: String.raw`One could alternatively build an NFA with a fresh initial state having an $\varepsilon$-transition to $\delta(q_0, a)$, but shifting the start state directly yields a simpler DFA.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there is $q_f \in F$ such that $(q_0', w) \vdash_{D'}^* (q_f, \varepsilon)$. Since $D'$ has the same transitions as $D$, it follows that $(q_0', w) \vdash_D^* (q_f, \varepsilon)$. Moreover, since $q_0' = \delta(q_0, a)$, by definition of $\vdash_D$ we have $(q_0, a) \vdash_D (q_0', \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), it follows that $(q_0, aw) \vdash_D (q_0', w) \vdash_D^* (q_f, \varepsilon)$, and therefore by definition of $\mathcal{L}$, $aw \in \mathcal{L}(D) = L$. By definition of $\text{Deriv}_a$, we obtain $w \in \text{Deriv}_a(L)$ as needed.`,
      supersetProof: String.raw`Let $w \in \text{Deriv}_a(L)$. By definition of $\text{Deriv}_a$, it follows that $aw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there is $q_f \in F$ such that $(q_0, aw) \vdash_D^* (q_f, \varepsilon)$. By computation expansion and definition of $\vdash_D$, since $q_0' = \delta(q_0, a)$, we obtain $(q_0, aw) \vdash_D (q_0', w) \vdash_D^* (q_f, \varepsilon)$. Since $D'$ has the same transition function as $D$, $q_0'$ is the initial state of $D'$, and $q_f \in F$ is also a final state of $D'$, we have $(q_0', w) \vdash_{D'}^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as required.`,
      conclusion: String.raw`Thus, there is a DFA that accepts $\text{Deriv}_a(L)$. Therefore $\text{Deriv}_a(L)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Week 2 Solutions Ex. 1 (2024 — Dijkstra Calculational Style)',
      oldConstructionSummary: String.raw`Identical DFA $D' = (Q, \Sigma, \delta, q_0', F)$ with $q_0' = \delta(q_0, a)$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(D')` },
        { formula: String.raw`\iff \exists q_f \in F : (q_0', w) \vdash_{D'}^* (q_f, \varepsilon)`, justification: 'Definition of L(D\')' },
        { formula: String.raw`\iff \exists q_f \in F : (q_0', w) \vdash_D^* (q_f, \varepsilon)`, justification: 'Transition function of D equals that of D\'' },
        { formula: String.raw`\iff \exists q_f \in F : (q_0, aw) \vdash_D (q_0', w) \vdash_D^* (q_f, \varepsilon)`, justification: 'q_0\' = δ(q_0, a) and determinism of D' },
        { formula: String.raw`\iff aw \in \mathcal{L}(D)`, justification: 'Definition of L(D)' },
        { formula: String.raw`\iff aw \in L`, justification: 'Assumption on D' },
        { formula: String.raw`\iff w \in \mathit{DERIV}_a(L)`, justification: 'Definition of DERIV_a(L)' },
      ],
      styleShiftNotes: [
        'In 2024, the proof was written as a single 6-step bi-implication (⇔) chain; in 2026, Rick Erkens splits it into explicit ⊆ and ⊇ natural-language inclusions.',
        'Also fixes a minor typo in bundleselectedsolutions1.pdf p. 1 that wrote q_0\' = δ(q, a) instead of δ(q_0, a).',
      ],
    },
  },
  {
    id: 'right-quotient-symbol',
    title: 'Right Quotient L/c',
    aliases: ['L/c'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Collected Exam-Level Questions Q2 (HMU 4.2.2)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$ and a fixed symbol $c \in \Sigma$, prove that the right quotient $L/c$ is a regular language whenever $L$ is regular.`,
    formalDefinition: String.raw`L/c = \{ w \in \Sigma^* \mid wc \in L \}`,
    workedExample: {
      input: String.raw`c = b,\; L = \{ ab, bb, a, bbb \}`,
      output: String.raw`L/b = \{ a, b, bb \}`,
      explanation: String.raw`Keep every word $w$ that lands in $L$ after appending one $b$ (so $a$ gives $ab \in L$, $b$ gives $bb \in L$, $bb$ gives $bbb \in L$).`,
    },
    hint: String.raw`This is the exact dual of $\text{Deriv}_a$: instead of shifting the initial state forward by one step, shift the accepting states backward by one $c$-step.`,
    intuition: String.raw`Keep the DFA $D$ intact except for its accepting set: mark a state $q$ as accepting in $D'$ precisely if reading one more symbol $c$ from $q$ leads to an accepting state of $D$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose that $L$ is regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in Q \mid \delta(q, c) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ (unchanged from } D\text{)}` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$. Since $D'$ has the same transitions as $D$, we also have $(q_0, w) \vdash_D^* (q, \varepsilon)$. By definition of $F'$, from $q \in F'$ it follows that $q_f = \delta(q, c) \in F$, hence by definition of $\vdash_D$, $(q, c) \vdash_D (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), we obtain $(q_0, wc) \vdash_D^* (q, c) \vdash_D (q_f, \varepsilon)$. Thus by definition of $\mathcal{L}$, $wc \in \mathcal{L}(D) = L$, so by definition of $L/c$, $w \in L/c$ as required.`,
      supersetProof: String.raw`Let $w \in L/c$. By definition of $L/c$, we have $wc \in L = \mathcal{L}(D)$, so by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, wc) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation right before the final symbol $c$ yields some $q \in Q$ such that $(q_0, wc) \vdash_D^* (q, c) \vdash_D (q_f, \varepsilon)$. From $(q, c) \vdash_D (q_f, \varepsilon)$, by definition of $\vdash_D$ we get $\delta(q, c) = q_f \in F$, so by definition of $F'$, $q \in F'$. From $(q_0, wc) \vdash_D^* (q, c)$, by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, w) \vdash_D^* (q, \varepsilon)$, and since $D'$ has the same transitions as $D$, we obtain $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$. Thus by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ accepts $L/c$, it follows that $L/c$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Collected Exam-Level Questions, Elaboration of Q2 (p. 3)',
      oldConstructionSummary: String.raw`Identical DFA $D' = (Q, \Sigma, \delta, q_0, F')$ with $F' = \{ q' \in Q \mid \delta(q', c) \in F \}$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(D')` },
        { formula: String.raw`\iff \exists q' \in F' : (q_0, w) \vdash_{D'}^* (q', \varepsilon)`, justification: 'definition L(D\')' },
        { formula: String.raw`\iff \exists q' \in Q \exists q \in F : (q_0, w) \vdash_D^* (q', \varepsilon) \land (q', c) \vdash_D (q, \varepsilon)`, justification: 'definition F\'' },
        { formula: String.raw`\iff \exists q' \in Q \exists q \in F : (q_0, wc) \vdash_D^* (q', c) \land (q', c) \vdash_D (q, \varepsilon)`, justification: 'property ⊢_D' },
        { formula: String.raw`\iff \exists q \in F : (q_0, wc) \vdash_D^* (q, \varepsilon)`, justification: 'property ⊢_D' },
        { formula: String.raw`\iff wc \in L`, justification: 'D accepts L' },
        { formula: String.raw`\iff w \in L/c`, justification: 'definition L/c' },
      ],
      styleShiftNotes: [
        'Rewritten from a 6-step bi-implication chain into two explicit inclusions (⊆ and ⊇) in natural language.',
        'Explicitly invokes computation expansion in the ⊇ direction and independence of future input in both directions, matching Handout 4 Slide 20.',
      ],
    },
  },
  {
    id: 'left-quotient-abba',
    title: 'Left Quotient {ab, ba}\\L',
    aliases: ['\\{ab, ba\\} \\backslash L'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['new-start-final', 'quotient-shift'],
    sources: [
      { label: 'Resit Exam 2020 (Jan 2021), Q1', file: 'automatay3/midterm1/exam-and-elab-2020-resit.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`Suppose the alphabet $\Sigma$ contains the symbols $a$ and $b$. For a language $L \subseteq \Sigma^*$, prove that the language $\{ab, ba\} \backslash L$ is regular whenever $L$ is regular.`,
    formalDefinition: String.raw`\{ab, ba\} \backslash L = \{ w \in \Sigma^* \mid abw \in L \lor baw \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ab, abaa, bac, aab \}`,
      output: String.raw`\{ab, ba\} \backslash L = \{ \varepsilon, aa, c \}`,
      explanation: String.raw`Prepending $ab$ to $\varepsilon$ and $aa$ lands in $L$; prepending $ba$ to $c$ lands in $L$.`,
    },
    hint: String.raw`Unlike $\text{Deriv}_a$, there are now two possible prefixes ($ab$ or $ba$) leading to potentially two different states in $D$. Use a fresh initial state with $\varepsilon$-transitions to both!`,
    intuition: String.raw`Add a fresh initial state $q_0'$ that nondeterministically $\varepsilon$-jumps to whichever state $D$ reaches after reading $ab$ or $ba$. From there, simulate $D$ normally on $w$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$. (Since $a, b$ are fixed symbols in $\Sigma$, we use $\alpha \in \Sigma$ as our dummy symbol variable.)`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ q \in Q \mid (q_0, ab) \vdash_D^* (q, \varepsilon) \lor (q_0, ba) \vdash_D^* (q, \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', \alpha)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(q, \alpha)`, rhs: String.raw`\{\delta(q, \alpha)\}`, condition: String.raw`\text{for all } q \in Q,\; \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0', w) \vdash_N^* (q_f, \varepsilon)$. Since $q_0' \notin F$ and by definition of $\delta'$, $\delta'(q_0', \alpha) = \emptyset$ for all $\alpha \in \Sigma$, by the structure of $N$ the first step of this computation must be an $\varepsilon$-transition to some $q \in Q$. More formally, $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$. By definition of $\delta'$, we have $(q_0, ab) \vdash_D^* (q, \varepsilon)$ or $(q_0, ba) \vdash_D^* (q, \varepsilon)$. Moreover, since $N$ inherits the transitions of $D$ on $Q$ (with no further $\varepsilon$-transitions), we have $(q, w) \vdash_D^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, abw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$ or $(q_0, baw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. Hence by definition of $\mathcal{L}$, $abw \in \mathcal{L}(D) = L$ or $baw \in \mathcal{L}(D) = L$, so by definition of $\{ab, ba\} \backslash L$, $w \in \{ab, ba\} \backslash L$ as required.`,
      supersetProof: String.raw`Let $w \in \{ab, ba\} \backslash L$. By definition of $\{ab, ba\} \backslash L$, we have $abw \in L$ or $baw \in L$. We distinguish two cases:
- If $abw \in L = \mathcal{L}(D)$, then by definition of $\mathcal{L}$ there exists $q_f \in F$ such that $(q_0, abw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ with $(q_0, abw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input), $(q_0, ab) \vdash_D^* (q, \varepsilon)$, so by definition of $\delta'$ we have $q \in \delta'(q_0', \varepsilon)$ and hence $(q_0', w) \vdash_N (q, w)$. Since $N$ inherits the transitions of $D$ on $Q$, we also have $(q, w) \vdash_N^* (q_f, \varepsilon)$. Putting these together by properties of $\vdash_N^*$ yields $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.
- If $baw \in L = \mathcal{L}(D)$, then by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, baw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ with $(q_0, baw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so by independence of future input $(q_0, ba) \vdash_D^* (q, \varepsilon)$. By definition of $\delta'$ and since $N$ inherits $D$'s transitions on $Q$, we obtain $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.

In both cases $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\{ab, ba\} \backslash L$, it follows that $\{ab, ba\} \backslash L$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Resit Exam 2020 (Jan 20, 2021), Elaboration of Q1 (p. 2)',
      oldConstructionSummary: String.raw`Fresh start state $q_0'$ with $\varepsilon$-jumps to states reached on $ab$ or $ba$. (Original PDF had two typos: wrote $Q' = Q \cup \{q_0\}$ instead of $Q \cup \{q_0'\}$, and omitted $q_0'$ from the tuple $N = (Q', \Sigma, \delta', F)$.)`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q \in F : (q_0', w) \vdash_N^* (q, \varepsilon)` },
        { formula: String.raw`\iff \exists q \in F \exists \bar{q} \in Q : ((q_0, ab) \vdash_D^* (\bar{q}, \varepsilon) \lor (q_0, ba) \vdash_D^* (\bar{q}, \varepsilon)) \land (\bar{q}, w) \vdash_D^* (q, \varepsilon)` },
        { formula: String.raw`\iff \exists q \in F : (q_0, abw) \vdash_D^* (q, \varepsilon) \lor (q_0, baw) \vdash_D^* (q, \varepsilon)` },
        { formula: String.raw`\iff abw \in \mathcal{L}(D) \lor baw \in \mathcal{L}(D)` },
        { formula: String.raw`\iff w \in \{ab, ba\} \backslash L` },
      ],
      styleShiftNotes: [
        'Fixes two construction typos in the 2021 elaboration PDF (missing q_0\' in the 5-tuple and writing Q ∪ {q_0} instead of Q ∪ {q_0\'}), and uses α ∈ Σ so a, b are not shadowed.',
        'Replaces the unannotated 5-step equivalence chain with explicit ⊆ and ⊇ inclusions and explicit case analysis on abw ∈ L vs. baw ∈ L.',
      ],
    },
  },
  {
    id: 'prefix',
    title: 'Prefix',
    aliases: ['\\text{Prefix}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 4 / Exercise Sheet 2 Ex. 6', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Prefix}(L)$ consisting of all prefixes of words in $L$. Prove that the class of regular languages is closed under $\text{Prefix}$.`,
    formalDefinition: String.raw`\text{Prefix}(L) = \{ u \in \Sigma^* \mid \exists v \in \Sigma^* : uv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc, de \}`,
      output: String.raw`\text{Prefix}(L) = \{ \varepsilon, a, ab, abc, d, de \}`,
      explanation: String.raw`Every prefix (including $\varepsilon$ and the full word itself) of every word in $L$ is included. Note that $\text{Prefix}(\emptyset) = \emptyset$.`,
    },
    hint: String.raw`Keep the exact same DFA $D$, and make a state accepting iff it is *productive* (can still reach some accepting state in $F$).`,
    intuition: String.raw`A word $u$ is a prefix of some word in $L$ precisely when reading $u$ in $D$ lands in a state $q$ from which there exists some suffix $v \in \Sigma^*$ reaching an accepting state $q_f \in F$. So we simply replace $F$ by the set of all productive (co-reachable) states of $D$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose that $L$ is regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in Q \mid \exists v \in \Sigma^* \exists q_f \in F : (q, v) \vdash_D^* (q_f, \varepsilon) \}`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ (unchanged from } D\text{)}` },
      ],
      notes: String.raw`This is the exact dual of $\text{Suffix}(L)$ (Handout 4): whereas $\text{Suffix}$ uses an NFA with $\varepsilon$-jumps to all *reachable* states from $q_0$, $\text{Prefix}$ stays a DFA by accepting at all *productive* states that can reach $F$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$. Since $D'$ has the same transitions as $D$, we also have $(q_0, w) \vdash_D^* (q, \varepsilon)$. By definition of $F'$, there exist $v \in \Sigma^*$ and $q_f \in F$ such that $(q, v) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), we obtain $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$. Therefore by definition of $\mathcal{L}$, $wv \in \mathcal{L}(D) = L$, and hence by definition of $\text{Prefix}$, $w \in \text{Prefix}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Prefix}(L)$. By definition of $\text{Prefix}$, there exists $v \in \Sigma^*$ such that $wv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, wv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some state $q \in Q$ such that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$. From $(q, v) \vdash_D^* (q_f, \varepsilon)$ with $q_f \in F$, it follows by definition of $F'$ that $q \in F'$. From $(q_0, wv) \vdash_D^* (q, v)$, by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, w) \vdash_D^* (q, \varepsilon)$, and since $D'$ has the same transitions as $D$, we obtain $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$. Thus by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{Prefix}(L)$, it follows that $\text{Prefix}(L)$ is regular.`,
    },
  },
  {
    id: 'suffix',
    title: 'Suffix',
    aliases: ['\\text{Suffix}(L)', '\\mathit{SUFFIX}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Lecture 4 Handout (Slides 7–10 — Official 2026)', file: 'handout4.pdf', year: '2026' },
      { label: 'Collected Exam-Level Questions Q5 (Prep Exam 2019 Q1)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    statementProse: String.raw`Prove that the class of regular languages is closed under $\text{Suffix}$, where $\text{Suffix}(L)$ is the language of all suffixes of words in $L$.`,
    formalDefinition: String.raw`\text{Suffix}(L) = \{ v \in \Sigma^* \mid \exists u \in \Sigma^* : uv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc, de \}`,
      output: String.raw`\text{Suffix}(L) = \{ abc, bc, c, \varepsilon, de, e \}`,
      explanation: String.raw`Every suffix of $abc$ and $de$ (including $\varepsilon$ and the full words) is included.`,
    },
    hint: String.raw`Add a fresh start state $q_0'$ with $\varepsilon$-transitions to every state $q' \in Q$ that is **reachable** from $q_0$ in $D$. (Be careful: do NOT jump to unreachable states!)`,
    intuition: String.raw`Taking an initial $\varepsilon$-transition from $q_0'$ to a reachable state $q'$ simulates skipping an arbitrary prefix $u$ that takes $D$ from $q_0$ to $q'$. Restricting the $\varepsilon$-jumps to reachable states is essential—otherwise jumping into an unreachable accepting state could wrongly accept words not in $\text{Suffix}(L)$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $L$ is regular and DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ q' \in Q \mid \exists u \in \Sigma^* : (q_0, u) \vdash_D^* (q', \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
      notes: String.raw`Handout 4 Slide 8 specifically warns against unreachable accepting states in $D$: if $\delta'(q_0', \varepsilon)$ jumped to all of $Q$ instead of only reachable states, an unreachable accepting state could cause $N$ to accept words outside $\text{Suffix}(L)$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there is $q_f \in F$ with $(q_0', w) \vdash_N^* (q_f, \varepsilon)$. Since $q_0'$ is not accepting in $N$, by the structure of $N$ there must be $q \in Q$ such that $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$. Then by definition of $\delta'$, there exists $u \in \Sigma^*$ such that $(q_0, u) \vdash_D^* (q, \varepsilon)$. Moreover, since $N$ inherits the transitions from $D$ on $Q$, we have $(q, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), it follows that $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $uw \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{Suffix}$, $w \in \text{Suffix}(L)$.`,
      supersetProof: String.raw`Let $w \in \text{Suffix}(L)$. By definition of $\text{Suffix}$, pick $u \in \Sigma^*$ such that $uw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ such that $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ with $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$, so by definition of $\delta'$ we have $(q_0', w) \vdash_N (q, w)$ (via the $\varepsilon$-transition), and since $N$ inherits the transitions from $D$ on $Q$, we have $(q, w) \vdash_N^* (q_f, \varepsilon)$ (via normal transitions). By properties of $\vdash_N^*$ and definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as demonstrated by the computation $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{Suffix}(L)$, we have shown that $\text{Suffix}(L)$ is regular as needed.`,
    },
    oldComparison: {
      sourceLabel: 'Collected Exam-Level Questions, Elaboration of Q5 (Prep Exam 2019)',
      oldConstructionSummary: String.raw`Identical NFA $N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F)$ with $\varepsilon$-jumps from $q_0'$ to reachable states of $D$.`,
      oldProofSteps: [
        { formula: String.raw`v \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q \in F : (q_0', v) \vdash_N^* (q, \varepsilon)`, justification: 'definition L(N)' },
        { formula: String.raw`\iff \exists q \in F \exists \bar{q} \in Q : (q_0', v) \vdash_N (\bar{q}, v) \vdash_N^* (q, \varepsilon)`, justification: 'definition δ\'' },
        { formula: String.raw`\iff \exists q \in F \exists \bar{q} \in Q \exists u \in \Sigma^* : (q_0, u) \vdash_D^* (\bar{q}, \varepsilon) \land (q_0', v) \vdash_N (\bar{q}, v) \vdash_N^* (q, \varepsilon)`, justification: 'definition δ\'' },
        { formula: String.raw`\iff \exists q \in F \exists \bar{q} \in Q \exists u \in \Sigma^* : (q_0, u) \vdash_D^* (\bar{q}, \varepsilon) \land (\bar{q}, v) \vdash_D^* (q, \varepsilon)`, justification: 'definition δ\'' },
        { formula: String.raw`\iff \exists q \in F \exists \bar{q} \in Q \exists u \in \Sigma^* : (q_0, uv) \vdash_D^* (\bar{q}, v) \land (\bar{q}, v) \vdash_D^* (q, \varepsilon)`, justification: 'property ⊢_D' },
        { formula: String.raw`\iff \exists q \in F \exists u \in \Sigma^* : (q_0, uv) \vdash_D^* (q, \varepsilon)`, justification: 'property ⊢_D' },
        { formula: String.raw`\iff \exists u \in \Sigma^* : uv \in L`, justification: 'D accepts L' },
        { formula: String.raw`\iff v \in \mathit{SUFFIX}(L)`, justification: 'definition SUFFIX(L)' },
      ],
      styleShiftNotes: [
        'Compare directly how the exact same construction is proved via an 8-step bi-implication chain in 2019 vs. two crisp natural-language paragraphs (⊆ and ⊇) in Handout 4 (2026).',
      ],
    },
  },
  {
    id: 'mid',
    title: 'Mid (Substrings)',
    aliases: ['\\text{Mid}(L)', '\\text{Substrings}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['new-start-final', 'multi-copy'],
    sources: [
      { label: '2024 Homework Automaton Engineering, Q1 (Two Elaborations)', file: 'automatay2/exams/1/elab-automaton-engineering-2024.pdf', year: '2024', isExam: true },
      { label: 'LaTeX Template & Marking Guidelines 2024', file: 'automatay3/midterm1/marking-automaton-engineering.pdf', year: '2024' },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$, the language $\text{Mid}(L)$ consists of all substrings of words from $L$ (strings from $L$ with some, possibly empty, beginning and ending removed). Prove that $\text{Mid}(L)$ is a regular language if $L$ is a regular language.`,
    formalDefinition: String.raw`\text{Mid}(L) = \{ w \in \Sigma^* \mid \exists x, y \in \Sigma^* : xwy \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc \}`,
      output: String.raw`\text{Mid}(L) = \{ \varepsilon, a, b, c, ab, bc, abc \}`,
      explanation: String.raw`Every contiguous substring of $abc$ (including $\varepsilon$ and $abc$ itself) is in $\text{Mid}(L)$. Note $\text{Mid}(\emptyset) = \emptyset$.`,
    },
    hint: String.raw`Combine the ideas of $\text{Suffix}$ and $\text{Prefix}$: add a fresh start state $p$ jumping to reachable states, and a fresh final state $r$ reachable from productive states (or use 3 copies of $Q$ simulating $x$, $w$, $y$ in sequence).`,
    intuition: String.raw`Add two fresh states $p$ (start) and $r$ (sole accepting state). From $p$, $\varepsilon$-jump to any state $q$ reachable from $q_0$ in $D$ (skipping prefix $x$). Read $w$ inside $D$. Then, from any state $q'$ that can reach $F$ in $D$ (skipping suffix $y$), $\varepsilon$-jump into $r$.`,
    construction: {
      label: 'Construction 1: Fresh Start & Final States',
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{p, r\}, \Sigma, \delta', p, \{r\}) \quad \text{where } p, r \notin Q \text{ are distinct fresh states}`,
      transitions: [
        { lhs: String.raw`\delta'(p, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(p, \varepsilon)`, rhs: String.raw`\{ q \in Q \mid \exists x \in \Sigma^* : (q_0, x) \vdash_D^* (q, \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\{r\}`, condition: String.raw`\text{for } q \in Q \text{ if } \exists q_f \in F \exists y \in \Sigma^* : (q, y) \vdash_D^* (q_f, \varepsilon)` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for } q \in Q \text{ otherwise}` },
        { lhs: String.raw`\delta'(r, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(r, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(p, w) \vdash_N^* (r, \varepsilon)$. By the structure of $N$ (since $p \neq r$, $p$ only has $\varepsilon$-transitions into $Q$, and $r$ can only be entered via an $\varepsilon$-transition from $Q$ and has no outgoing transitions), there must exist states $q, q' \in Q$ such that
$$(p, w) \vdash_N (q, w) \vdash_N^* (q', \varepsilon) \vdash_N (r, \varepsilon).$$
From $(p, w) \vdash_N (q, w)$, by definition of $\delta'$ there exists $x \in \Sigma^*$ with $(q_0, x) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits the transitions of $D$ on $Q$, $(q, w) \vdash_N^* (q', \varepsilon)$ implies $(q, w) \vdash_D^* (q', \varepsilon)$. From $(q', \varepsilon) \vdash_N (r, \varepsilon)$, by definition of $\delta'$ there exist $y \in \Sigma^*$ and $q_f \in F$ such that $(q', y) \vdash_D^* (q_f, \varepsilon)$. Putting these three computations together by properties of $\vdash_D^*$ (independence of future input and transitivity) gives
$$(q_0, xwy) \vdash_D^* (q, wy) \vdash_D^* (q', y) \vdash_D^* (q_f, \varepsilon).$$
Hence by definition of $\mathcal{L}$, $xwy \in \mathcal{L}(D) = L$, so by definition of $\text{Mid}$, $w \in \text{Mid}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Mid}(L)$. By definition of $\text{Mid}$, there exist $x, y \in \Sigma^*$ such that $xwy \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there is $q_f \in F$ with $(q_0, xwy) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundaries of $x$, $w$, and $y$ yields states $q, q' \in Q$ such that
$$(q_0, xwy) \vdash_D^* (q, wy) \vdash_D^* (q', y) \vdash_D^* (q_f, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), we have $(q_0, x) \vdash_D^* (q, \varepsilon)$, $(q, w) \vdash_D^* (q', \varepsilon)$, and $(q', y) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$, the first and third runs yield $(p, w) \vdash_N (q, w)$ and $(q', \varepsilon) \vdash_N (r, \varepsilon)$, and since $N$ inherits the transitions of $D$ on $Q$, the middle run yields $(q, w) \vdash_N^* (q', \varepsilon)$. Chaining these by properties of $\vdash_N^*$ produces the accepting computation
$$(p, w) \vdash_N (q, w) \vdash_N^* (q', \varepsilon) \vdash_N (r, \varepsilon)$$
with $r \in F'$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Mid}(L)$, it follows that $\text{Mid}(L)$ is regular.`,
    },
    alternativeSolutions: [
      {
        title: 'Construction 2: 3-Copy NFA (Q × {1, 2, 3})',
        intuition: String.raw`Instead of precomputing reachability/productivity inside $\delta'$, make 3 copies of $Q$: copy 1 takes arbitrary $\varepsilon$-transitions mimicking $D$ (guessing $x$), then $\varepsilon$-jumps to copy 2; copy 2 reads $w$ normally, then $\varepsilon$-jumps to copy 3; copy 3 takes arbitrary $\varepsilon$-transitions mimicking $D$ (guessing $y$) until reaching $F \times \{3\}$.`,
        construction: {
          label: 'Construction 2: 3-Copy Stage NFA (Fixed from 2024 Alternative Elaboration)',
          model: 'NFA',
          assumptions: String.raw`Suppose DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognizes $L$.`,
          tupleDefinition: String.raw`N = (Q \times \{1, 2, 3\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{3\})`,
          transitions: [
            { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle \delta(q, a), 1 \rangle \mid a \in \Sigma \} \cup \{\langle q, 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q` },
            { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\{\langle q, 3 \rangle\}`, condition: String.raw`\text{for all } q \in Q` },
            { lhs: String.raw`\delta'(\langle q, 3 \rangle, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta'(\langle q, 3 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle \delta(q, a), 3 \rangle \mid a \in \Sigma \}`, condition: String.raw`\text{for all } q \in Q` },
          ],
          notes: String.raw`Note: the 2024 alternative elaboration PDF contained a bug writing $\langle \delta(q, a), 1 \rangle$ instead of $\langle \delta(q, a), 3 \rangle$ in copy 3! Corrected here.`,
        },
        proof: {
          kind: 'equivalence',
          subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 3 \rangle, \varepsilon)$. By the structure of $N$ (since copy 1 and copy 3 only allow $\varepsilon$-transitions and copy tags strictly increase $1 \to 2 \to 3$), there exist $q, p \in Q$ such that
$$(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q, 1 \rangle, w) \vdash_N (\langle q, 2 \rangle, w) \vdash_N^* (\langle p, 2 \rangle, \varepsilon) \vdash_N (\langle p, 3 \rangle, \varepsilon) \vdash_N^* (\langle q_f, 3 \rangle, \varepsilon).$$
By definition of $\delta'$, each $\varepsilon$-step within copy 1 corresponds to some symbol transition of $D$, so there exists $x \in \Sigma^*$ with $(q_0, x) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits the transitions of $D$ in copy 2, $(\langle q, 2 \rangle, w) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)$ implies $(q, w) \vdash_D^* (p, \varepsilon)$. Similarly, by definition of $\delta'$, the $\varepsilon$-steps within copy 3 yield some $y \in \Sigma^*$ with $(p, y) \vdash_D^* (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, xwy) \vdash_D^* (q, wy) \vdash_D^* (p, y) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $xwy \in \mathcal{L}(D) = L$, and hence by definition of $\text{Mid}$, $w \in \text{Mid}(L)$.`,
          supersetProof: String.raw`Let $w \in \text{Mid}(L)$. By definition of $\text{Mid}$, pick $x, y \in \Sigma^*$ with $xwy \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ satisfying $(q_0, xwy) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation and applying properties of $\vdash_D^*$ (independence of future input) yields states $q, p \in Q$ such that $(q_0, x) \vdash_D^* (q, \varepsilon)$, $(q, w) \vdash_D^* (p, \varepsilon)$, and $(p, y) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$, simulating each step of $x$ via an $\varepsilon$-step in copy 1 gives $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q, 1 \rangle, w)$ and taking the copy-switch gives $(\langle q, 1 \rangle, w) \vdash_N (\langle q, 2 \rangle, w)$; since $N$ inherits $D$'s transitions in copy 2, we have $(\langle q, 2 \rangle, w) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)$; finally, by definition of $\delta'$, taking the copy-switch and simulating each step of $y$ via an $\varepsilon$-step in copy 3 gives $(\langle p, 2 \rangle, \varepsilon) \vdash_N (\langle p, 3 \rangle, \varepsilon) \vdash_N^* (\langle q_f, 3 \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ with $\langle q_f, 3 \rangle \in F \times \{3\}$ yields, by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.`,
          conclusion: String.raw`Thus $\mathcal{L}(N) = \text{Mid}(L)$, so $\text{Mid}(L)$ is regular.`,
        },
      },
    ],
    oldComparison: {
      sourceLabel: '2024 Automaton Engineering Homework, Elaboration of Q1 (p. 1)',
      oldConstructionSummary: String.raw`Fresh start/final states $p, r$ ($Q \cup \{p, r\}$) and alternative 3-copy construction ($Q \times \{1, 2, 3\}$).`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff (p, w) \vdash_N^* (r, \varepsilon)`, justification: 'definition of L(N)' },
        { formula: String.raw`\iff \exists q, q' \in Q : (p, w) \vdash_N (q, w) \vdash_N^* (q', \varepsilon) \vdash_N (r, \varepsilon)`, justification: 'property of N' },
        { formula: String.raw`\iff \exists q, q' \in Q : (\exists x \in \Sigma^* : (q_0, x) \vdash_D^* (q, \varepsilon)) \land (q, w) \vdash_D^* (q', \varepsilon) \land (\exists q_f \in F \exists y \in \Sigma^* : (q', y) \vdash_D^* (q_f, \varepsilon))`, justification: 'definition of N' },
        { formula: String.raw`\iff \exists q, q' \in Q \exists q_f \in F \exists x, y \in \Sigma^* : (q_0, xwy) \vdash_D^* (q, wy) \vdash_D^* (q', y) \vdash_D^* (q_f, \varepsilon)`, justification: 'property of ⊢_D' },
        { formula: String.raw`\iff \exists q_f \in F \exists x, y \in \Sigma^* : (q_0, xwy) \vdash_D^* (q_f, \varepsilon)`, justification: 'property of ⊢_D' },
        { formula: String.raw`\iff \exists x, y \in \Sigma^* : xwy \in \mathcal{L}(D)`, justification: 'definition L(D)' },
        { formula: String.raw`\iff \exists x, y \in \Sigma^* : xwy \in L`, justification: 'D recognizes L' },
        { formula: String.raw`\iff w \in \text{Mid}(L)`, justification: 'definition mid(L)' },
      ],
      styleShiftNotes: [
        'Rewrites the 8-step bi-implication chain into two explicit natural-language inclusions (⊆ and ⊇).',
        'Fixes a genuine bug present in BOTH 2024 PDF versions of the Alternative 3-copy construction: δ\'(⟨q, 3⟩, ε) erroneously sent copy 3 back to copy 1 (⟨δ(q, a), 1⟩) instead of staying in copy 3 (⟨δ(q, a), 3⟩).',
        'Also fixes the three ⊢_N* → ⊢_D* typos that appeared in the earlier draft (exams/stuff/elab-automaton-engineering-2024.pdf).',
      ],
    },
  },
  {
    id: 'no-ends',
    title: 'NoEnds',
    aliases: ['\\text{NoEnds}(L)', '\\mathit{no\\_ends}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 2 / Exercise Sheet 2 Ex. 4', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Collected Exam-Level Questions Q4 (Extra Exam 2019 Q1)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$, the language $\text{NoEnds}(L)$ consists of all words obtained by stripping the first and last symbols from words of length at least $2$ in $L$. Prove that the class of regular languages is closed under $\text{NoEnds}$.`,
    formalDefinition: String.raw`\text{NoEnds}(L) = \{ w \in \Sigma^* \mid \exists x, y \in \Sigma : xwy \in L \}`,
    workedExample: {
      input: String.raw`L = \{ a, ab, abba, bab \}`,
      output: String.raw`\text{NoEnds}(L) = \{ \varepsilon, bb, a \}`,
      explanation: String.raw`$a$ is too short (length 1); $ab$ gives $\varepsilon$; $abba$ gives $bb$; $bab$ gives $a$.`,
    },
    hint: String.raw`Combine the fresh-start-state trick for skipping one initial symbol $x \in \Sigma$ with shifting the final states back by one symbol $y \in \Sigma$.`,
    intuition: String.raw`Add a fresh initial state $q_0'$ with $\varepsilon$-transitions to every state $\delta(q_0, x)$ reachable in one step from $q_0$ (skipping the first symbol $x$). For the last symbol $y$, change the accepting states to all states $q \in Q$ that can reach $F$ in one symbol step ($\exists y \in \Sigma : \delta(q, y) \in F$).`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F') \quad \text{where } q_0' \notin Q \text{ is fresh and } F' = \{ q \in Q \mid \exists y \in \Sigma : \delta(q, y) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \delta(q_0, x) \mid x \in \Sigma \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
      notes: String.raw`Note that $q_0' \notin F'$, so even when $w = \varepsilon$, $N$ must still take one initial $\varepsilon$-transition into some $\delta(q_0, x) \in F'$, guaranteeing $\exists x, y \in \Sigma : xy \in L$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q' \in F'$ such that $(q_0', w) \vdash_N^* (q', \varepsilon)$. Because $q_0' \notin F'$ and $\delta'(q_0', a) = \emptyset$ for all $a \in \Sigma$, by the structure of $N$ the first step must be an $\varepsilon$-transition into some $q \in Q$, giving $(q_0', w) \vdash_N (q, w) \vdash_N^* (q', \varepsilon)$. By definition of $\delta'$, there exists $x \in \Sigma$ such that $q = \delta(q_0, x)$, so by definition of $\vdash_D$, $(q_0, x) \vdash_D (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$, we have $(q, w) \vdash_D^* (q', \varepsilon)$. By definition of $F'$, since $q' \in F'$ there exists $y \in \Sigma$ such that $q_f = \delta(q', y) \in F$, so by definition of $\vdash_D$, $(q', y) \vdash_D (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields
$$(q_0, xwy) \vdash_D (q, wy) \vdash_D^* (q', y) \vdash_D (q_f, \varepsilon).$$
Thus by definition of $\mathcal{L}$, $xwy \in \mathcal{L}(D) = L$ for $x, y \in \Sigma$, so by definition of $\text{NoEnds}$, $w \in \text{NoEnds}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{NoEnds}(L)$. By definition of $\text{NoEnds}$, there exist $x, y \in \Sigma$ such that $xwy \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, xwy) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the first and last symbols yields states $q, q' \in Q$ such that
$$(q_0, xwy) \vdash_D (q, wy) \vdash_D^* (q', y) \vdash_D (q_f, \varepsilon).$$
From $(q_0, xwy) \vdash_D (q, wy)$, by definition of $\vdash_D$ we have $q = \delta(q_0, x)$, so by definition of $\delta'$, $q \in \delta'(q_0', \varepsilon)$ and hence $(q_0', w) \vdash_N (q, w)$. From $(q, wy) \vdash_D^* (q', y)$, by properties of $\vdash_D^*$ (independence of future input) we have $(q, w) \vdash_D^* (q', \varepsilon)$, and since $N$ inherits $D$'s transitions on $Q$, we obtain $(q, w) \vdash_N^* (q', \varepsilon)$. From $(q', y) \vdash_D (q_f, \varepsilon)$, by definition of $\vdash_D$ we get $\delta(q', y) = q_f \in F$, so by definition of $F'$, $q' \in F'$. Combining these by properties of $\vdash_N^*$ yields $(q_0', w) \vdash_N (q, w) \vdash_N^* (q', \varepsilon)$ with $q' \in F'$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{NoEnds}(L)$, it follows that $\text{NoEnds}(L)$ is a regular language.`,
    },
  },
  {
    id: 'delete-same-ends',
    title: 'DeleteSameEnds',
    aliases: ['\\text{DeleteSameEnds}(L)'],
    category: 'unary-basic',
    difficulty: 'extended',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 30 ★', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$, the language $\text{DeleteSameEnds}(L)$ removes one matching symbol from both the start and the end of a word in $L$. Prove that the class of regular languages is closed under $\text{DeleteSameEnds}$.`,
    formalDefinition: String.raw`\text{DeleteSameEnds}(L) = \{ w \in \Sigma^* \mid \exists x \in \Sigma : xwx \in L \}`,
    workedExample: {
      input: String.raw`L = \{ aa, ab, aba, babb, c \}`,
      output: String.raw`\text{DeleteSameEnds}(L) = \{ \varepsilon, b, ab \}`,
      explanation: String.raw`$aa \to \varepsilon$, $aba \to b$, $babb \to ab$; meanwhile $ab$ has mismatched ends and $c$ has length 1.`,
    },
    hint: String.raw`Unlike $\text{NoEnds}(L)$, the stripped first and last symbols must be **equal**. Remember the guessed symbol $x \in \Sigma$ inside the state as a pair $\langle q, x \rangle \in Q \times \Sigma$!`,
    intuition: String.raw`Because $\Sigma$ is finite, we can create one copy of $D$ for each symbol $x \in \Sigma$. From a fresh start state $q_0'$, nondeterministically $\varepsilon$-jump to $\langle \delta(q_0, x), x \rangle$ (guessing the removed symbol $x$ and advancing $D$ past it). Simulate $D$ on $w$ while keeping $x$ stored in the second coordinate, and accept at $\langle q, x \rangle$ iff $\delta(q, x) \in F$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = ((Q \times \Sigma) \cup \{q_0'\},\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q \times \Sigma \text{ is fresh and } F' = \{ \langle q, x \rangle \in Q \times \Sigma \mid \delta(q, x) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle \delta(q_0, x), x \rangle \mid x \in \Sigma \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, x \rangle, a)`, rhs: String.raw`\{ \langle \delta(q, a), x \rangle \}`, condition: String.raw`\text{for all } q \in Q,\; x, a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, x \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; x \in \Sigma` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $\langle q', x \rangle \in F'$ such that $(q_0', w) \vdash_N^* (\langle q', x \rangle, \varepsilon)$. By the structure of $N$ (since $q_0' \notin F'$, $q_0'$ has no symbol transitions, and the second component never changes after entering $Q \times \Sigma$), the computation must start with an $\varepsilon$-transition into some $\langle q, x \rangle \in Q \times \Sigma$:
$$(q_0', w) \vdash_N (\langle q, x \rangle, w) \vdash_N^* (\langle q', x \rangle, \varepsilon).$$
By definition of $\delta'(q_0', \varepsilon)$, we have $q = \delta(q_0, x)$, hence by definition of $\vdash_D$, $(q_0, x) \vdash_D (q, \varepsilon)$. Since $N$ inherits $D$'s transitions in the first component, $(\langle q, x \rangle, w) \vdash_N^* (\langle q', x \rangle, \varepsilon)$ implies $(q, w) \vdash_D^* (q', \varepsilon)$. Finally, by definition of $F'$, $\langle q', x \rangle \in F'$ implies $q_f = \delta(q', x) \in F$, so by definition of $\vdash_D$, $(q', x) \vdash_D (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields
$$(q_0, xwx) \vdash_D (q, wx) \vdash_D^* (q', x) \vdash_D (q_f, \varepsilon),$$
so by definition of $\mathcal{L}$, $xwx \in \mathcal{L}(D) = L$, and therefore by definition of $\text{DeleteSameEnds}$, $w \in \text{DeleteSameEnds}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{DeleteSameEnds}(L)$. By definition of $\text{DeleteSameEnds}$, there exists $x \in \Sigma$ such that $xwx \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, xwx) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the first and last $x$ yields states $q, q' \in Q$ such that
$$(q_0, xwx) \vdash_D (q, wx) \vdash_D^* (q', x) \vdash_D (q_f, \varepsilon).$$
By definition of $\vdash_D$, we have $q = \delta(q_0, x)$, so by definition of $\delta'$, $\langle q, x \rangle \in \delta'(q_0', \varepsilon)$ and hence $(q_0', w) \vdash_N (\langle q, x \rangle, w)$. From $(q, wx) \vdash_D^* (q', x)$, by properties of $\vdash_D^*$ (independence of future input) we get $(q, w) \vdash_D^* (q', \varepsilon)$, and since $N$ inherits $D$'s transitions in the first component, $(\langle q, x \rangle, w) \vdash_N^* (\langle q', x \rangle, \varepsilon)$. Finally, by definition of $\vdash_D$, $\delta(q', x) = q_f \in F$, so by definition of $F'$, $\langle q', x \rangle \in F'$. Combining these by properties of $\vdash_N^*$ yields $(q_0', w) \vdash_N (\langle q, x \rangle, w) \vdash_N^* (\langle q', x \rangle, \varepsilon)$ with $\langle q', x \rangle \in F'$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{DeleteSameEnds}(L)$, it follows that $\text{DeleteSameEnds}(L)$ is regular.`,
    },
  },
  {
    id: 'after-eight',
    title: 'AfterEight',
    aliases: ['\\text{AfterEight}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 3 / Exercise Sheet 2 Ex. 5 (Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
      { label: 'Selected Solutions 2 Ex. 5', file: 'exercises/Exercises/selectedsolutions2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma$ be an alphabet including the symbol $8$. Define for a language $L \subseteq \Sigma^*$ the language $\text{AfterEight}(L)$ of all $8$-free suffixes immediately following the last $8$ in a word from $L$. Prove that the class of regular languages is closed under $\text{AfterEight}$.`,
    formalDefinition: String.raw`\text{AfterEight}(L) = \{ v \in (\Sigma \setminus \{8\})^* \mid \exists u \in \Sigma^* : u8v \in L \}`,
    workedExample: {
      input: String.raw`\Sigma = \{0, 1, 8\},\; L = \{ 0810, 881, 011, 8 \}`,
      output: String.raw`\text{AfterEight}(L) = \{ 10, 1, \varepsilon \}`,
      explanation: String.raw`For $0810$ we get $10$; for $881$ only the suffix after the *last* $8$ is $8$-free, giving $1$ (not $81$); $011$ has no $8$; $8$ gives $\varepsilon$.`,
    },
    hint: String.raw`Modify the $\text{Suffix}(L)$ construction: $\varepsilon$-jump from $q_0'$ only to states reachable by a word ending in $8$, and delete all $8$-transitions inside $Q$.`,
    intuition: String.raw`From a fresh start state $q_0'$, $\varepsilon$-jump to any state $q'$ reachable from $q_0$ by reading some string of the form $u8$. Inside $Q$, keep all transitions of $D$ *except* $8$-transitions (which become $\emptyset$), forcing the remaining input $v$ to belong to $(\Sigma \setminus \{8\})^*$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Let $L$ be a regular language and consider a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ q' \in Q \mid \exists u \in \Sigma^* : (q_0, u8) \vdash_D^* (q', \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \setminus \{8\}` },
        { lhs: String.raw`\delta'(q, 8)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there is $q_f \in F$ such that $(q_0', w) \vdash_N^* (q_f, \varepsilon)$. Since $q_0' \notin F$, by the structure of $N$ and definition of $\delta'$, the first step of the NFA computation must be an $\varepsilon$-transition. Hence $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ for some $q \in Q$. By definition of $\delta'$, there is a word $u \in \Sigma^*$ such that $(q_0, u8) \vdash_D^* (q, \varepsilon)$. Moreover, since $N$ inherits the transitions of $D$ except for the $8$-transitions (which lead to $\emptyset$), it follows that $w \in (\Sigma \setminus \{8\})^*$ and $(q, w) \vdash_D^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, u8w) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, therefore by definition of $\mathcal{L}$, $u8w \in \mathcal{L}(D) = L$, and hence by definition of $\text{AfterEight}$, $w \in \text{AfterEight}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{AfterEight}(L)$. By definition of $\text{AfterEight}$, $w \in (\Sigma \setminus \{8\})^*$ and there is $u \in \Sigma^*$ such that $u8w \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there is $q_f \in F$ such that $(q_0, u8w) \vdash_D^* (q_f, \varepsilon)$. By expanding this computation we obtain some $q \in Q$ with $(q_0, u8w) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$ (since $N$ inherits the non-$8$ transitions of $D$ and $w$ contains no $8$'s), it follows that $(q, w) \vdash_N^* (q_f, \varepsilon)$. Moreover, from $(q_0, u8w) \vdash_D^* (q, w)$, by properties of $\vdash_D^*$ (independence of future input) we obtain $(q_0, u8) \vdash_D^* (q, \varepsilon)$, and therefore by definition of $\delta'$, $(q_0', w) \vdash_N (q, w)$ via an $\varepsilon$-transition. Putting these together by properties of $\vdash_N^*$ gives $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Thus, there is an NFA that accepts $\text{AfterEight}(L)$. Therefore $\text{AfterEight}(L)$ is a regular language.`,
    },
  },
  {
    id: 'drop-out',
    title: 'DropOut',
    aliases: ['\\text{DropOut}(L)', '\\text{DROP-OUT}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Lecture 4 Handout (Slides 11–15 — Official 2026)', file: 'handout4.pdf', year: '2026' },
      { label: 'Extra Exam 2020 (Aug 2021) Q1 / Collected Q8 (Sipser 1.33)', file: 'automatay3/midterm1/exam-2020-extra.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`Prove that the class of regular languages is closed under $\text{DropOut}$, which removes exactly one symbol from any position in a word of $L$.`,
    formalDefinition: String.raw`\text{DropOut}(L) = \{ uv \mid u, v \in \Sigma^* \land \exists x \in \Sigma : uxv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc, de, \varepsilon \}`,
      output: String.raw`\text{DropOut}(L) = \{ bc, ac, ab, d, e \}`,
      explanation: String.raw`Removing one symbol from $abc$ gives $bc, ac, ab$; from $de$ gives $d, e$; $\varepsilon$ has no symbol to remove.`,
    },
    hint: String.raw`Use two copies of $D$: $Q \times \{1, 2\}$. Copy 1 reads $u$, an $\varepsilon$-transition to copy 2 simulates skipping one arbitrary symbol $x \in \Sigma$, and copy 2 reads $v$.`,
    intuition: String.raw`The NFA executes a two-stage computation using an extra bit ($1$ or $2$) to ensure it skips *exactly* one symbol: stage 1 reads $u$ in copy 1, nondeterministically takes an $\varepsilon$-jump to $\langle \delta(q, x), 2 \rangle$ (for any $x \in \Sigma$) to simulate skipping $x$, and stage 2 reads $v$ in copy 2 before accepting in $F \times \{2\}$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle q', 2 \rangle \mid \exists x \in \Sigma : \delta(q, x) = q' \}`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. By the structure of $N$, this computation must switch from stage 1 to stage 2 via a single $\varepsilon$-transition. More formally, there exist $u, v \in \Sigma^*$ with $w = uv$ and states $q, q' \in Q$ such that
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
- Since $N$ inherits the transitions of $D$ in stage 1, from $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v)$ it follows by properties of $\vdash^*$ (independence of future input) that $(q_0, u) \vdash_D^* (q, \varepsilon)$.
- From the $\varepsilon$-transition $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$, by definition of $\delta'$ there exists $x \in \Sigma$ such that $\delta(q, x) = q'$, hence by definition of $\vdash_D$, $(q, x) \vdash_D (q', \varepsilon)$.
- Since $N$ inherits the transitions of $D$ in stage 2, from $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$ it follows that $(q', v) \vdash_D^* (q_f, \varepsilon)$.

Putting these three together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $uxv \in \mathcal{L}(D) = L$, and therefore by definition of $\text{DropOut}$, $w = uv \in \text{DropOut}(L)$ as needed.`,
      supersetProof: String.raw`Let $w \in \text{DropOut}(L)$. By definition of $\text{DropOut}$, there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uv$ and $uxv \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uxv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields states $q, q' \in Q$ with
$$(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon).$$
By definition of $\vdash_D$, we have $\delta(q, x) = q'$, so by definition of $\delta'$ we have $\langle q', 2 \rangle \in \delta'(\langle q, 1 \rangle, \varepsilon)$, hence $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$. Moreover, by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$, and since $N$ inherits the transitions of $D$ in both copies, we obtain $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) gives the accepting computation
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$$
with $\langle q_f, 2 \rangle \in F \times \{2\}$, so by definition of $\mathcal{L}$, $w = uv \in \mathcal{L}(N)$ as required.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{DropOut}(L)$, it follows that $\text{DropOut}(L)$ is regular.`,
    },
  },
  {
    id: 'drop-ab',
    title: 'DROP_ab',
    aliases: ['\\mathit{DROP}_{ab}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Final Exam 2021 (Nov 3, 2021), Q1', file: 'automatay3/midterm1/exam-2021-final.pdf', year: '2021', isExam: true },
      { label: 'Elaboration Final 2021, Q1', file: 'automatay3/midterm1/elab-final-2021.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$ with $\Sigma = \{a, b\}$, the language $\mathit{DROP}_{ab}(L)$ removes one occurrence of the substring $ab$ from a word in $L$. Prove that $\mathit{DROP}_{ab}(L)$ is regular whenever $L$ is regular.`,
    formalDefinition: String.raw`\mathit{DROP}_{ab}(L) = \{ uv \mid u, v \in \Sigma^* \land u \cdot ab \cdot v \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ab, aabb, bba, abab \}`,
      output: String.raw`\mathit{DROP}_{ab}(L) = \{ \varepsilon, ab \}`,
      explanation: String.raw`Removing $ab$ from $ab$ gives $\varepsilon$; from $aabb$ gives $ab$; from $abab$ gives $ab$ (either occurrence); $bba$ contains no $ab$.`,
    },
    hint: String.raw`Exact same 2-copy template as $\text{DropOut}(L)$, except the $\varepsilon$-jump from $\langle q, 1 \rangle$ to copy 2 simulates reading the fixed substring $ab$ (i.e., $(q, ab) \vdash_D^* (q', \varepsilon)$).`,
    intuition: String.raw`Use two copies $Q \times \{1, 2\}$. Copy 1 reads $u$; an $\varepsilon$-jump from $\langle q, 1 \rangle$ to $\langle q', 2 \rangle$ where $(q, ab) \vdash_D^* (q', \varepsilon)$ skips the substring $ab$ once; copy 2 reads $v$ and accepts in $F \times \{2\}$. Be sure to use a fresh variable $\alpha \in \Sigma$ instead of $a$ or $b$!`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$. We use $\alpha \in \Sigma$ as our general symbol variable so it does not clash with the fixed symbols $a, b$.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \alpha)`, rhs: String.raw`\{\langle \delta(q, \alpha), 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle q', 2 \rangle \mid (q, ab) \vdash_D^* (q', \varepsilon) \}`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \alpha)`, rhs: String.raw`\{\langle \delta(q, \alpha), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
      notes: String.raw`Equivalently, $\delta'(\langle q, 1 \rangle, \varepsilon) = \{ \langle \delta(\delta(q, a), b), 2 \rangle \}$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. By the structure of $N$, the computation must cross from copy 1 to copy 2 exactly once via an $\varepsilon$-transition. Hence there exist $u, v \in \Sigma^*$ with $w = uv$ and states $q, q' \in Q$ such that
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D$ inside copy 1 and copy 2, by properties of $\vdash^*$ (independence of future input) we obtain $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$. From the $\varepsilon$-transition $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$, by definition of $\delta'$ we have $(q, ab) \vdash_D^* (q', \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) gives
$$(q_0, uabv) \vdash_D^* (q, abv) \vdash_D^* (q', v) \vdash_D^* (q_f, \varepsilon).$$
Thus by definition of $\mathcal{L}$, $uabv \in \mathcal{L}(D) = L$, so by definition of $\mathit{DROP}_{ab}$, $w = uv \in \mathit{DROP}_{ab}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{DROP}_{ab}(L)$. By definition of $\mathit{DROP}_{ab}$, there exist $u, v \in \Sigma^*$ such that $w = uv$ and $uabv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, uabv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundaries of $u$, $ab$, and $v$ yields states $q, q' \in Q$ such that
$$(q_0, uabv) \vdash_D^* (q, abv) \vdash_D^* (q', v) \vdash_D^* (q_f, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$, $(q, ab) \vdash_D^* (q', \varepsilon)$, and $(q', v) \vdash_D^* (q_f, \varepsilon)$. Since $N$ inherits the transitions of $D$ in copies 1 and 2, we obtain $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$, and by definition of $\delta'$ we have $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) gives
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$$
with $\langle q_f, 2 \rangle \in F \times \{2\}$, so by definition of $\mathcal{L}$, $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\mathit{DROP}_{ab}(L)$, it follows that $\mathit{DROP}_{ab}(L)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Final Exam 2021 (Nov 3, 2021), Handwritten Elaboration Q1',
      oldConstructionSummary: String.raw`2-copy NFA $Q \times \{1, 2\}$ with $\delta'(\langle q, 1 \rangle, \varepsilon) = \{\langle q', 2 \rangle\}$ where $(q, ab) \vdash_D^* (q', \varepsilon)$. (Handwritten sheet had a minor slip writing $(q_0, ab)$ instead of $(q, ab)$ in the definition.)`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q_f \in F : (\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)`, justification: 'def. of L(N)' },
        { formula: String.raw`\iff \exists q_f \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{q}', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)`, justification: 'def. of N' },
        { formula: String.raw`\iff \exists q_f \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (q_0, uv) \vdash_D^* (\bar{q}, v) \land (\bar{q}, ab) \vdash_D^* (\bar{q}', \varepsilon) \land (\bar{q}', v) \vdash_D^* (q_f, \varepsilon)`, justification: 'def. of N' },
        { formula: String.raw`\iff \exists q_f \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (q_0, uabv) \vdash_D^* (\bar{q}, abv) \vdash_D^* (\bar{q}', v) \vdash_D^* (q_f, \varepsilon)`, justification: 'prop. of ⊢_D*' },
        { formula: String.raw`\iff \exists q_f \in F \exists u, v \in \Sigma^* : w = uv \land (q_0, uabv) \vdash_D^* (q_f, \varepsilon)`, justification: 'prop. of ⊢_D*' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = uv \land uabv \in \mathcal{L}(D)`, justification: 'def. of L(D)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = uv \land uabv \in L`, justification: 'choice of D' },
        { formula: String.raw`\iff w \in \mathit{DROP}_{ab}(L)`, justification: 'def. of DROP_ab' },
      ],
      styleShiftNotes: [
        'Fixes the handwritten slip in elab-final-2021.pdf that wrote (q_0, ab) ⊢*_D (q\', ε) instead of (q, ab) ⊢*_D (q\', ε) inside δ\'(⟨q, 1⟩, ε).',
        'Converts the 8-step equivalence chain into the 2026 natural-language ⊆ and ⊇ proof format.',
      ],
    },
  },
  {
    id: 'skip-abc',
    title: 'SKIP_abc',
    aliases: ['\\mathit{SKIP}_{abc}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Resit Exam 2023/24 (Jan 24, 2024), Q1', file: 'automatay3/midterm1/exam-2023-resit.pdf', year: '2024', isExam: true },
      { label: 'Automata 2024 Resit Exam, Q1', file: 'automatay2/exams/Automata 2024 Resit Exam.pdf', year: '2024', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$ over an alphabet $\Sigma$ containing $a, b, c$, the language $\mathit{SKIP}_{abc}(L)$ removes one occurrence of the substring $abc$ from a word in $L$. Prove that $\mathit{SKIP}_{abc}(L)$ is regular if $L$ is regular. (Do not reuse $a, b, c$ as arbitrary symbol variables—use e.g. $\alpha \in \Sigma$.)`,
    formalDefinition: String.raw`\mathit{SKIP}_{abc}(L) = \{ uv \in \Sigma^* \mid u \cdot abc \cdot v \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc, aabcc, abab, cbaabc \}`,
      output: String.raw`\mathit{SKIP}_{abc}(L) = \{ \varepsilon, ac, cba \}`,
      explanation: String.raw`Removing $abc$ once yields $\varepsilon$ (from $abc$), $ac$ (from $aabcc$), and $cba$ (from $cbaabc$); $abab$ has no $abc$.`,
    },
    hint: String.raw`Exact same 2-copy NFA $Q \times \{1, 2\}$ as $\mathit{DROP}_{ab}$, jumping via $\varepsilon$ from $\langle q, 1 \rangle$ to $\langle q', 2 \rangle$ where $(q, abc) \vdash_D^* (q', \varepsilon)$.`,
    intuition: String.raw`Simulate $D$ in copy 1 while reading $u$, nondeterministically take a single $\varepsilon$-transition to copy 2 that jumps ahead by the exact state change induced by $abc$ in $D$, and finish reading $v$ in copy 2.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$. Because $a, b, c \in \Sigma$ are fixed symbols, we use $\alpha \in \Sigma$ to range over arbitrary alphabet symbols.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \alpha)`, rhs: String.raw`\{\langle \delta(q, \alpha), 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle q', 2 \rangle \mid (q, abc) \vdash_D^* (q', \varepsilon) \}`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \alpha)`, rhs: String.raw`\{\langle \delta(q, \alpha), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; \alpha \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $p \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)$. By the structure of $N$ (since $N$ starts in copy 1, accepts in copy 2, and only moves from copy 1 to copy 2 via an $\varepsilon$-transition), there exist $u, v \in \Sigma^*$ with $w = uv$ and states $q, q' \in Q$ such that
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon).$$
Since $N$ inherits $D$'s transitions inside each copy, by properties of $\vdash^*$ (independence of future input) we obtain $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (p, \varepsilon)$. From the $\varepsilon$-transition $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$, by definition of $\delta'$ we have $(q, abc) \vdash_D^* (q', \varepsilon)$. Putting these three computations together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields
$$(q_0, u \cdot abc \cdot v) \vdash_D^* (q, abc \cdot v) \vdash_D^* (q', v) \vdash_D^* (p, \varepsilon).$$
Since $p \in F$, by definition of $\mathcal{L}$ we have $u \cdot abc \cdot v \in \mathcal{L}(D) = L$, so by definition of $\mathit{SKIP}_{abc}$, $w = uv \in \mathit{SKIP}_{abc}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{SKIP}_{abc}(L)$. By definition of $\mathit{SKIP}_{abc}$, there exist $u, v \in \Sigma^*$ such that $w = uv$ and $u \cdot abc \cdot v \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $p \in F$ such that $(q_0, u \cdot abc \cdot v) \vdash_D^* (p, \varepsilon)$. Expanding this computation yields states $q, q' \in Q$ with
$$(q_0, u \cdot abc \cdot v) \vdash_D^* (q, abc \cdot v) \vdash_D^* (q', v) \vdash_D^* (p, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$, $(q, abc) \vdash_D^* (q', \varepsilon)$, and $(q', v) \vdash_D^* (p, \varepsilon)$. Since $N$ inherits $D$'s transitions in copies 1 and 2, we obtain $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)$, and by definition of $\delta'$ we have $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields
$$(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)$$
with $\langle p, 2 \rangle \in F \times \{2\}$, so by definition of $\mathcal{L}$, $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\mathit{SKIP}_{abc}(L)$, it follows that $\mathit{SKIP}_{abc}(L)$ is regular.`,
    },
    oldComparison: {
      sourceLabel: 'Resit Exam 2023/24 (Jan 24, 2024), Elaboration 1',
      oldConstructionSummary: String.raw`Identical 2-copy NFA $N = (Q \times \{1, 2\}, \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{2\})$ using $\alpha \in \Sigma$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists p \in F : (\langle q_0, 1 \rangle, w) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)`, justification: 'definition of L(N) and N' },
        { formula: String.raw`\iff \exists p \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{q}', 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)`, justification: 'definition of δ\'' },
        { formula: String.raw`\iff \exists p \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (\langle q_0, 1 \rangle, u) \vdash_N^* (\langle \bar{q}, 1 \rangle, \varepsilon) \land (\langle \bar{q}, 1 \rangle, \varepsilon) \vdash_N (\langle \bar{q}', 2 \rangle, \varepsilon) \land (\langle \bar{q}', 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon)`, justification: 'property of ⊢*_N and ⊢_N' },
        { formula: String.raw`\iff \exists p \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (q_0, u) \vdash_D^* (\bar{q}, \varepsilon) \land (\bar{q}, abc) \vdash_D^* (\bar{q}', \varepsilon) \land (\bar{q}', v) \vdash_D^* (p, \varepsilon)`, justification: 'definition of δ\'' },
        { formula: String.raw`\iff \exists p \in F \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in Q : w = uv \land (q_0, u \cdot abc \cdot v) \vdash_D^* (\bar{q}, abc \cdot v) \land (\bar{q}, abc \cdot v) \vdash_D^* (\bar{q}', v) \land (\bar{q}', v) \vdash_D^* (p, \varepsilon)`, justification: 'property of ⊢*_D' },
        { formula: String.raw`\iff \exists p \in F \exists u, v \in \Sigma^* : w = uv \land (q_0, u \cdot abc \cdot v) \vdash_D^* (p, \varepsilon)`, justification: 'property of ⊢*_D' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = uv \land u \cdot abc \cdot v \in \mathcal{L}(D)`, justification: 'definition of L(D) (PDF typo omitted u·)' },
        { formula: String.raw`\iff w \in \mathit{SKIP}_{abc}(L)`, justification: 'choice of D' },
      ],
      styleShiftNotes: [
        'Rewrites the 7-step equivalence chain into explicit ⊆ and ⊇ inclusions in natural language.',
        'Fixes a minor typo in step 7 of exam-2023-resit.pdf where u · was accidentally omitted before abc · v ∈ L(D), and fixes the signature Σ → Σ_ε.',
      ],
    },
  },
  {
    id: 'two-parts',
    title: 'TwoParts',
    aliases: ['\\mathit{TwoParts}(L)', '\\mathit{TP}(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['new-start-final', 'multi-copy'],
    sources: [
      { label: 'Final Exam 2022 (Nov 2, 2022), Q1', file: 'automatay3/midterm1/exam-2022-final.pdf', year: '2022', isExam: true },
      { label: 'Elaboration Final 2022, Q1', file: 'automatay3/midterm1/elab-final-2022.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$, the language $\mathit{TwoParts}(L)$ consists of all strings obtained from a word in $L$ by deleting its first symbol, its last symbol, and one additional symbol in between. Prove that $\mathit{TwoParts}(L)$ is regular if $L$ is regular.`,
    formalDefinition: String.raw`\mathit{TwoParts}(L) = \{ uv \in \Sigma^* \mid \exists a, b, c \in \Sigma : aubvc \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ab, abc, abcd \}`,
      output: String.raw`\mathit{TwoParts}(L) = \{ \varepsilon, b, c \}`,
      explanation: String.raw`Words must have length $\geqslant 3$: $abc$ yields $\varepsilon$; $abcd$ strips $a$ and $d$ and deletes either $b$ (giving $c$) or $c$ (giving $b$).`,
    },
    hint: String.raw`Combine $\text{NoEnds}$ and $\text{DropOut}$: use 2 copies $Q \times \{1, 2\}$ plus fresh start/accept states $q_0', q_f'$ with three layers of single-symbol-skipping $\varepsilon$-transitions.`,
    intuition: String.raw`There are three deleted single symbols ($a$ at the start, $b$ in the middle, $c$ at the end). Three $\varepsilon$-transition layers guess them one by one: $q_0'$ $\varepsilon$-jumps to $\langle \delta(q_0, a), 1 \rangle$; copy 1 reads $u$ and $\varepsilon$-jumps to $\langle \delta(q, b), 2 \rangle$; copy 2 reads $v$ and $\varepsilon$-jumps to $q_f'$ whenever $\delta(q, c) \in F$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = ((Q \times \{1, 2\}) \cup \{q_0', q_f'\},\; \Sigma,\; \delta',\; q_0',\; \{q_f'\}) \quad \text{where } q_0', q_f' \notin Q \times \{1, 2\} \text{ are distinct fresh states}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle \delta(q_0, a), 1 \rangle \mid a \in \Sigma \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', x)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, x)`, rhs: String.raw`\{\langle \delta(q, x), 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; x \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle \delta(q, b), 2 \rangle \mid b \in \Sigma \}`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, x)`, rhs: String.raw`\{\langle \delta(q, x), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; x \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\{q_f'\}`, condition: String.raw`\text{for } q \in Q \text{ if } \exists c \in \Sigma : \delta(q, c) \in F` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for } q \in Q \text{ otherwise}` },
        { lhs: String.raw`\delta'(q_f', x)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } x \in \Sigma \cup \{\varepsilon\}` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(q_0', w) \vdash_N^* (q_f', \varepsilon)$. By the structure of $N$ ($q_0' \to \text{copy } 1 \to \text{copy } 2 \to q_f'$), this computation must take exactly three $\varepsilon$-transitions separating the reading of $u$ in copy 1 and $v$ in copy 2. More precisely, there exist $u, v \in \Sigma^*$ with $w = uv$ and states $q, \bar{q}, \bar{p}, p \in Q$ such that
$$(q_0', uv) \vdash_N (\langle q, 1 \rangle, uv) \vdash_N^* (\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{p}, 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon) \vdash_N (q_f', \varepsilon).$$
Translating each segment from $N$ to $D$:
- From $(q_0', uv) \vdash_N (\langle q, 1 \rangle, uv)$, by definition of $\delta'$ there exists $a \in \Sigma$ with $\delta(q_0, a) = q$, so by definition of $\vdash_D$, $(q_0, a) \vdash_D (q, \varepsilon)$.
- Since $N$ inherits the transitions of $D$ in copy 1, by properties of $\vdash^*$ (independence of future input) we have $(q, u) \vdash_D^* (\bar{q}, \varepsilon)$.
- From $(\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{p}, 2 \rangle, v)$, by definition of $\delta'$ there exists $b \in \Sigma$ with $\delta(\bar{q}, b) = \bar{p}$, so by definition of $\vdash_D$, $(\bar{q}, b) \vdash_D (\bar{p}, \varepsilon)$.
- Since $N$ inherits the transitions of $D$ in copy 2, we have $(\bar{p}, v) \vdash_D^* (p, \varepsilon)$.
- From $(\langle p, 2 \rangle, \varepsilon) \vdash_N (q_f', \varepsilon)$, by definition of $\delta'$ there exist $c \in \Sigma$ and $p_f \in F$ with $\delta(p, c) = p_f$, so by definition of $\vdash_D$, $(p, c) \vdash_D (p_f, \varepsilon)$.

Putting these five parts together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, aubvc) \vdash_D (q, ubvc) \vdash_D^* (\bar{q}, bvc) \vdash_D (\bar{p}, vc) \vdash_D^* (p, c) \vdash_D (p_f, \varepsilon)$. Thus by definition of $\mathcal{L}$, $aubvc \in \mathcal{L}(D) = L$, and hence by definition of $\mathit{TwoParts}$, $w = uv \in \mathit{TwoParts}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{TwoParts}(L)$. By definition of $\mathit{TwoParts}$, there exist $u, v \in \Sigma^*$ and $a, b, c \in \Sigma$ such that $w = uv$ and $aubvc \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $p_f \in F$ such that $(q_0, aubvc) \vdash_D^* (p_f, \varepsilon)$. Expanding this computation at the boundaries of $a, u, b, v, c$ yields states $q, \bar{q}, \bar{p}, p \in Q$ such that
$$(q_0, aubvc) \vdash_D (q, ubvc) \vdash_D^* (\bar{q}, bvc) \vdash_D (\bar{p}, vc) \vdash_D^* (p, c) \vdash_D (p_f, \varepsilon).$$
By definition of $\vdash_D$, we have $\delta(q_0, a) = q$, $\delta(\bar{q}, b) = \bar{p}$, and $\delta(p, c) = p_f \in F$, while by properties of $\vdash_D^*$ (independence of future input) we have $(q, u) \vdash_D^* (\bar{q}, \varepsilon)$ and $(\bar{p}, v) \vdash_D^* (p, \varepsilon)$. By definition of $\delta'$ (for the three $\varepsilon$-transitions) and since $N$ inherits the transitions of $D$ in copies 1 and 2, chaining these segments by properties of $\vdash_N^*$ yields the accepting computation
$$(q_0', uv) \vdash_N (\langle q, 1 \rangle, uv) \vdash_N^* (\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{p}, 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon) \vdash_N (q_f', \varepsilon)$$
with $q_f' \in F'$. Hence by definition of $\mathcal{L}$, $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\mathit{TwoParts}(L)$, it follows that $\mathit{TwoParts}(L)$ is regular.`,
    },
    oldComparison: {
      sourceLabel: 'Final Exam 2022 (Nov 2, 2022), Handwritten Elaboration Q1 (pp. 1–2)',
      oldConstructionSummary: String.raw`Identical 2-copy NFA with fresh $q_0', q_f'$. (Handwritten sheet omitted $\exists a \in \Sigma$ in $\delta'(\langle q, 1 \rangle, \varepsilon) = \{\langle p, 2 \rangle \mid \delta(q, a) = p\}$ and wrote $\Sigma$ instead of $\Sigma_\varepsilon$ in the domain.)`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff (q_0', w) \vdash_N^* (q_f', \varepsilon)`, justification: 'def. L(N)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists q, \bar{q}, \bar{p}, p \in Q : w = uv \land (q_0', uv) \vdash_N (\langle q, 1 \rangle, uv) \vdash_N^* (\langle \bar{q}, 1 \rangle, v) \vdash_N (\langle \bar{p}, 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon) \vdash_N (q_f', \varepsilon)`, justification: 'structure of N' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists q, \bar{q}, \bar{p}, p \in Q : w = uv \land (q_0', \varepsilon) \vdash_N (\langle q, 1 \rangle, \varepsilon) \land (\langle q, 1 \rangle, u) \vdash_N^* (\langle \bar{q}, 1 \rangle, \varepsilon) \land (\langle \bar{q}, 1 \rangle, \varepsilon) \vdash_N (\langle \bar{p}, 2 \rangle, \varepsilon) \land (\langle \bar{p}, 2 \rangle, v) \vdash_N^* (\langle p, 2 \rangle, \varepsilon) \land (\langle p, 2 \rangle, \varepsilon) \vdash_N (q_f', \varepsilon)`, justification: 'property of ⊢_N and ⊢*_N' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists q, \bar{q}, \bar{p}, p \in Q : w = uv \land \exists a \in \Sigma : \delta(q_0, a) = q \land (q, u) \vdash_D^* (\bar{q}, \varepsilon) \land \exists b \in \Sigma : \delta(\bar{q}, b) = \bar{p} \land (\bar{p}, v) \vdash_D^* (p, \varepsilon) \land \exists c \in \Sigma : \delta(p, c) \in F`, justification: 'definition of N' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists q, \bar{q}, \bar{p}, p \in Q \exists a, b, c \in \Sigma \exists p_f \in F : w = uv \land (q_0, aubvc) \vdash_D (q, ubvc) \vdash_D^* (\bar{q}, bvc) \vdash_D (\bar{p}, vc) \vdash_D^* (p, c) \vdash_D (p_f, \varepsilon)`, justification: 'property and definition ⊢_D and ⊢*_D' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists a, b, c \in \Sigma \exists p_f \in F : w = uv \land (q_0, aubvc) \vdash_D^* (p_f, \varepsilon)`, justification: 'property ⊢*_D' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists a, b, c \in \Sigma : w = uv \land aubvc \in \mathcal{L}(D)`, justification: 'definition L(D)' },
        { formula: String.raw`\iff w \in \mathit{TwoParts}(L)`, justification: 'L(D) = L and def. TwoParts(L)' },
      ],
      styleShiftNotes: [
        'Fixes the omitted existential quantifier in δ\'(⟨q, 1⟩, ε) from the handwritten elaboration and explicitly separates the ∅ case of δ\'(⟨q, 2⟩, ε).',
        'Rewrites the 8-step bi-implication chain into crisp ⊆ and ⊇ prose matching the 2026 Handout 4 style.',
      ],
    },
  },
  {
    id: 'elim-c',
    title: 'Elim_c',
    aliases: ['\\text{Elim}_c(L)', '\\mathit{elim}_c(L)'],
    category: 'unary-basic',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 6 (Construction only in 2026)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Resit Exam 2022 (Jan 25, 2023) Q1 / Collected Q6', file: 'automatay3/midterm1/exam-2022-resit.pdf', year: '2023', isExam: true },
      { label: 'Elaboration Resit 2022, Q1', file: 'automatay3/midterm1/elab-resit-2022.pdf', year: '2023', isExam: true },
    ],
    statementProse: String.raw`Consider an alphabet $\Sigma$ containing the symbol $c$ (in the 2022 resit, $\Sigma = \{a, b, c\}$). The mapping $\text{Elim}_c : \Sigma^* \to (\Sigma \setminus \{c\})^*$ is defined inductively by $\text{Elim}_c(\varepsilon) = \varepsilon$, $\text{Elim}_c(xw) = x\text{Elim}_c(w)$ for $x \in \Sigma \setminus \{c\}$, and $\text{Elim}_c(cw) = \text{Elim}_c(w)$. Prove that the class of regular languages is closed under $\text{Elim}_c$.`,
    formalDefinition: String.raw`\text{Elim}_c(L) = \{ \text{Elim}_c(w) \mid w \in L \}`,
    workedExample: {
      input: String.raw`\Sigma = \{a, b, c\},\; L = \{ cabc, ccc, ba \}`,
      output: String.raw`\text{Elim}_c(L) = \{ ab, \varepsilon, ba \}`,
      explanation: String.raw`All occurrences of $c$ are erased while every other symbol stays in its original relative order.`,
    },
    hint: String.raw`Keep the states, initial state, and final states of $D$, and simply turn every $c$-transition of $D$ into an $\varepsilon$-transition!`,
    intuition: String.raw`Turning every $c$-transition $\delta(q, c)$ into an $\varepsilon$-transition (and removing $c$-transitions on input $c$) lets the NFA silently simulate any number of $c$'s in $D$ without consuming input, while still requiring all non-$c$ symbols to be read normally.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = (Q, \Sigma, \delta', q_0, F) \quad (\text{or over alphabet } \Sigma \setminus \{c\})`,
      transitions: [
        { lhs: String.raw`\delta'(q, x)`, rhs: String.raw`\{\delta(q, x)\}`, condition: String.raw`\text{for all } q \in Q,\; x \in \Sigma \setminus \{c\}` },
        { lhs: String.raw`\delta'(q, c)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\{\delta(q, c)\}`, condition: String.raw`\text{for all } q \in Q` },
      ],
      notes: String.raw`If $N$ is defined over $\Sigma \setminus \{c\}$, the $\delta'(q, c) = \emptyset$ line is simply omitted. Defining $N$ over $\Sigma$ with $\delta'(q, c) = \emptyset$ guarantees no string containing $c$ can be accepted.`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $q, q' \in Q$ and all $w \in \Sigma^*$: $(q, w) \vdash_N^* (q', \varepsilon)$ if, and only if, there exists $u \in \Sigma^*$ such that $\text{Elim}_c(u) = w$ and $(q, u) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`First observe that for $\varepsilon$-runs in $N$: $(q, \varepsilon) \vdash_N^* (q', \varepsilon)$ iff there exists $v \in \{c\}^*$ such that $(q, v) \vdash_D^* (q', \varepsilon)$ (by straightforward induction on the number of $\varepsilon$-steps, since $\delta'(r, \varepsilon) = \{\delta(r, c)\}$).

Now we prove the lemma by structural induction on $w$.
**Base case** ($w = \varepsilon$): $(q, \varepsilon) \vdash_N^* (q', \varepsilon)$ iff there exists $u \in \{c\}^*$ with $(q, u) \vdash_D^* (q', \varepsilon)$, which is equivalent to $\text{Elim}_c(u) = \varepsilon$ and $(q, u) \vdash_D^* (q', \varepsilon)$.

**Induction step**: Let $w = xv$ with $x \in \Sigma$ and $v \in \Sigma^*$, and assume the claim holds for $v$ (IH).
- $\Rightarrow$: Suppose $(q, xv) \vdash_N^* (q', \varepsilon)$. Since $\delta'(r, c) = \emptyset$ for all $r$, we must have $x \neq c$. Splitting at the step that consumes $x$ gives $r, r' \in Q$ with $(q, \varepsilon) \vdash_N^* (r, \varepsilon)$, $(r, x) \vdash_N (r', \varepsilon)$, and $(r', v) \vdash_N^* (q', \varepsilon)$. By the $\varepsilon$-observation, $(q, u_0) \vdash_D^* (r, \varepsilon)$ for some $u_0 \in \{c\}^*$. By definition of $\delta'$, $(r, x) \vdash_D (r', \varepsilon)$. By IH, there exists $u_1 \in \Sigma^*$ with $\text{Elim}_c(u_1) = v$ and $(r', u_1) \vdash_D^* (q', \varepsilon)$. Setting $u = u_0 x u_1$, we have $(q, u) \vdash_D^* (q', \varepsilon)$ and $\text{Elim}_c(u_0 x u_1) = x\text{Elim}_c(u_1) = xv = w$.
- $\Leftarrow$: Suppose $u \in \Sigma^*$ satisfies $\text{Elim}_c(u) = xv$ and $(q, u) \vdash_D^* (q', \varepsilon)$. Since $xv$ starts with $x \in \Sigma \setminus \{c\}$, $u$ decomposes uniquely as $u = u_0 x u_1$ with $u_0 \in \{c\}^*$ and $\text{Elim}_c(u_1) = v$. Expanding $(q, u_0 x u_1) \vdash_D^* (q', \varepsilon)$ gives $r, r' \in Q$ with $(q, u_0) \vdash_D^* (r, \varepsilon)$, $(r, x) \vdash_D (r', \varepsilon)$, and $(r', u_1) \vdash_D^* (q', \varepsilon)$. By the $\varepsilon$-observation, definition of $\delta'$, and IH, we obtain $(q, xv) \vdash_N^* (r, xv) \vdash_N (r', v) \vdash_N^* (q', \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, w) \vdash_N^* (q_f, \varepsilon)$. By the auxiliary lemma (using the definition of $\delta'$, where every $\varepsilon$-transition in $N$ corresponds to reading $c$ in $D$ and $N$ inherits all non-$c$ transitions of $D$), there exists $u \in \Sigma^*$ such that $\text{Elim}_c(u) = w$ and $(q_0, u) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $u \in \mathcal{L}(D) = L$, and therefore by definition of $\text{Elim}_c$, $w = \text{Elim}_c(u) \in \text{Elim}_c(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Elim}_c(L)$. By definition of $\text{Elim}_c$, there exists $u \in L = \mathcal{L}(D)$ such that $\text{Elim}_c(u) = w$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, u) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma (using the definition of $\delta'$ to replace each $c$-step of $D$ with an $\varepsilon$-step of $N$ while inheriting all non-$c$ steps), it follows that $(q_0, w) \vdash_N^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Elim}_c(L)$, it follows that $\text{Elim}_c(L)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Resit Exam 2022 (Jan 25, 2023), Handwritten Elaboration Q1 (pp. 1–2)',
      oldConstructionSummary: String.raw`Same single-copy NFA on $Q$ over $\{a, b, c\}$ replacing $c$-moves by $\varepsilon$-moves.`,
      oldProofSteps: [
        { formula: String.raw`\alpha_1 \alpha_2 \cdots \alpha_n \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q_f \in F' : (q_0', \alpha_1 \alpha_2 \cdots \alpha_n) \vdash_N^* (q_f, \varepsilon)`, justification: 'def. L(N)' },
        { formula: String.raw`\iff \exists p_0, \dots, p_n, r_0, \dots, r_n \in Q' : p_0 = q_0' \land r_n \in F' \land (p_0, \alpha_1 \cdots \alpha_n) \vdash_N^* (r_0, \alpha_1 \cdots \alpha_n) \vdash_N (p_1, \alpha_2 \cdots \alpha_n) \vdash_N^* \cdots \vdash_N (p_n, \varepsilon) \vdash_N^* (r_n, \varepsilon)`, justification: 'structure of N' },
        { formula: String.raw`\iff \exists p_0, \dots, p_n, r_0, \dots, r_n \in Q \exists v_0, \dots, v_n \in c^* : p_0 = q_0 \land r_n \in F \land (p_0, v_0 \alpha_1 v_1 \cdots \alpha_n v_n) \vdash_D^* (r_0, \alpha_1 v_1 \cdots \alpha_n v_n) \vdash_D (p_1, v_1 \cdots \alpha_n v_n) \vdash_D^* \cdots \vdash_D^* (r_n, \varepsilon)`, justification: 'correspondence of D and N' },
        { formula: String.raw`\iff \exists v_0, \dots, v_n \in c^* \exists q_f \in F : (q_0, v_0 \alpha_1 v_1 \cdots \alpha_n v_n) \vdash_D^* (q_f, \varepsilon)`, justification: 'property of ⊢*_D and ⊢_D' },
        { formula: String.raw`\iff \exists v_0, \dots, v_n \in c^* : v_0 \alpha_1 v_1 \cdots \alpha_n v_n \in \mathcal{L}(D)`, justification: 'def. of L(D)' },
        { formula: String.raw`\iff \exists v_0, \dots, v_n \in c^* : v_0 \alpha_1 v_1 \cdots \alpha_n v_n \in L`, justification: 'choice of D' },
        { formula: String.raw`\iff \alpha_1 \cdots \alpha_n \in \mathit{elim}_c(L)`, justification: 'def. of elim_c(L)' },
      ],
      styleShiftNotes: [
        'Generalizes from Σ = {a, b, c} to any alphabet Σ containing c (matching Bundle 1 Ex. 6).',
        'Replaces the informal ellipsis expansion α_1 ⋯ α_n with a rigorous auxiliary structural-induction lemma plus clean ⊆ and ⊇ prose.',
      ],
    },
  },
];
