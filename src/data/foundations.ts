import { Exercise } from './types';

export const FOUNDATIONS_EXERCISES: Exercise[] = [
  {
    id: 'complement',
    title: 'Complement',
    aliases: ['\\overline{L}', '\\Sigma^* \\setminus L'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Lecture 1 Handout (Slides 24–25)', file: 'handout1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Given a language $L \subseteq \Sigma^*$, its complement $\overline{L}$ is defined as the set of all words over $\Sigma$ that do not belong to $L$. Prove that if $L$ is regular, then $\overline{L}$ is regular.`,
    formalDefinition: String.raw`\overline{L} = \Sigma^* \setminus L = \{ w \in \Sigma^* \mid w \notin L \}`,
    workedExample: {
      input: String.raw`\Sigma = \{a, b\},\; L = \{ w \in \Sigma^* \mid w \text{ contains substring } aba \}`,
      output: String.raw`\overline{L} = \{ w \in \Sigma^* \mid w \text{ does not contain substring } aba \}`,
      explanation: String.raw`Every word accepted by the DFA for $L$ is rejected by the swapped DFA, and vice versa (e.g., $\varepsilon, ab, bba \in \overline{L}$ while $aba, babab \notin \overline{L}$).`,
    },
    hint: String.raw`Because a DFA is deterministic and total, every word $w \in \Sigma^*$ reaches a unique state. What happens if you invert the set of accepting states?`,
    intuition: String.raw`Given a DFA $D$ for $L$, every word $w$ has a unique computation from $q_0$ to some state $q$. Switching the final and non-final states (setting $F' = Q \setminus F$) flips acceptance for every word. Note that this trick only works directly on a **DFA**, not an NFA!`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose that $L$ is regular. Choose a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = L$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = Q \setminus F`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ (unchanged from } D\text{)}` },
      ],
      notes: String.raw`Determinism is essential: for every $w \in \Sigma^*$ there is a unique state $q \in Q$ such that $(q_0, w) \vdash_D^* (q, \varepsilon)$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists a final state $q_f \in F'$ such that $(q_0, w) \vdash_{D'}^* (q_f, \varepsilon)$. By definition of $F'$, we know that $q_f \in Q \setminus F$, hence $q_f \notin F$. Since $D'$ has the same states and transition function as $D$, we also have $(q_0, w) \vdash_D^* (q_f, \varepsilon)$. Because $q_f \notin F$, this computation is not accepting in $D$. Moreover, since $D$ is deterministic, there is no other computation on $w$ that can accept it; thus by definition of $\mathcal{L}$, $w \notin \mathcal{L}(D) = L$, and hence by definition of complement, $w \in \overline{L}$.`,
      supersetProof: String.raw`Let $w \in \overline{L}$. By definition of complement, $w \notin L$. By determinism of $D$, let $q \in Q$ be the unique state such that $(q_0, w) \vdash_D^* (q, \varepsilon)$. Since $w \notin L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ we have $q \notin F$, and therefore by definition of $F'$, $q \in Q \setminus F = F'$. Since $D'$ has the same states and transition function as $D$, we also have $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$. Thus by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since $D'$ is a DFA that accepts $\overline{L}$, we have shown that $\overline{L}$ is regular.`,
    },
  },
  {
    id: 'intersection',
    title: 'Intersection',
    aliases: ['A \\cap B', 'Product Construction'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['product'],
    sources: [
      { label: 'Lecture 1 Handout (Slides 27–29)', file: 'handout1.pdf', year: '2026' },
      { label: 'Exercise Sheet 1, Ex. 7', file: 'exercises/Exercises/exercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that if languages $A$ and $B$ over $\Sigma$ are regular, then their intersection $A \cap B$ is regular. (Construction given in Lecture 1; language equivalence proof asked in Exercise Sheet 1, Ex. 7.)`,
    formalDefinition: String.raw`A \cap B = \{ w \in \Sigma^* \mid w \in A \land w \in B \}`,
    workedExample: {
      input: String.raw`A = \{ w \in \{a,b\}^* \mid \#_a(w) \text{ is even} \},\; B = \{ w \in \{a,b\}^* \mid |w| \text{ is odd} \}`,
      output: String.raw`A \cap B = \{ w \in \{a,b\}^* \mid \#_a(w) \text{ is even and } |w| \text{ is odd} \}`,
      explanation: String.raw`Words like $b, aab, bbb$ are accepted in both $D_A$ and $D_B$, whereas $a$ (odd $\#_a$) and $aa$ (even length) fail one component.`,
    },
    hint: String.raw`Use a product DFA whose states are pairs $\langle p, q \rangle \in P \times Q$ to simulate $D_A$ and $D_B$ in parallel on the same input word.`,
    intuition: String.raw`Run $D_A$ and $D_B$ simultaneously: each state $\langle p, q \rangle$ remembers the current state $p$ of $D_A$ and the current state $q$ of $D_B$. On symbol $a$, update both components in lockstep. Accept iff both components end in accepting states.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose that languages $A$ and $B$ over $\Sigma$ are regular. Pick DFAs $D_A = (P, \Sigma, \delta_A, p_A, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_B, F_B)$ such that $\mathcal{L}(D_A) = A$ and $\mathcal{L}(D_B) = B$.`,
      tupleDefinition: String.raw`D = (P \times Q, \Sigma, \delta, \langle p_A, q_B \rangle, F_A \times F_B)`,
      transitions: [
        { lhs: String.raw`\delta(\langle p, q \rangle, a)`, rhs: String.raw`\langle \delta_A(p, a), \delta_B(q, a) \rangle`, condition: String.raw`\text{for all } p \in P,\; q \in Q,\; a \in \Sigma` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$, all $p, p' \in P$, and all $q, q' \in Q$: $(\langle p, q \rangle, w) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$ if, and only if, $(p, w) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, w) \vdash_{D_B}^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$.

**Base case** ($w = \varepsilon$): Since $D$, $D_A$, and $D_B$ are DFAs (no $\varepsilon$-transitions), $(\langle p, q \rangle, \varepsilon) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$ holds iff $\langle p, q \rangle = \langle p', q' \rangle$, which holds iff $p = p'$ and $q = q'$, i.e., $(p, \varepsilon) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, \varepsilon) \vdash_{D_B}^* (q', \varepsilon)$.

**Induction step**: Let $a \in \Sigma$ and $v \in \Sigma^*$, and assume the claim holds for $v$ (IH).
- $\Rightarrow$: Suppose $(\langle p, q \rangle, av) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$. By definition of $\delta$, the first step is $(\langle p, q \rangle, av) \vdash_D (\langle \delta_A(p, a), \delta_B(q, a) \rangle, v) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$. By IH, $(\delta_A(p, a), v) \vdash_{D_A}^* (p', \varepsilon)$ and $(\delta_B(q, a), v) \vdash_{D_B}^* (q', \varepsilon)$. Prepending the $a$-step in each DFA yields $(p, av) \vdash_{D_A} (\delta_A(p, a), v) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, av) \vdash_{D_B} (\delta_B(q, a), v) \vdash_{D_B}^* (q', \varepsilon)$.
- $\Leftarrow$: Suppose $(p, av) \vdash_{D_A}^* (p', \varepsilon)$ and $(q, av) \vdash_{D_B}^* (q', \varepsilon)$. Expanding the first step of each gives $(\delta_A(p, a), v) \vdash_{D_A}^* (p', \varepsilon)$ and $(\delta_B(q, a), v) \vdash_{D_B}^* (q', \varepsilon)$. By IH, $(\langle \delta_A(p, a), \delta_B(q, a) \rangle, v) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$. By definition of $\delta$, $(\langle p, q \rangle, av) \vdash_D (\langle \delta_A(p, a), \delta_B(q, a) \rangle, v) \vdash_D^* (\langle p', q' \rangle, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(\langle p_A, q_B \rangle, w) \vdash_D^* (\langle p_f, q_f \rangle, \varepsilon)$. By definition of $\delta$ (and the auxiliary property, since $D$ simulates $D_A$ and $D_B$ in parallel), it follows that $(p_A, w) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_B, w) \vdash_{D_B}^* (q_f, \varepsilon)$. Because $p_f \in F_A$ and $q_f \in F_B$, by definition of $\mathcal{L}$ we obtain $w \in \mathcal{L}(D_A) = A$ and $w \in \mathcal{L}(D_B) = B$. Hence by definition of intersection, $w \in A \cap B$ as required.`,
      supersetProof: String.raw`Let $w \in A \cap B$. By definition of intersection, $w \in A = \mathcal{L}(D_A)$ and $w \in B = \mathcal{L}(D_B)$. By definition of $\mathcal{L}$, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(p_A, w) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_B, w) \vdash_{D_B}^* (q_f, \varepsilon)$. By definition of $\delta$ (and the auxiliary property), running $D_A$ and $D_B$ in parallel yields $(\langle p_A, q_B \rangle, w) \vdash_D^* (\langle p_f, q_f \rangle, \varepsilon)$. Since $\langle p_f, q_f \rangle \in F_A \times F_B$, by definition of $\mathcal{L}$ we have $w \in \mathcal{L}(D)$ as needed.`,
      conclusion: String.raw`Since $D$ is a DFA that accepts $A \cap B$, it follows that $A \cap B$ is regular.`,
    },
  },
  {
    id: 'reversal',
    title: 'Reversal',
    aliases: ['L^R'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['reversal', 'new-start-final'],
    sources: [
      { label: 'Lecture 2 Handout (Slides 24–28)', file: 'handout2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that if a language $L \subseteq \Sigma^*$ is regular, then its reversal $L^R$ is also regular.`,
    formalDefinition: String.raw`L^R = \{ w^R \mid w \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ba^k \mid k \text{ is not a multiple of } 3 \}`,
      output: String.raw`L^R = \{ a^k b \mid k \text{ is not a multiple of } 3 \}`,
      explanation: String.raw`Each word in $L$ is read backwards: e.g., $ba \in L \implies ab \in L^R$, $baa \in L \implies aab \in L^R$, while $baaa \notin L \implies aaab \notin L^R$.`,
    },
    hint: String.raw`Reverse every transition of $D$, make $q_0$ the sole final state, and add a fresh initial state $q_0'$ with $\varepsilon$-transitions to all old final states $F$.`,
    intuition: String.raw`An NFA can recognize $L^R$ by running a DFA $D$ for $L$ backwards: start at a fresh initial state $q_0'$, nondeterministically $\varepsilon$-jump into any accepting state of $D$, follow the reversed transitions of $D$, and accept upon reaching $D$'s original initial state $q_0$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $L$ is regular. Assume that DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', \{q_0\}) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`F`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{ q' \in Q \mid \delta(q', a) = q \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
      ],
      notes: String.raw`Even if $D$ is deterministic, reversing transitions can create multiple or zero outgoing $a$-transitions from a state, and $D$ may have multiple final states, so $N$ is genuinely an NFA.`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $q, q' \in Q$: $(q', w) \vdash_N^* (q, \varepsilon)$ if, and only if, $(q, w^R) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$.

**Base case** ($w = \varepsilon$): Let $q, q' \in Q$. If $(q', \varepsilon) \vdash_N^* (q, \varepsilon)$, then $q' = q$ because $N$ has no $\varepsilon$-transitions on states in $Q$; hence $(q, \varepsilon^R) = (q, \varepsilon) \vdash_D^* (q', \varepsilon)$ by reflexivity. Conversely, if $(q, \varepsilon^R) \vdash_D^* (q', \varepsilon)$, then $q = q'$ because $D$ is a DFA, so $(q', \varepsilon) \vdash_N^* (q, \varepsilon)$ by reflexivity.

**Induction step**: Let $a \in \Sigma$ and $v \in \Sigma^*$, and suppose that for all $q, q' \in Q$, $(q', v) \vdash_N^* (q, \varepsilon) \iff (q, v^R) \vdash_D^* (q', \varepsilon)$ (IH). Let $q_1, q_2 \in Q$. We show $(q_1, av) \vdash_N^* (q_2, \varepsilon) \iff (q_2, (av)^R) \vdash_D^* (q_1, \varepsilon)$.
- $\Rightarrow$: Suppose $(q_1, av) \vdash_N^* (q_2, \varepsilon)$. Since $N$ has no $\varepsilon$-transitions on $Q$, there exists $q \in Q$ with $(q_1, a) \vdash_N (q, \varepsilon)$ and $(q, v) \vdash_N^* (q_2, \varepsilon)$. By IH, $(q_2, v^R) \vdash_D^* (q, \varepsilon)$, and by definition of $\delta'$, $(q, a) \vdash_D (q_1, \varepsilon)$. Since $(av)^R = v^R a$, putting these together gives $(q_2, (av)^R) = (q_2, v^R a) \vdash_D^* (q, a) \vdash_D (q_1, \varepsilon)$.
- $\Leftarrow$: Suppose $(q_2, (av)^R) \vdash_D^* (q_1, \varepsilon)$. Since $(av)^R = v^R a$, computation expansion gives $q \in Q$ with $(q_2, v^R a) \vdash_D^* (q, a) \vdash_D (q_1, \varepsilon)$. By IH, $(q, v) \vdash_N^* (q_2, \varepsilon)$, and by definition of $\delta'$, $(q_1, a) \vdash_N (q, \varepsilon)$. Combining these yields $(q_1, av) \vdash_N (q, v) \vdash_N^* (q_2, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, since $q_0$ is the only accepting state of $N$, we have $(q_0', w) \vdash_N^* (q_0, \varepsilon)$. Since $q_0' \neq q_0$, by the structure of $N$ this computation takes at least one step, and by definition of $\delta'$ its first step must be an $\varepsilon$-transition into some $q \in F$. More formally, there exists $q \in F$ such that $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_0, \varepsilon)$. By the auxiliary property, from $(q, w) \vdash_N^* (q_0, \varepsilon)$ it follows that $(q_0, w^R) \vdash_D^* (q, \varepsilon)$. Since $q \in F$, by definition of $\mathcal{L}$ we have $w^R \in \mathcal{L}(D) = L$, and therefore by definition of $L^R$, $w = (w^R)^R \in L^R$.`,
      supersetProof: String.raw`Let $w \in L^R$. By definition of $L^R$, we have $w^R \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, w^R) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary property, it follows that $(q_f, w) \vdash_N^* (q_0, \varepsilon)$. Since $q_f \in F$, by definition of $\delta'$ we also have $q_f \in \delta'(q_0', \varepsilon)$, so $(q_0', w) \vdash_N (q_f, w)$. Putting these together by properties of $\vdash_N^*$ yields $(q_0', w) \vdash_N (q_f, w) \vdash_N^* (q_0, \varepsilon)$ with $q_0 \in F'$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as required.`,
      conclusion: String.raw`Since NFA $N$ recognizes $L^R$, it follows that $L^R$ is regular.`,
    },
  },
  {
    id: 'union',
    title: 'Union',
    aliases: ['A \\cup B'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Lecture 3 Handout (Slides 3–5)', file: 'handout3.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that if languages $A$ and $B$ over $\Sigma$ are regular, then their union $A \cup B$ is regular.`,
    formalDefinition: String.raw`A \cup B = \{ w \in \Sigma^* \mid w \in A \lor w \in B \}`,
    workedExample: {
      input: String.raw`A = \{ a^n \mid n \text{ is even} \},\; B = \{ w \in \{a,b\}^* \mid w \text{ ends in } b \}`,
      output: String.raw`A \cup B = \{ \varepsilon, b, aa, ab, bb, aab, \dots \}`,
      explanation: String.raw`A word belongs to $A \cup B$ if it is accepted by either $D_A$ or $D_B$ (or both).`,
    },
    hint: String.raw`Take the disjoint union of $D_A$ and $D_B$ (assuming WLOG $Q_A \cap Q_B = \emptyset$) and add a fresh start state $q_0$ with $\varepsilon$-transitions to both $q_A$ and $q_B$.`,
    intuition: String.raw`The NFA starts at a fresh state $q_0$ and immediately uses an $\varepsilon$-transition to guess whether the input belongs to $A$ (entering $D_A$) or to $B$ (entering $D_B$). Because $Q_A$ and $Q_B$ are disjoint, once it enters one sub-automaton it never crosses into the other.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $A$ and $B$ are regular. Pick DFAs $D_A = (Q_A, \Sigma, \delta_A, q_A, F_A)$ and $D_B = (Q_B, \Sigma, \delta_B, q_B, F_B)$ that recognize $A$ and $B$, respectively. Without loss of generality, assume $Q_A \cap Q_B = \emptyset$.`,
      tupleDefinition: String.raw`N = (Q_A \cup Q_B \cup \{q_0\}, \Sigma, \delta, q_0, F_A \cup F_B) \quad \text{where } q_0 \notin Q_A \cup Q_B \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta(q_0, \varepsilon)`, rhs: String.raw`\{q_A, q_B\}`, condition: String.raw`` },
        { lhs: String.raw`\delta(q_0, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_A(q, a)\}`, condition: String.raw`\text{for all } q \in Q_A,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_B(q, a)\}`, condition: String.raw`\text{for all } q \in Q_B,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q_A \cup Q_B` },
      ],
      notes: String.raw`Explicitly stating $Q_A \cap Q_B = \emptyset$ is crucial: otherwise $\delta(q, a)$ would not be a well-defined function on overlapping states.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F_A \cup F_B$ such that $(q_0, w) \vdash_N^* (q_f, \varepsilon)$. Since $q_0 \notin F_A \cup F_B$, by the structure of $N$ and definition of $\delta$, this computation must start with an $\varepsilon$-transition to $q_A$ or to $q_B$. More formally, $(q_0, w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q = q_A$ or $q = q_B$. We distinguish two cases:
- If $q = q_A$, then since $Q_A \cap Q_B = \emptyset$ and by definition of $\delta$ there are no transitions from $Q_A$ to $Q_B$, the remainder of the computation only visits states of $D_A$, hence $q_f \in F_A$. Since $N$ inherits the transitions of $D_A$ on $Q_A$, from $(q_A, w) \vdash_N^* (q_f, \varepsilon)$ it follows that $(q_A, w) \vdash_{D_A}^* (q_f, \varepsilon)$. Hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_A) = A$, and therefore by definition of union, $w \in A \cup B$.
- If $q = q_B$, then symmetrically the computation only visits states of $D_B$, hence $q_f \in F_B$. Since $N$ inherits the transitions of $D_B$ on $Q_B$, we have $(q_B, w) \vdash_{D_B}^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_B) = B$, and therefore by definition of union, $w \in A \cup B$.

In both cases we have $w \in A \cup B$ as needed.`,
      supersetProof: String.raw`Let $w \in A \cup B$. By definition of union, we distinguish two cases:
- If $w \in A = \mathcal{L}(D_A)$, then by definition of $\mathcal{L}$ there exists $q_f \in F_A$ such that $(q_A, w) \vdash_{D_A}^* (q_f, \varepsilon)$. By definition of $\delta$, we have $(q_0, w) \vdash_N (q_A, w)$, and since $N$ inherits the transitions of $D_A$ on $Q_A$, we have $(q_A, w) \vdash_N^* (q_f, \varepsilon)$. By properties of $\vdash_N^*$, $w$ is accepted by $N$ through $(q_0, w) \vdash_N (q_A, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F_A \cup F_B$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.
- If $w \in B = \mathcal{L}(D_B)$, then by definition of $\mathcal{L}$ there exists $q_f \in F_B$ such that $(q_B, w) \vdash_{D_B}^* (q_f, \varepsilon)$. By definition of $\delta$ and since $N$ inherits the transitions of $D_B$ on $Q_B$, we have $(q_0, w) \vdash_N (q_B, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F_A \cup F_B$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.

In both cases $w \in \mathcal{L}(N)$ as required.`,
      conclusion: String.raw`Since $A \cup B$ is recognized by an NFA, it follows that $A \cup B$ is regular.`,
    },
  },
  {
    id: 'concatenation',
    title: 'Concatenation',
    aliases: ['A \\circ B', 'AB'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Lecture 3 Handout (Slides 6–9)', file: 'handout3.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that if languages $A$ and $B$ over $\Sigma$ are regular, then their concatenation $A \circ B$ is regular.`,
    formalDefinition: String.raw`A \circ B = \{ w_1 w_2 \mid w_1 \in A \land w_2 \in B \}`,
    workedExample: {
      input: String.raw`A = \{ab, bc\},\; B = \{aa, cc\}`,
      output: String.raw`A \circ B = \{abaa, abcc, bcaa, bccc\}`,
      explanation: String.raw`Every word in $A \circ B$ is obtained by gluing a word from $A$ in front of a word from $B$.`,
    },
    hint: String.raw`Take the disjoint union $Q_A \cup Q_B$, start at $q_A$, accept in $F_B$, and add $\varepsilon$-transitions from every accepting state in $F_A$ to $q_B$.`,
    intuition: String.raw`Start in $D_A$ to read the first part $u \in A$. Whenever $D_A$ reaches an accepting state $q \in F_A$, nondeterministically allow an $\varepsilon$-jump into the initial state $q_B$ of $D_B$ to read the remaining part $v \in B$, accepting only in $F_B$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $A$ and $B$ are regular. Pick DFAs $D_A = (Q_A, \Sigma, \delta_A, q_A, F_A)$ and $D_B = (Q_B, \Sigma, \delta_B, q_B, F_B)$ that recognize $A$ and $B$, respectively. Without loss of generality, assume $Q_A \cap Q_B = \emptyset$.`,
      tupleDefinition: String.raw`N = (Q_A \cup Q_B, \Sigma, \delta, q_A, F_B)`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_A(q, a)\}`, condition: String.raw`\text{for all } q \in Q_A,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\{q_B\}`, condition: String.raw`\text{for all } q \in F_A` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q_A \setminus F_A` },
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\{\delta_B(q, a)\}`, condition: String.raw`\text{for all } q \in Q_B,\; a \in \Sigma` },
        { lhs: String.raw`\delta(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q_B` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F_B$ such that $(q_A, w) \vdash_N^* (q_f, \varepsilon)$. Since $q_A \in Q_A$, $q_f \in Q_B$, and $Q_A \cap Q_B = \emptyset$, by the structure of $N$ this computation splits into two subcomputations separated by a single $\varepsilon$-transition from $Q_A$ to $q_B$. More formally, there exist $q \in Q_A$ and $u, v \in \Sigma^*$ such that $w = uv$ and
$$(q_A, uv) \vdash_N^* (q, v) \vdash_N (q_B, v) \vdash_N^* (q_f, \varepsilon).$$
From $(q, v) \vdash_N (q_B, v)$, by definition of $\delta$ we have $q \in F_A$. Moreover, since $N$ inherits the transitions of $D_A$ on $Q_A$ and of $D_B$ on $Q_B$, it follows by properties of $\vdash^*$ (independence of future input) that $(q_A, u) \vdash_{D_A}^* (q, \varepsilon)$ with $q \in F_A$ and $(q_B, v) \vdash_{D_B}^* (q_f, \varepsilon)$ with $q_f \in F_B$. Hence by definition of $\mathcal{L}$, $u \in \mathcal{L}(D_A) = A$ and $v \in \mathcal{L}(D_B) = B$, so by definition of concatenation, $w = uv \in A \circ B$ as needed.`,
      supersetProof: String.raw`Let $w \in A \circ B$. By definition of concatenation, $w = uv$ for some $u \in A$ and $v \in B$. Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$ there exist $q \in F_A$ and $q' \in F_B$ such that $(q_A, u) \vdash_{D_A}^* (q, \varepsilon)$ and $(q_B, v) \vdash_{D_B}^* (q', \varepsilon)$. By definition of $\delta$, since $q \in F_A$, we have $(q, v) \vdash_N (q_B, v)$. Since $N$ inherits the transitions of $D_A$ on $Q_A$ and of $D_B$ on $Q_B$, we also have $(q_A, u) \vdash_N^* (q, \varepsilon)$ and $(q_B, v) \vdash_N^* (q', \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields
$$(q_A, uv) \vdash_N^* (q, v) \vdash_N (q_B, v) \vdash_N^* (q', \varepsilon).$$
Since $q' \in F_B$, by definition of $\mathcal{L}$ it follows that $w = uv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since $A \circ B$ is recognized by an NFA, it follows that $A \circ B$ is regular.`,
    },
  },
  {
    id: 'kleene-star',
    title: 'Kleene Star',
    aliases: ['L^*'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Lecture 3 Handout (Slides 11–13, proof completed)', file: 'handout3.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that if a language $L \subseteq \Sigma^*$ is regular, then its Kleene star $L^*$ is regular. (Construction from Lecture 3 Slide 13; full natural-language proof completed here.)`,
    formalDefinition: String.raw`L^* = \{ w_1 \cdots w_n \mid n \geqslant 0 \land w_1, \dots, w_n \in L \}`,
    workedExample: {
      input: String.raw`L = \{ab, c\}`,
      output: String.raw`L^* = \{ \varepsilon, ab, c, abab, abc, cab, cc, \dots \}`,
      explanation: String.raw`Concatenating zero words gives $\varepsilon \in L^*$; concatenating one or more words from $L$ gives all arbitrary sequences of $ab$ and $c$.`,
    },
    hint: String.raw`Add a fresh initial state $q_0'$ that is also the sole accepting state, $\varepsilon$-jump from $q_0'$ to $q_0$, and $\varepsilon$-jump from every $q \in F$ back to $q_0'$.`,
    intuition: String.raw`A fresh state $q_0'$ acts as both the starting hub and the sole accepting hub. Accepting immediately at $q_0'$ recognizes $\varepsilon$ ($n = 0$). Each excursion $q_0' \xrightarrow{\varepsilon} q_0 \vdash_D^* q_f \xrightarrow{\varepsilon} q_0'$ reads one word from $L$, and looping back to $q_0'$ lets $N$ repeat this zero or more times cleanly without interfering with $q_0$'s incoming transitions in $D$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose that $L$ is regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that recognizes $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', \{q_0'\}) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{q_0\}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\{q_0'\}`, condition: String.raw`\text{for all } q \in F` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q \setminus F` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
      ],
      notes: String.raw`Why not simply make $q_0$ accepting and add $\varepsilon$-transitions from $F$ to $q_0$? Because if $D$ has transitions returning to $q_0$, making $q_0$ accepting could erroneously accept prefixes that are not in $L^*$. Using a fresh state $q_0'$ avoids this pitfall completely.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(q_0', w) \vdash_N^* (q_0', \varepsilon)$. By the structure of $N$ (since by definition of $\delta'$, the only transition leaving $q_0'$ is an $\varepsilon$-transition to $q_0$, and the only transitions entering $q_0'$ are $\varepsilon$-transitions from states in $F$), let $k \geqslant 0$ be the number of times this accepting computation leaves $q_0'$ and subsequently returns to $q_0'$.
- If $k = 0$, the computation takes zero steps (since by definition of $\delta'$, $q_0'$ has no symbol transitions), so $w = \varepsilon$, hence by definition of $L^*$, $w \in L^*$.
- If $k \geqslant 1$, splitting the computation at each intermediate visit to $q_0'$ and applying properties of $\vdash_N^*$ (independence of future input) yields words $w_1, \dots, w_k \in \Sigma^*$ with $w = w_1 \cdots w_k$ and states $q_{f,1}, \dots, q_{f,k} \in F$ such that for every $1 \leqslant i \leqslant k$,
$$(q_0', w_i) \vdash_N (q_0, w_i) \vdash_N^* (q_{f,i}, \varepsilon) \vdash_N (q_0', \varepsilon)$$
where the middle portion $(q_0, w_i) \vdash_N^* (q_{f,i}, \varepsilon)$ stays entirely inside $Q$ without visiting $q_0'$. Since $N$ inherits the transitions of $D$ on $Q$ (and has no $\varepsilon$-transitions within $Q$), it follows that $(q_0, w_i) \vdash_D^* (q_{f,i}, \varepsilon)$ for each $i$. Since $q_{f,i} \in F$, by definition of $\mathcal{L}$ we have $w_i \in \mathcal{L}(D) = L$ for every $1 \leqslant i \leqslant k$.

Hence by definition of $L^*$, $w = w_1 \cdots w_k \in L^*$ as required.`,
      supersetProof: String.raw`Let $w \in L^*$. By definition of $L^*$, there exist $k \geqslant 0$ and words $w_1, \dots, w_k \in L$ such that $w = w_1 \cdots w_k$.
- If $k = 0$, then $w = \varepsilon$, which is immediately accepted by $N$ via the zero-step computation $(q_0', \varepsilon) \vdash_N^* (q_0', \varepsilon)$ since $q_0' \in F'$; hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.
- If $k \geqslant 1$, then since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ for each $1 \leqslant i \leqslant k$ there exists $q_{f,i} \in F$ such that $(q_0, w_i) \vdash_D^* (q_{f,i}, \varepsilon)$. By definition of $\delta'$ (for the $\varepsilon$-transitions from $q_0'$ to $q_0$ and from $q_{f,i} \in F$ back to $q_0'$) and since $N$ inherits the transitions of $D$ on $Q$, each $w_i$ yields a loop from $q_0'$ back to $q_0'$:
$$(q_0', w_i) \vdash_N (q_0, w_i) \vdash_N^* (q_{f,i}, \varepsilon) \vdash_N (q_0', \varepsilon).$$
By properties of $\vdash_N^*$ (independence of future input and transitivity), chaining these $k$ subcomputations together yields
$$(q_0', w_1 w_2 \cdots w_k) \vdash_N^* (q_0', w_2 \cdots w_k) \vdash_N^* \cdots \vdash_N^* (q_0', \varepsilon).$$

Since $q_0' \in F'$, by definition of $\mathcal{L}$ we have $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since $L^*$ is recognized by an NFA, it follows that $L^*$ is regular.`,
    },
  },
  {
    id: 'kleene-plus',
    title: 'Kleene Plus',
    aliases: ['L^+'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Collected Exam-Level Questions, Q10', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`Suppose the regular language $L$ over alphabet $\Sigma$ is accepted by a DFA $D = (Q, \Sigma, \delta, q_0, F)$. Prove that $L^+$ is a regular language as well by constructing a DFA or NFA accepting $L^+$.`,
    formalDefinition: String.raw`L^+ = \{ w_1 \cdots w_n \mid n \geqslant 1,\; w_1, \dots, w_n \in L \}`,
    workedExample: {
      input: String.raw`L = \{a, bb\}`,
      output: String.raw`L^+ = \{ a, bb, aa, abb, bba, bbbb, \dots \}`,
      explanation: String.raw`Unlike $L^*$, at least one word from $L$ must be chosen, so $\varepsilon \notin L^+$ whenever $\varepsilon \notin L$ (while if $\varepsilon \in L$, then $\varepsilon \in L^+$ as well).`,
    },
    hint: String.raw`Keep the states, initial state, and final states of $D$, and simply add an $\varepsilon$-transition from every accepting state $q \in F$ back to $q_0$.`,
    intuition: String.raw`Unlike Kleene Star, we do **not** want to force $\varepsilon$ to be accepted unless $\varepsilon \in L$ (i.e., $q_0 \in F$). Keeping $q_0$ as the initial state and $F$ as the final states guarantees that the automaton must complete at least one accepting run of $D$ before reaching $F$; from any $q_f \in F$, an $\varepsilon$-transition back to $q_0$ lets it optionally read another word from $L$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = (Q, \Sigma, \delta', q_0, F)`,
      transitions: [
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\{q_0\}`, condition: String.raw`\text{for all } q \in F` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q \setminus F` },
      ],
      notes: String.raw`Notice this handles both $\varepsilon \in L$ (where $q_0 \in F$, so $\varepsilon$ is accepted in $0$ steps) and $\varepsilon \notin L$ (where $q_0 \notin F$, so $\varepsilon$ cannot reach $F$ without reading at least one symbol) seamlessly!`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, w) \vdash_N^* (q_f, \varepsilon)$. Let $m \geqslant 0$ be the number of $\varepsilon$-transitions taken during this accepting computation. By the structure of $N$ (since by definition of $\delta'$, every $\varepsilon$-transition in $N$ starts at a state in $F$ and jumps to $q_0$), splitting the computation at each of these $m$ $\varepsilon$-transitions yields $k = m + 1 \geqslant 1$ words $w_1, \dots, w_k \in \Sigma^*$ with $w = w_1 \cdots w_k$ and states $q_{f,1}, \dots, q_{f,k} \in F$ (with $q_{f,k} = q_f$) such that
$$(q_0, w_1 \cdots w_k) \vdash_N^* (q_{f,1}, w_2 \cdots w_k) \vdash_N (q_0, w_2 \cdots w_k) \vdash_N^* \cdots \vdash_N (q_0, w_k) \vdash_N^* (q_{f,k}, \varepsilon),$$
where each block uses no $\varepsilon$-transitions. By properties of $\vdash_N^*$ (independence of future input), we obtain $(q_0, w_i) \vdash_N^* (q_{f,i}, \varepsilon)$ without $\varepsilon$-transitions for every $1 \leqslant i \leqslant k$. Since $N$ inherits the symbol transitions of $D$, it follows that $(q_0, w_i) \vdash_D^* (q_{f,i}, \varepsilon)$ for all $1 \leqslant i \leqslant k$. Because each $q_{f,i} \in F$, by definition of $\mathcal{L}$ we have $w_i \in \mathcal{L}(D) = L$ for every $1 \leqslant i \leqslant k$. With $k \geqslant 1$, by definition of $L^+$ we conclude that $w = w_1 \cdots w_k \in L^+$ as required.`,
      supersetProof: String.raw`Let $w \in L^+$. By definition of $L^+$, there exist $k \geqslant 1$ and words $w_1, \dots, w_k \in L$ such that $w = w_1 \cdots w_k$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ for each $1 \leqslant i \leqslant k$ there exists $q_{f,i} \in F$ such that $(q_0, w_i) \vdash_D^* (q_{f,i}, \varepsilon)$. Since $N$ inherits all symbol transitions of $D$, we have $(q_0, w_i) \vdash_N^* (q_{f,i}, \varepsilon)$ for each $i$, and by definition of $\delta'$, since $q_{f,i} \in F$, we have $(q_{f,i}, \varepsilon) \vdash_N (q_0, \varepsilon)$ for $1 \leqslant i < k$. By properties of $\vdash_N^*$ (independence of future input and transitivity), chaining these computations yields
$$(q_0, w_1 \cdots w_k) \vdash_N^* (q_{f,1}, w_2 \cdots w_k) \vdash_N (q_0, w_2 \cdots w_k) \vdash_N^* \cdots \vdash_N (q_0, w_k) \vdash_N^* (q_{f,k}, \varepsilon).$$
Since $q_{f,k} \in F$, by definition of $\mathcal{L}$ we conclude that $w = w_1 \cdots w_k \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $L^+$, it follows that $L^+$ is a regular language.`,
    },
  },
  {
    id: 'union-intersect-ternary',
    title: '(A ∪ B) ∩ C',
    aliases: ['Ternary Boolean Product'],
    category: 'foundations',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['product'],
    sources: [
      { label: 'Exemplary Exam 2022, Q1', file: 'automatay3/midterm1/exam-2022-examplary.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`Given regular languages $A, B, C \subseteq \Sigma^*$ accepted by DFAs $D_i = (Q_i, \Sigma, \delta_i, q_0^i, F_i)$ ($i = 1, 2, 3$), construct a single DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $(A \cup B) \cap C$ and prove that $\mathcal{L}(D) = (A \cup B) \cap C$.`,
    formalDefinition: String.raw`(A \cup B) \cap C = \{ w \in \Sigma^* \mid (w \in A \lor w \in B) \land w \in C \}`,
    workedExample: {
      input: String.raw`A = \{a, ab\},\; B = \{b, ba\},\; C = \{ab, ba, bb\}`,
      output: String.raw`(A \cup B) \cap C = \{ab, ba\}`,
      explanation: String.raw`A word is accepted iff it is accepted by at least one of $D_1, D_2$, and simultaneously accepted by $D_3$.`,
    },
    hint: String.raw`Use a 3-way product DFA with states $\langle q_1, q_2, q_3 \rangle \in Q_1 \times Q_2 \times Q_3$ and choose the accepting subset $F$ to match the Boolean formula $(q_1 \in F_1 \lor q_2 \in F_2) \land q_3 \in F_3$.`,
    intuition: String.raw`Simulate all three DFAs $D_1, D_2, D_3$ in parallel using state triples $\langle q_1, q_2, q_3 \rangle$. Because DFAs process every word deterministically, checking $(w \in A \lor w \in B) \land w \in C$ reduces purely to checking whether the ending triple has $(q_1 \in F_1 \lor q_2 \in F_2) \land q_3 \in F_3$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Let DFAs $D_1 = (Q_1, \Sigma, \delta_1, q_0^1, F_1)$, $D_2 = (Q_2, \Sigma, \delta_2, q_0^2, F_2)$, and $D_3 = (Q_3, \Sigma, \delta_3, q_0^3, F_3)$ accept $A$, $B$, and $C$, respectively.`,
      tupleDefinition: String.raw`D = (Q_1 \times Q_2 \times Q_3,\; \Sigma,\; \delta,\; \langle q_0^1, q_0^2, q_0^3 \rangle,\; F) \quad \text{where } F = ((F_1 \times Q_2) \cup (Q_1 \times F_2)) \times F_3`,
      transitions: [
        { lhs: String.raw`\delta(\langle q_1, q_2, q_3 \rangle, a)`, rhs: String.raw`\langle \delta_1(q_1, a),\; \delta_2(q_2, a),\; \delta_3(q_3, a) \rangle`, condition: String.raw`\text{for all } q_1 \in Q_1,\; q_2 \in Q_2,\; q_3 \in Q_3,\; a \in \Sigma` },
      ],
      notes: String.raw`Equivalently, $F = \{ \langle q_1, q_2, q_3 \rangle \in Q_1 \times Q_2 \times Q_3 \mid (q_1 \in F_1 \lor q_2 \in F_2) \land q_3 \in F_3 \}$.`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $q_i, q_i' \in Q_i$ ($i = 1, 2, 3$): $(\langle q_1, q_2, q_3 \rangle, w) \vdash_D^* (\langle q_1', q_2', q_3' \rangle, \varepsilon)$ iff $(q_i, w) \vdash_{D_i}^* (q_i', \varepsilon)$ for all $i \in \{1, 2, 3\}$.`,
        proof: String.raw`Directly by structural induction on $w$, identical to the two-DFA product lemma: for $w = \varepsilon$, both sides state $q_i = q_i'$ for $i = 1, 2, 3$; for $w = av$, $\delta(\langle q_1, q_2, q_3 \rangle, a)$ updates each coordinate independently via $\delta_1, \delta_2, \delta_3$, and the induction hypothesis completes the remaining suffix $v$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $\langle p_1, p_2, p_3 \rangle \in F$ such that $(\langle q_0^1, q_0^2, q_0^3 \rangle, w) \vdash_D^* (\langle p_1, p_2, p_3 \rangle, \varepsilon)$. By definition of $\delta$ (and the auxiliary lemma, since $D$ simulates $D_1$, $D_2$, and $D_3$ componentwise), we obtain $(q_0^1, w) \vdash_{D_1}^* (p_1, \varepsilon)$, $(q_0^2, w) \vdash_{D_2}^* (p_2, \varepsilon)$, and $(q_0^3, w) \vdash_{D_3}^* (p_3, \varepsilon)$. By definition of $F$, we have $p_3 \in F_3$ (hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_3) = C$) and either $p_1 \in F_1$ (hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_1) = A$) or $p_2 \in F_2$ (hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D_2) = B$). Therefore, by definition of union and intersection, $w \in (A \cup B) \cap C$ as required.`,
      supersetProof: String.raw`Let $w \in (A \cup B) \cap C$. By definition of intersection and union, $w \in C = \mathcal{L}(D_3)$ and either $w \in A = \mathcal{L}(D_1)$ or $w \in B = \mathcal{L}(D_2)$. By determinism of $D_1, D_2, D_3$, let $p_1 \in Q_1$, $p_2 \in Q_2$, and $p_3 \in Q_3$ be the unique states such that $(q_0^i, w) \vdash_{D_i}^* (p_i, \varepsilon)$ for $i = 1, 2, 3$. Since $w \in \mathcal{L}(D_3)$, by definition of $\mathcal{L}$ we have $p_3 \in F_3$. Since $w \in \mathcal{L}(D_1)$ or $w \in \mathcal{L}(D_2)$, by definition of $\mathcal{L}$ we have $p_1 \in F_1$ or $p_2 \in F_2$. Hence by definition of $F$, $\langle p_1, p_2, p_3 \rangle \in F$. By definition of $\delta$ (and the auxiliary lemma), running $D_1, D_2, D_3$ in parallel gives $(\langle q_0^1, q_0^2, q_0^3 \rangle, w) \vdash_D^* (\langle p_1, p_2, p_3 \rangle, \varepsilon)$ with $\langle p_1, p_2, p_3 \rangle \in F$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D)$ as needed.`,
      conclusion: String.raw`Since DFA $D$ recognizes $(A \cup B) \cap C$, it follows that $(A \cup B) \cap C$ is regular.`,
    },
  },
];
