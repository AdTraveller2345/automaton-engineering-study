import { Exercise } from './types';

export const CHALLENGE_EXERCISES: Exercise[] = [
  {
    id: 'rotate',
    title: 'Rotate (Arbitrary Cyclic Shift)',
    aliases: ['\\text{Rotate}(L)', '\\text{Cycle}(L)'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['dual-track', 'multi-copy', 'new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 24 🌶 / Exercise Sheet 2 Ex. 15', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the cyclic shift operation $\text{Rotate}(L)$, which splits any word $uv \in L$ at an arbitrary position and swaps the two halves into $vu$. Prove that the class of regular languages is closed under $\text{Rotate}$.`,
    formalDefinition: String.raw`\text{Rotate}(L) = \{ vu \mid u, v \in \Sigma^* \land uv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc \}`,
      output: String.raw`\text{Rotate}(L) = \{ abc, bca, cab \}`,
      explanation: String.raw`Splitting $abc$ as $(\varepsilon, abc), (a, bc), (ab, c), (abc, \varepsilon)$ yields $abc, bca, cab$.`,
    },
    hint: String.raw`Nondeterministically guess the **split state** $q_s \in Q$ where $D$ is right after reading $u$ (and before reading $v$). Remember $q_s$ in every state! Read $v$ starting from $q_s$ until reaching $F$, then $\varepsilon$-jump to $q_0$ and read $u$ until returning to $q_s$!`,
    intuition: String.raw`To verify $vu \in \text{Rotate}(L)$, we need a state $q_s \in Q$ and $q_f \in F$ such that $(q_0, u) \vdash_D^* (q_s, \varepsilon)$ and $(q_s, v) \vdash_D^* (q_f, \varepsilon)$. Since the input gives us $v$ *first* and $u$ *second*:
- From a fresh start state $q_0'$, guess $q_s \in Q$ and $\varepsilon$-jump to $\langle q_s, q_s, 1 \rangle$ (storing the guessed target $q_s$ in coordinate 1, and running $D$ from $q_s$ in coordinate 2).
- In **copy 1**, read $v$; whenever coordinate 2 hits some $q_f \in F$, allow an $\varepsilon$-jump to $\langle q_s, q_0, 2 \rangle$.
- In **copy 2**, read $u$ starting from $q_0$ and accept iff coordinate 2 lands back on the remembered state $q_s$, i.e., $\langle q_s, q_s, 2 \rangle \in F'$!`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = (\{q_0'\} \cup (Q \times Q \times \{1, 2\}),\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q \times Q \times \{1, 2\} \text{ is fresh and } F' = \{ \langle q_s, q_s, 2 \rangle \mid q_s \in Q \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_s, q_s, 1 \rangle \mid q_s \in Q \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_s, q, 1 \rangle, a)`, rhs: String.raw`\{\langle q_s, \delta(q, a), 1 \rangle\}`, condition: String.raw`\text{for all } q_s, q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_s, q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{\langle q_s, q_0, 2 \rangle\}`, condition: String.raw`\text{for all } q_s \in Q,\; q \in F` },
        { lhs: String.raw`\delta'(\langle q_s, q, 1 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q_s \in Q,\; q \in Q \setminus F` },
        { lhs: String.raw`\delta'(\langle q_s, q, 2 \rangle, a)`, rhs: String.raw`\{\langle q_s, \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q_s, q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_s, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q_s, q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_s \in Q$ such that $(q_0', w) \vdash_N^* (\langle q_s, q_s, 2 \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $q_0' \notin F'$, $q_0'$ has no symbol transitions, the first coordinate $q_s$ never changes after leaving $q_0'$, and copy 1 transitions to copy 2 only via an $\varepsilon$-transition from some $q_f \in F$ to $q_0$), there exist $v, u \in \Sigma^*$ with $w = vu$ and $q_f \in F$ such that
$$(q_0', vu) \vdash_N (\langle q_s, q_s, 1 \rangle, vu) \vdash_N^* (\langle q_s, q_f, 1 \rangle, u) \vdash_N (\langle q_s, q_0, 2 \rangle, u) \vdash_N^* (\langle q_s, q_s, 2 \rangle, \varepsilon).$$
Since $N$ inherits $D$'s transitions in the second coordinate in both copy 1 and copy 2, by properties of $\vdash^*$ (independence of future input) we obtain $(q_s, v) \vdash_D^* (q_f, \varepsilon)$ and $(q_0, u) \vdash_D^* (q_s, \varepsilon)$. Combining these in order by properties of $\vdash_D^*$ (independence of future input and transitivity) gives
$$(q_0, uv) \vdash_D^* (q_s, v) \vdash_D^* (q_f, \varepsilon).$$
Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uv \in \mathcal{L}(D) = L$, and therefore by definition of $\text{Rotate}$, $w = vu \in \text{Rotate}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Rotate}(L)$. By definition of $\text{Rotate}$, there exist $u, v \in \Sigma^*$ such that $w = vu$ and $uv \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundary between $u$ and $v$ yields some state $q_s \in Q$ such that
$$(q_0, uv) \vdash_D^* (q_s, v) \vdash_D^* (q_f, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), we have $(q_0, u) \vdash_D^* (q_s, \varepsilon)$ and $(q_s, v) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$, we have $\langle q_s, q_s, 1 \rangle \in \delta'(q_0', \varepsilon)$ and (since $q_f \in F$) $\langle q_s, q_0, 2 \rangle \in \delta'(\langle q_s, q_f, 1 \rangle, \varepsilon)$. Moreover, since $N$ inherits $D$'s transitions in the second coordinate in copies 1 and 2, we obtain $(\langle q_s, q_s, 1 \rangle, v) \vdash_N^* (\langle q_s, q_f, 1 \rangle, \varepsilon)$ and $(\langle q_s, q_0, 2 \rangle, u) \vdash_N^* (\langle q_s, q_s, 2 \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields the accepting computation
$$(q_0', vu) \vdash_N (\langle q_s, q_s, 1 \rangle, vu) \vdash_N^* (\langle q_s, q_f, 1 \rangle, u) \vdash_N (\langle q_s, q_0, 2 \rangle, u) \vdash_N^* (\langle q_s, q_s, 2 \rangle, \varepsilon).$$
Since $\langle q_s, q_s, 2 \rangle \in F'$, by definition of $\mathcal{L}$ we have $w = vu \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Rotate}(L)$, it follows that $\text{Rotate}(L)$ is a regular language.`,
    },
  },
  {
    id: 'delete-bread',
    title: 'DeleteBread (Sandwiches)',
    aliases: ['\\text{DeleteBread}(L)'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'dual-track'],
    sources: [
      { label: 'Bundle 1 Ex. 31 🌶', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma$ be an alphabet containing the symbol $b$ ("bread"). A *sandwich* is a word of the form $b^i w b^i$ ($i \geqslant 0$) where $w \in (\Sigma \setminus \{b\})^*$ is the filling. Prove that the class of regular languages is closed under $\text{DeleteBread}$, which extracts the fillings of all sandwiches in $L$.`,
    formalDefinition: String.raw`\text{DeleteBread}(L) = \{ w \in (\Sigma \setminus \{b\})^* \mid \exists i \geqslant 0 : b^i w b^i \in L \}`,
    workedExample: {
      input: String.raw`\Sigma = \{a, b, c\},\; L = \{ ac, bab, bbcbb, bbab \}`,
      output: String.raw`\text{DeleteBread}(L) = \{ ac, a, c \}`,
      explanation: String.raw`$ac = b^0(ac)b^0 \to ac$, $bab = b^1(a)b^1 \to a$, $bbcbb = b^2(c)b^2 \to c$; $bbab$ has mismatched bread counts ($2 \neq 1$).`,
    },
    hint: String.raw`It looks non-regular because of $b^i \cdots b^i$, **but $b^i$ is stripped away—the NFA does NOT have to count $i$ on the input!** Instead, precompute the finite set of state pairs $\langle p, q \rangle \in Q \times Q$ bridged by the *same* $i \geqslant 0$: $(q_0, b^i) \vdash_D^* (p, \varepsilon)$ and $(q, b^i) \vdash_D^* (q_f, \varepsilon)$!`,
    intuition: String.raw`For a $b$-free word $w$, we have $b^i w b^i \in L$ iff there exist states $p, q \in Q$, an integer $i \geqslant 0$, and $q_f \in F$ such that $(q_0, b^i) \vdash_D^* (p, \varepsilon)$, $(p, w) \vdash_D^* (q, \varepsilon)$, and $(q, b^i) \vdash_D^* (q_f, \varepsilon)$. Crucially, the existential quantifier $\exists i \geqslant 0$ links only the pair $\langle p, q \rangle \in Q \times Q$, which comes from a **finite** set! So from a fresh start state $q_0'$, $\varepsilon$-jump to any such synchronized pair $\langle p, q \rangle$, simulate $D$ on $w \in (\Sigma \setminus \{b\})^*$ in coordinate 1 while keeping the target $q$ fixed in coordinate 2, and accept at $\langle q, q \rangle$!`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = (\{q_0'\} \cup (Q \times Q),\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q \times Q \text{ is fresh and } F' = \{ \langle q, q \rangle \mid q \in Q \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle p, q \rangle \in Q \times Q \mid \exists i \geqslant 0\; \exists q_f \in F : (q_0, b^i) \vdash_D^* (p, \varepsilon) \land (q, b^i) \vdash_D^* (q_f, \varepsilon) \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle r, q \rangle, a)`, rhs: String.raw`\{\langle \delta(r, a), q \rangle\}`, condition: String.raw`\text{for all } r, q \in Q,\; a \in \Sigma \setminus \{b\}` },
        { lhs: String.raw`\delta'(\langle r, q \rangle, b)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } r, q \in Q` },
        { lhs: String.raw`\delta'(\langle r, q \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } r, q \in Q` },
      ],
      notes: String.raw`Notice that $\delta'(q_0', \varepsilon)$ is a well-defined (even effectively computable, since $i < |Q|^2$ suffices by pigeonhole on $Q \times Q$) subset of the finite set $Q \times Q$!`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q \in Q$ such that $(q_0', w) \vdash_N^* (\langle q, q \rangle, \varepsilon)$. By the structure of $N$ (since $q_0' \notin F'$, by definition of $\delta'$ state $q_0'$ has no symbol transitions, and the second coordinate never changes once inside $Q \times Q$), there exists $p \in Q$ such that
$$(q_0', w) \vdash_N (\langle p, q \rangle, w) \vdash_N^* (\langle q, q \rangle, \varepsilon).$$
From the initial $\varepsilon$-transition, by definition of $\delta'$ there exist $i \geqslant 0$ and $q_f \in F$ such that $(q_0, b^i) \vdash_D^* (p, \varepsilon)$ and $(q, b^i) \vdash_D^* (q_f, \varepsilon)$. Because $\delta'(\langle r, q \rangle, b) = \emptyset$ for all $r, q \in Q$ (by definition of $\delta'$) and $N$ inherits $D$'s transitions on $\Sigma \setminus \{b\}$ in the first coordinate, $(\langle p, q \rangle, w) \vdash_N^* (\langle q, q \rangle, \varepsilon)$ implies that $w \in (\Sigma \setminus \{b\})^*$ and $(p, w) \vdash_D^* (q, \varepsilon)$. Putting these three computations together by properties of $\vdash_D^*$ (independence of future input and transitivity) gives
$$(q_0, b^i w b^i) \vdash_D^* (p, w b^i) \vdash_D^* (q, b^i) \vdash_D^* (q_f, \varepsilon).$$
Since $q_f \in F$, by definition of $\mathcal{L}$ we obtain $b^i w b^i \in \mathcal{L}(D) = L$ with $w \in (\Sigma \setminus \{b\})^*$, so by definition of $\text{DeleteBread}$, $w \in \text{DeleteBread}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{DeleteBread}(L)$. By definition of $\text{DeleteBread}$, $w \in (\Sigma \setminus \{b\})^*$ and there exists $i \geqslant 0$ such that $b^i w b^i \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, b^i w b^i) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundaries of $b^i$, $w$, and $b^i$ yields states $p, q \in Q$ such that
$$(q_0, b^i w b^i) \vdash_D^* (p, w b^i) \vdash_D^* (q, b^i) \vdash_D^* (q_f, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), $(q_0, b^i) \vdash_D^* (p, \varepsilon)$, $(p, w) \vdash_D^* (q, \varepsilon)$, and $(q, b^i) \vdash_D^* (q_f, \varepsilon)$. From the first and third runs (with $q_f \in F$), by definition of $\delta'$ we have $\langle p, q \rangle \in \delta'(q_0', \varepsilon)$, so $(q_0', \varepsilon) \vdash_N (\langle p, q \rangle, \varepsilon)$ by definition of $\vdash_N$. Since $w \in (\Sigma \setminus \{b\})^*$ and $N$ inherits $D$'s transitions on $\Sigma \setminus \{b\}$ in the first coordinate, $(p, w) \vdash_D^* (q, \varepsilon)$ lifts to $(\langle p, q \rangle, w) \vdash_N^* (\langle q, q \rangle, \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields $(q_0', w) \vdash_N (\langle p, q \rangle, w) \vdash_N^* (\langle q, q \rangle, \varepsilon)$ with $\langle q, q \rangle \in F'$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{DeleteBread}(L)$, it follows that $\text{DeleteBread}(L)$ is a regular language.`,
    },
  },
  {
    id: 'cut',
    title: 'Cut',
    aliases: ['\\text{Cut}(L)'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['dual-track', 'multi-copy', 'new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 32 🌶 (Sipser)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the function $\text{Cut}(L)$, which splits a word $uvw \in L$ into three parts and swaps the first two parts into $vuw$ (like cutting a deck of cards near the top). Prove that regular languages are closed under $\text{Cut}$.`,
    formalDefinition: String.raw`\text{Cut}(L) = \{ vuw \mid u, v, w \in \Sigma^* \land uvw \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abc \}`,
      output: String.raw`\text{Cut}(L) = \{ abc, bac, bca, cab \}`,
      explanation: String.raw`Swapping the first two parts of $abc$: $(a, b, c) \to bac$, $(a, bc, \varepsilon) \to bca$, $(ab, c, \varepsilon) \to cab$, plus trivial swaps giving $abc$.`,
    },
    hint: String.raw`Generalize $\text{Rotate}(L)$! Guess **two** split states $q_1, q_2 \in Q$ where $(q_0, u) \vdash_D^* (q_1, \varepsilon)$ and $(q_1, v) \vdash_D^* (q_2, \varepsilon)$. Phase 1 reads $v$ from $q_1$ to $q_2$; phase 2 reads $u$ from $q_0$ to $q_1$; phase 3 jumps to $q_2 \in Q$ and reads $w$ into $F$!`,
    intuition: String.raw`To check $vuw \in \text{Cut}(L)$, we need states $q_1, q_2 \in Q$ and $q_f \in F$ with $(q_0, u) \vdash_D^* (q_1, \varepsilon)$, $(q_1, v) \vdash_D^* (q_2, \varepsilon)$, and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. Since the input arrives in the order $v$, then $u$, then $w$:
- From a fresh initial state $q_0'$, nondeterministically guess both $q_1, q_2 \in Q$ and $\varepsilon$-jump to $\langle q_1, q_2, q_1, 1 \rangle$.
- **Phase 1**: simulate $D$ on $v$ from $q_1$; upon hitting $q_2$ (state $\langle q_1, q_2, q_2, 1 \rangle$), $\varepsilon$-jump to $\langle q_1, q_2, q_0, 2 \rangle$.
- **Phase 2**: simulate $D$ on $u$ from $q_0$; upon hitting $q_1$ (state $\langle q_1, q_2, q_1, 2 \rangle$), $\varepsilon$-jump to $q_2 \in Q$ (Phase 3).
- **Phase 3**: simulate $D$ normally on $w$ inside $Q$ and accept in $F$!`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
      tupleDefinition: String.raw`N = (Q', \Sigma, \delta', q_0', F) \quad \text{where } Q' = \{q_0'\} \cup (Q \times Q \times Q \times \{1, 2\}) \cup Q \text{ (disjoint union with fresh } q_0'\text{)}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_1, q_2, q_1, 1 \rangle \mid q_1, q_2 \in Q \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 1 \rangle, a)`, rhs: String.raw`\{\langle q_1, q_2, \delta(q, a), 1 \rangle\}`, condition: String.raw`\text{for all } q_1, q_2, q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 1 \rangle, \varepsilon)`, rhs: String.raw`\{\langle q_1, q_2, q_0, 2 \rangle\}`, condition: String.raw`\text{for all } q_1, q_2, q \in Q \text{ if } q = q_2` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 1 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q_1, q_2, q \in Q \text{ if } q \neq q_2` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 2 \rangle, a)`, rhs: String.raw`\{\langle q_1, q_2, \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q_1, q_2, q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\{q_2\}`, condition: String.raw`\text{for all } q_1, q_2, q \in Q \text{ if } q = q_1` },
        { lhs: String.raw`\delta'(\langle q_1, q_2, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q_1, q_2, q \in Q \text{ if } q \neq q_1` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $z \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0', z) \vdash_N^* (q_f, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (strictly staged phases $q_0' \to \text{phase } 1 \to \text{phase } 2 \to Q$ separated by single $\varepsilon$-transitions, with $q_1, q_2$ held constant throughout phases 1 and 2), there exist $v, u, w \in \Sigma^*$ with $z = vuw$ and states $q_1, q_2 \in Q$ such that
$$(q_0', vuw) \vdash_N (\langle q_1, q_2, q_1, 1 \rangle, vuw) \vdash_N^* (\langle q_1, q_2, q_2, 1 \rangle, uw) \vdash_N (\langle q_1, q_2, q_0, 2 \rangle, uw) \vdash_N^* (\langle q_1, q_2, q_1, 2 \rangle, w) \vdash_N (q_2, w) \vdash_N^* (q_f, \varepsilon).$$
Since $N$ inherits $D$'s transitions in the simulated state component across all three phases, by properties of $\vdash^*$ (independence of future input) we obtain $(q_1, v) \vdash_D^* (q_2, \varepsilon)$, $(q_0, u) \vdash_D^* (q_1, \varepsilon)$, and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. Putting these together in the order $u, v, w$ by properties of $\vdash_D^*$ (independence of future input and transitivity) gives
$$(q_0, uvw) \vdash_D^* (q_1, vw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon).$$
Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uvw \in \mathcal{L}(D) = L$, and hence by definition of $\text{Cut}$, $z = vuw \in \text{Cut}(L)$ as required.`,
      supersetProof: String.raw`Let $z \in \text{Cut}(L)$. By definition of $\text{Cut}$, there exist $u, v, w \in \Sigma^*$ such that $z = vuw$ and $uvw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uvw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundaries of $u, v, w$ yields states $q_1, q_2 \in Q$ such that
$$(q_0, uvw) \vdash_D^* (q_1, vw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon).$$
By properties of $\vdash_D^*$ (independence of future input), we have $(q_0, u) \vdash_D^* (q_1, \varepsilon)$, $(q_1, v) \vdash_D^* (q_2, \varepsilon)$, and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$, we have $\langle q_1, q_2, q_1, 1 \rangle \in \delta'(q_0', \varepsilon)$, $\langle q_1, q_2, q_0, 2 \rangle \in \delta'(\langle q_1, q_2, q_2, 1 \rangle, \varepsilon)$, and $q_2 \in \delta'(\langle q_1, q_2, q_1, 2 \rangle, \varepsilon)$. Moreover, since $N$ inherits $D$'s transitions in each phase, we obtain $(\langle q_1, q_2, q_1, 1 \rangle, v) \vdash_N^* (\langle q_1, q_2, q_2, 1 \rangle, \varepsilon)$, $(\langle q_1, q_2, q_0, 2 \rangle, u) \vdash_N^* (\langle q_1, q_2, q_1, 2 \rangle, \varepsilon)$, and $(q_2, w) \vdash_N^* (q_f, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) gives the accepting computation
$$(q_0', vuw) \vdash_N (\langle q_1, q_2, q_1, 1 \rangle, vuw) \vdash_N^* (\langle q_1, q_2, q_2, 1 \rangle, uw) \vdash_N (\langle q_1, q_2, q_0, 2 \rangle, uw) \vdash_N^* (\langle q_1, q_2, q_1, 2 \rangle, w) \vdash_N (q_2, w) \vdash_N^* (q_f, \varepsilon)$$
with $q_f \in F$. Therefore, by definition of $\mathcal{L}$, $z = vuw \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Cut}(L)$, it follows that $\text{Cut}(L)$ is a regular language.`,
    },
  },
  {
    id: 'half',
    title: 'Half (First Half)',
    aliases: ['\\text{Half}(L)'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['dual-track', 'new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 33 🌶 / Exercise Sheet 2 Ex. 14', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Lecture 4 Handout (Slide 24)', file: 'handout4.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Half}(L)$, which takes the first half of every even-length word in $L$. Prove that the class of regular languages is closed under $\text{Half}$.`,
    formalDefinition: String.raw`\text{Half}(L) = \{ u \in \Sigma^* \mid \exists v \in \Sigma^* : |u| = |v| \land uv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, a, ab, abc, abcd, abcde \}`,
      output: String.raw`\text{Half}(L) = \{ \varepsilon, a, ab \}`,
      explanation: String.raw`Even-length words $\varepsilon, ab, abcd$ contribute their first halves $\varepsilon, a, ab$; odd-length words $a, abc, abcde$ contribute nothing.`,
    },
    hint: String.raw`How do you enforce $|u| = |v|$ with finite memory? Guess the midpoint state $q_m \in Q$ upfront, then run **two simulations of $D$ in lockstep**: for every symbol $a$ of $u$ read from $q_0$, simultaneously advance a second copy of $D$ from $q_m$ by *some arbitrary symbol* $b \in \Sigma$!`,
    intuition: String.raw`We need a midpoint state $q_m \in Q$ and a word $v$ with $|v| = |u|$ such that $(q_0, u) \vdash_D^* (q_m, \varepsilon)$ and $(q_m, v) \vdash_D^* (q_f, \varepsilon)$ for some $q_f \in F$. Instead of reading $u$ and $v$ sequentially (which would require counting $|u|$), read $u$ and guess $v$ **simultaneously**, one symbol at a time:
- From $q_0'$, guess $q_m \in Q$ and $\varepsilon$-jump to $\langle q_0, q_m, q_m \rangle$.
- On every input symbol $a \in \Sigma$, track 1 steps via $\delta(p, a)$ (reading $u$), track 2 steps via $\delta(r, b)$ for any $b \in \Sigma$ (guessing $v$), and coordinate 3 keeps $q_m$ fixed!
- Accept at $\langle q_m, q_f, q_m \rangle$ ($q_f \in F$), verifying both that track 1 arrived at $q_m$ and that track 2 arrived in $F$ in the *exact same number of steps*!`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = (\{q_0'\} \cup (Q \times Q \times Q),\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q^3 \text{ is fresh and } F' = \{ \langle q_m, q_f, q_m \rangle \mid q_m \in Q,\; q_f \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_0, q_m, q_m \rangle \mid q_m \in Q \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, r, q_m \rangle, a)`, rhs: String.raw`\{ \langle \delta(p, a), \delta(r, b), q_m \rangle \mid b \in \Sigma \}`, condition: String.raw`\text{for all } p, r, q_m \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, r, q_m \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p, r, q_m \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $u \in \Sigma^*$ and all $p, p', r, r', q_m \in Q$: $(\langle p, r, q_m \rangle, u) \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$ if, and only if, $(p, u) \vdash_D^* (p', \varepsilon)$ and there exists $v \in \Sigma^*$ such that $|v| = |u|$ and $(r, v) \vdash_D^* (r', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $u$.

**Base case** ($u = \varepsilon$): By definition of $\delta'$, $N$ has no $\varepsilon$-transitions on $Q^3$, so by definition of $\vdash_N^*$, $(\langle p, r, q_m \rangle, \varepsilon) \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$ holds iff $p = p'$ and $r = r'$, which matches $v = \varepsilon$ ($|v| = 0$) by definition of $\vdash_D^*$.

**Induction step**: Let $u = a u'$ with $a \in \Sigma$ and $u' \in \Sigma^*$, and assume the claim holds for $u'$ (IH).
- $\Rightarrow$: Suppose $(\langle p, r, q_m \rangle, a u') \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$. By definition of $\delta'$, the first step moves to $\langle \delta(p, a), \delta(r, b), q_m \rangle$ for some $b \in \Sigma$, followed by $(\langle \delta(p, a), \delta(r, b), q_m \rangle, u') \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$. By IH, $(\delta(p, a), u') \vdash_D^* (p', \varepsilon)$ and there exists $v' \in \Sigma^*$ with $|v'| = |u'|$ and $(\delta(r, b), v') \vdash_D^* (r', \varepsilon)$. Setting $v = bv'$ gives $|v| = |u|$; by definition of $\vdash_D$ and transitivity, $(p, au') \vdash_D (\delta(p, a), u') \vdash_D^* (p', \varepsilon)$ and $(r, bv') \vdash_D (\delta(r, b), v') \vdash_D^* (r', \varepsilon)$.
- $\Leftarrow$: Suppose $(p, au') \vdash_D^* (p', \varepsilon)$ and there exists $v$ with $|v| = |au'|$ and $(r, v) \vdash_D^* (r', \varepsilon)$. Write $v = bv'$ with $b \in \Sigma$ and $|v'| = |u'|$. Expanding the first steps by definition of $\vdash_D$ gives $(\delta(p, a), u') \vdash_D^* (p', \varepsilon)$ and $(\delta(r, b), v') \vdash_D^* (r', \varepsilon)$. By IH, $(\langle \delta(p, a), \delta(r, b), q_m \rangle, u') \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$. By definition of $\delta'$, $\langle \delta(p, a), \delta(r, b), q_m \rangle \in \delta'(\langle p, r, q_m \rangle, a)$, so prepending $(\langle p, r, q_m \rangle, au') \vdash_N (\langle \delta(p, a), \delta(r, b), q_m \rangle, u')$ by transitivity of $\vdash_N^*$ finishes the step.`,
      },
      subsetProof: String.raw`Let $u \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_m \in Q$ and $q_f \in F$ such that $(q_0', u) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $q_0' \notin F'$, $q_0'$ has no symbol transitions, and the third coordinate never changes inside $Q^3$), the computation has the form
$$(q_0', u) \vdash_N (\langle q_0, q_m, q_m \rangle, u) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon).$$
By the auxiliary lemma applied to $(\langle q_0, q_m, q_m \rangle, u) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$, we have $(q_0, u) \vdash_D^* (q_m, \varepsilon)$ and there exists $v \in \Sigma^*$ with $|v| = |u|$ and $(q_m, v) \vdash_D^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, uv) \vdash_D^* (q_m, v) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uv \in \mathcal{L}(D) = L$ with $|u| = |v|$. Hence, by definition of $\text{Half}$, $u \in \text{Half}(L)$ as required.`,
      supersetProof: String.raw`Let $u \in \text{Half}(L)$. By definition of $\text{Half}$, there exists $v \in \Sigma^*$ such that $|u| = |v|$ and $uv \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the midpoint yields some $q_m \in Q$ such that $(q_0, uv) \vdash_D^* (q_m, v) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q_m, \varepsilon)$ and $(q_m, v) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle q_0, q_m, q_m \rangle, u) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$. By definition of $\delta'$, $\langle q_0, q_m, q_m \rangle \in \delta'(q_0', \varepsilon)$, so prepending the initial $\varepsilon$-transition by transitivity of $\vdash_N^*$ gives $(q_0', u) \vdash_N (\langle q_0, q_m, q_m \rangle, u) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$ with $\langle q_m, q_f, q_m \rangle \in F'$. Hence, by definition of $\mathcal{L}$, $u \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Half}(L)$, it follows that $\text{Half}(L)$ is regular.`,
    },
  },
  {
    id: 'thirds',
    title: 'Thirds (L₊₋₋, L₊₊₋, L₋₊₋ vs. L₊₋₊)',
    aliases: ['L_{+--}', 'L_{++-}', 'L_{-+-}', 'L_{+-+}'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['dual-track', 'non-closure'],
    sources: [
      { label: 'Bundle 1 Ex. 34 🌶 (Murlak, Niwiński & Rytter)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $L \subseteq \Sigma^*$ be a regular language and consider splitting words of length divisible by $3$ into three equal-length thirds $uvw$ ($|u| = |v| = |w|$). Prove that $L_{+--}$ (first third), $L_{++-}$ (first two thirds), and $L_{-+-}$ (middle third) are all regular, whereas $L_{+-+}$ (first and last thirds concatenated, omitting the middle third) is **not** necessarily regular! *(Use the Alternative Solution tabs below to view all 4 parts: $L_{+--}$, $L_{++-}$, $L_{-+-}$, and the non-closure proof for $L_{+-+}$.)*`,
    formalDefinition: String.raw`\begin{aligned} L_{+--} &= \{ u \in \Sigma^* \mid \exists v, w \in \Sigma^* : |u| = |v| = |w| \land uvw \in L \}, \\ L_{++-} &= \{ uv \in \Sigma^* \mid \exists w \in \Sigma^* : |u| = |v| = |w| \land uvw \in L \}, \\ L_{-+-} &= \{ v \in \Sigma^* \mid \exists u, w \in \Sigma^* : |u| = |v| = |w| \land uvw \in L \}, \\ L_{+-+} &= \{ uw \in \Sigma^* \mid \exists v \in \Sigma^* : |u| = |v| = |w| \land uvw \in L \}. \end{aligned}`,
    workedExample: {
      input: String.raw`L = \{ abcdef \}`,
      output: String.raw`L_{+--} = \{ab\},\quad L_{++-} = \{abcd\},\quad L_{-+-} = \{cd\},\quad L_{+-+} = \{abef\}`,
      explanation: String.raw`For $u = ab, v = cd, w = ef$ ($|u|=|v|=|w|=2$), keeping a single contiguous block ($+--, ++-, -+-$) preserves regularity, whereas deleting the middle third ($+-+$) forces comparing the lengths of two separated halves ($|u| = |w|$) and breaks regularity!`,
    },
    hint: String.raw`For $L_{+--}$: guess $q_1$ and advance track 2 by **two** arbitrary symbols per symbol of $u$ (since $|vw| = 2|u|$)! For $L_{++-}$: advance track 2 by one arbitrary symbol every **two** input symbols (parity bit)! For $L_{-+-}$: run 3 parallel tracks! For $L_{+-+}$: take $L = L(0^* \# 1^+ \$ 2^*)$ and intersect with $L(0^* \# \$ 2^*)$ to isolate $\{0^i \# \$ 2^i \mid i \geqslant 0\}$!`,
    intuition: String.raw`**Part 1 ($L_{+--}$, first third):** Notice that $\exists v, w \in \Sigma^* : |u| = |v| = |w| \land uvw \in L$ is equivalent to $\exists z \in \Sigma^* : |z| = 2|u| \land uz \in L$ (any word $z$ of length $2|u|$ splits uniquely into equal halves $v, w$ of length $|u|$!). Just like $\text{Half}(L)$, guess the state $q_1$ after $u$, and for each symbol $a$ of $u$ read on track 1, advance track 2 by **two** arbitrary symbols $b, c \in \Sigma$!`,
    construction: {
      label: 'Part 1: NFA for L_{+--} (First Third)',
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
      tupleDefinition: String.raw`N_1 = (\{q_0'\} \cup (Q \times Q \times Q),\; \Sigma,\; \delta_1,\; q_0',\; F_1) \quad \text{where } F_1 = \{ \langle q_1, q_f, q_1 \rangle \mid q_1 \in Q,\; q_f \in F \}`,
      transitions: [
        { lhs: String.raw`\delta_1(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_0, q_1, q_1 \rangle \mid q_1 \in Q \}`, condition: String.raw`` },
        { lhs: String.raw`\delta_1(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta_1(\langle p, r, q_1 \rangle, a)`, rhs: String.raw`\{ \langle \delta(p, a),\; \delta(\delta(r, b), c),\; q_1 \rangle \mid b, c \in \Sigma \}`, condition: String.raw`\text{for all } p, r, q_1 \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta_1(\langle p, r, q_1 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p, r, q_1 \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $u \in \Sigma^*$ and all $p, p', r, r', q_1 \in Q$: $(\langle p, r, q_1 \rangle, u) \vdash_{N_1}^* (\langle p', r', q_1 \rangle, \varepsilon)$ iff $(p, u) \vdash_D^* (p', \varepsilon)$ and there exists $z \in \Sigma^*$ with $|z| = 2|u|$ and $(r, z) \vdash_D^* (r', \varepsilon)$.`,
        proof: String.raw`Direct structural induction on $u$, identical to $\text{Half}(L)$: the base case $u = \varepsilon$ matches $z = \varepsilon$ ($|z| = 0$); in the step $u = au'$, track 1 reads $a$ while track 2 reads a pair $bc \in \Sigma^2$, extending $|z'| = 2|u'|$ to $|bcz'| = 2|u'| + 2 = 2|au'|$.`,
      },
      subsetProof: String.raw`Let $u \in \mathcal{L}(N_1)$. By definition of $\mathcal{L}$, there exist $q_1 \in Q$ and $q_f \in F$ such that $(q_0', u) \vdash_{N_1}^* (\langle q_1, q_f, q_1 \rangle, \varepsilon)$. By the structure of $N_1$ and definition of $\delta_1$ (since $q_0' \notin F_1$, $q_0'$ has no symbol transitions, and the third coordinate stays fixed inside $Q^3$), the computation has the form $(q_0', u) \vdash_{N_1} (\langle q_0, q_1, q_1 \rangle, u) \vdash_{N_1}^* (\langle q_1, q_f, q_1 \rangle, \varepsilon)$. By the auxiliary lemma, $(q_0, u) \vdash_D^* (q_1, \varepsilon)$ and there exists $z \in \Sigma^*$ with $|z| = 2|u|$ and $(q_1, z) \vdash_D^* (q_f, \varepsilon)$. Split $z = vw$ with $|v| = |w| = |u|$. Combining both computations by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, uvw) \vdash_D^* (q_1, vw) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uvw \in \mathcal{L}(D) = L$ with $|u| = |v| = |w|$, hence by definition of $L_{+--}$, $u \in L_{+--}$ as required.`,
      supersetProof: String.raw`Let $u \in L_{+--}$. By definition of $L_{+--}$, there exist $v, w \in \Sigma^*$ with $|u| = |v| = |w|$ and $uvw \in L$. Set $z = vw$ (so $|z| = 2|u|$). Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uz) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q_1 \in Q$ such that $(q_0, uz) \vdash_D^* (q_1, z) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q_1, \varepsilon)$ and $(q_1, z) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle q_0, q_1, q_1 \rangle, u) \vdash_{N_1}^* (\langle q_1, q_f, q_1 \rangle, \varepsilon)$. By definition of $\delta_1$, $\langle q_0, q_1, q_1 \rangle \in \delta_1(q_0', \varepsilon)$, so prepending $(q_0', u) \vdash_{N_1} (\langle q_0, q_1, q_1 \rangle, u)$ by transitivity of $\vdash_{N_1}^*$ yields $(q_0', u) \vdash_{N_1}^* (\langle q_1, q_f, q_1 \rangle, \varepsilon)$ with $\langle q_1, q_f, q_1 \rangle \in F_1$; hence by definition of $\mathcal{L}$, $u \in \mathcal{L}(N_1)$ as needed.`,
      conclusion: String.raw`Since $N_1$ accepts $L_{+--}$, the language $L_{+--}$ is regular.`,
    },
    alternativeSolutions: [
      {
        title: 'Part 2: L_{++-} (First Two Thirds — Regular)',
        intuition: String.raw`Notice $L_{++-} = \{ x \in \Sigma^* \mid |x| \text{ is even} \land \exists w \in \Sigma^* : |x| = 2|w| \land xw \in L \}$. Guess the state $q_2$ where $w$ starts, and use a parity bit $t \in \{0, 1\}$: on odd-positioned symbols ($t=0 \to 1$), advance only track 1 on $a$; on even-positioned symbols ($t=1 \to 0$), advance track 1 on $a$ AND track 2 on an arbitrary $b \in \Sigma$. Accept at $t = 0$ when track 1 hits $q_2$ and track 2 hits $F$!`,
        construction: {
          label: 'Part 2: NFA for L_{++-} (Parity Dual-Track)',
          model: 'NFA',
          assumptions: String.raw`Pick DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
          tupleDefinition: String.raw`N_2 = (\{q_0'\} \cup (Q \times Q \times Q \times \{0, 1\}),\; \Sigma,\; \delta_2,\; q_0',\; F_2) \quad \text{where } F_2 = \{ \langle q_2, q_f, q_2, 0 \rangle \mid q_2 \in Q,\; q_f \in F \}`,
          transitions: [
            { lhs: String.raw`\delta_2(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_0, q_2, q_2, 0 \rangle \mid q_2 \in Q \}`, condition: String.raw`` },
            { lhs: String.raw`\delta_2(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
            { lhs: String.raw`\delta_2(\langle p, r, q_2, 0 \rangle, a)`, rhs: String.raw`\{ \langle \delta(p, a), r, q_2, 1 \rangle \}`, condition: String.raw`\text{for all } p, r, q_2 \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta_2(\langle p, r, q_2, 1 \rangle, a)`, rhs: String.raw`\{ \langle \delta(p, a), \delta(r, b), q_2, 0 \rangle \mid b \in \Sigma \}`, condition: String.raw`\text{for all } p, r, q_2 \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta_2(\langle p, r, q_2, t \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p, r, q_2 \in Q,\; t \in \{0, 1\}` },
          ],
        },
        proof: {
          kind: 'equivalence',
          auxiliaryLemma: {
            statement: String.raw`For all $x \in \Sigma^*$ and all $p, p', r, r', q_2 \in Q$: $(\langle p, r, q_2, 0 \rangle, x) \vdash_{N_2}^* (\langle p', r', q_2, 0 \rangle, \varepsilon)$ iff $|x| = 2k$ is even, $(p, x) \vdash_D^* (p', \varepsilon)$, and there exists $w \in \Sigma^*$ with $|w| = k$ and $(r, w) \vdash_D^* (r', \varepsilon)$.`,
            proof: String.raw`By induction on $|x|$ in steps of $2$: by definition of $\delta_2$, bit $0 \to 1 \to 0$ forces $|x|$ to be even; each two-symbol chunk $a_1 a_2$ advances track 1 by $a_1 a_2$ and track 2 by one arbitrary symbol $b \in \Sigma$, maintaining $|x| = 2|w|$.`,
          },
          subsetProof: String.raw`Let $x \in \mathcal{L}(N_2)$. By definition of $\mathcal{L}$, there exist $q_2 \in Q$ and $q_f \in F$ such that $(q_0', x) \vdash_{N_2}^* (\langle q_2, q_f, q_2, 0 \rangle, \varepsilon)$. By the structure of $N_2$ and definition of $\delta_2$ (since $q_0' \notin F_2$, $q_0'$ has no symbol transitions, and the third coordinate stays fixed), the computation has the form $(q_0', x) \vdash_{N_2} (\langle q_0, q_2, q_2, 0 \rangle, x) \vdash_{N_2}^* (\langle q_2, q_f, q_2, 0 \rangle, \varepsilon)$. By the auxiliary lemma, $|x| = 2k$ (so split $x = uv$ with $|u| = |v| = k$), $(q_0, uv) \vdash_D^* (q_2, \varepsilon)$, and there exists $w \in \Sigma^*$ with $|w| = k$ and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), $(q_0, uvw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uvw \in \mathcal{L}(D) = L$ with $|u| = |v| = |w|$, and hence by definition of $L_{++-}$, $x = uv \in L_{++-}$ as required.`,
          supersetProof: String.raw`Let $x \in L_{++-}$. By definition of $L_{++-}$, there exist $u, v, w \in \Sigma^*$ with $x = uv$, $|u| = |v| = |w| = k$, and $uvw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uvw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q_2 \in Q$ such that $(q_0, uvw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, uv) \vdash_D^* (q_2, \varepsilon)$ and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle q_0, q_2, q_2, 0 \rangle, uv) \vdash_{N_2}^* (\langle q_2, q_f, q_2, 0 \rangle, \varepsilon)$. By definition of $\delta_2$, $\langle q_0, q_2, q_2, 0 \rangle \in \delta_2(q_0', \varepsilon)$, so by transitivity of $\vdash_{N_2}^*$ we obtain $(q_0', uv) \vdash_{N_2} (\langle q_0, q_2, q_2, 0 \rangle, uv) \vdash_{N_2}^* (\langle q_2, q_f, q_2, 0 \rangle, \varepsilon)$ with $\langle q_2, q_f, q_2, 0 \rangle \in F_2$; hence by definition of $\mathcal{L}$, $x = uv \in \mathcal{L}(N_2)$ as needed.`,
          conclusion: String.raw`Since $N_2$ recognizes $L_{++-}$, it follows that $L_{++-}$ is regular.`,
        },
      },
      {
        title: 'Part 3: L_{-+-} (Middle Third — Regular)',
        intuition: String.raw`Guess both boundary states $q_1, q_2 \in Q$ (where $v$ begins and ends) and run **three parallel tracks** on every input symbol $a$ of $v$: track 1 guesses $u$ from $q_0$ (arbitrary $b \in \Sigma$), track 2 reads $v$ from $q_1$ (actual symbol $a$), and track 3 guesses $w$ from $q_2$ (arbitrary $c \in \Sigma$). Accept when track 1 hits $q_1$, track 2 hits $q_2$, and track 3 hits $F$!`,
        construction: {
          label: 'Part 3: NFA for L_{-+-} (3-Track Parallel)',
          model: 'NFA',
          assumptions: String.raw`Pick DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
          tupleDefinition: String.raw`N_3 = (\{q_0'\} \cup Q^5,\; \Sigma,\; \delta_3,\; q_0',\; F_3) \quad \text{where } F_3 = \{ \langle q_1, q_2, q_f, q_1, q_2 \rangle \mid q_1, q_2 \in Q,\; q_f \in F \}`,
          transitions: [
            { lhs: String.raw`\delta_3(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_0, q_1, q_2, q_1, q_2 \rangle \mid q_1, q_2 \in Q \}`, condition: String.raw`` },
            { lhs: String.raw`\delta_3(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
            { lhs: String.raw`\delta_3(\langle r_1, r_2, r_3, q_1, q_2 \rangle, a)`, rhs: String.raw`\{ \langle \delta(r_1, b),\; \delta(r_2, a),\; \delta(r_3, c),\; q_1,\; q_2 \rangle \mid b, c \in \Sigma \}`, condition: String.raw`\text{for all } r_1, r_2, r_3, q_1, q_2 \in Q,\; a \in \Sigma` },
            { lhs: String.raw`\delta_3(\langle r_1, r_2, r_3, q_1, q_2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } r_1, r_2, r_3, q_1, q_2 \in Q` },
          ],
        },
        proof: {
          kind: 'equivalence',
          auxiliaryLemma: {
            statement: String.raw`For all $v \in \Sigma^*$ and all states in $Q$: $(\langle r_1, r_2, r_3, q_1, q_2 \rangle, v) \vdash_{N_3}^* (\langle r_1', r_2', r_3', q_1, q_2 \rangle, \varepsilon)$ iff $(r_2, v) \vdash_D^* (r_2', \varepsilon)$ and there exist $u, w \in \Sigma^*$ with $|u| = |v| = |w|$, $(r_1, u) \vdash_D^* (r_1', \varepsilon)$, and $(r_3, w) \vdash_D^* (r_3', \varepsilon)$.`,
            proof: String.raw`Direct structural induction on $v$: by definition of $\delta_3$, each symbol $a$ of $v$ simultaneously steps track 1 on some $b \in \Sigma$, track 2 on $a$, and track 3 on some $c \in \Sigma$, guaranteeing $|u| = |v| = |w|$.`,
          },
          subsetProof: String.raw`Let $v \in \mathcal{L}(N_3)$. By definition of $\mathcal{L}$, there exist $q_1, q_2 \in Q$ and $q_f \in F$ such that $(q_0', v) \vdash_{N_3}^* (\langle q_1, q_2, q_f, q_1, q_2 \rangle, \varepsilon)$. By the structure of $N_3$ and definition of $\delta_3$ (since $q_0' \notin F_3$, $q_0'$ has no symbol transitions, and the last two coordinates remain fixed), the computation has the form $(q_0', v) \vdash_{N_3} (\langle q_0, q_1, q_2, q_1, q_2 \rangle, v) \vdash_{N_3}^* (\langle q_1, q_2, q_f, q_1, q_2 \rangle, \varepsilon)$. By the auxiliary lemma, there exist $u, w \in \Sigma^*$ with $|u| = |v| = |w|$, $(q_0, u) \vdash_D^* (q_1, \varepsilon)$, $(q_1, v) \vdash_D^* (q_2, \varepsilon)$, and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input and transitivity), $(q_0, uvw) \vdash_D^* (q_1, vw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $uvw \in \mathcal{L}(D) = L$, and hence by definition of $L_{-+-}$, $v \in L_{-+-}$ as required.`,
          supersetProof: String.raw`Let $v \in L_{-+-}$. By definition of $L_{-+-}$, there exist $u, w \in \Sigma^*$ with $|u| = |v| = |w|$ and $uvw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uvw) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields $q_1, q_2 \in Q$ such that $(q_0, uvw) \vdash_D^* (q_1, vw) \vdash_D^* (q_2, w) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q_1, \varepsilon)$, $(q_1, v) \vdash_D^* (q_2, \varepsilon)$, and $(q_2, w) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle q_0, q_1, q_2, q_1, q_2 \rangle, v) \vdash_{N_3}^* (\langle q_1, q_2, q_f, q_1, q_2 \rangle, \varepsilon)$. By definition of $\delta_3$, $\langle q_0, q_1, q_2, q_1, q_2 \rangle \in \delta_3(q_0', \varepsilon)$, so by transitivity of $\vdash_{N_3}^*$ we obtain $(q_0', v) \vdash_{N_3} (\langle q_0, q_1, q_2, q_1, q_2 \rangle, v) \vdash_{N_3}^* (\langle q_1, q_2, q_f, q_1, q_2 \rangle, \varepsilon)$ with $\langle q_1, q_2, q_f, q_1, q_2 \rangle \in F_3$; hence by definition of $\mathcal{L}$, $v \in \mathcal{L}(N_3)$ as needed.`,
          conclusion: String.raw`Since $N_3$ recognizes $L_{-+-}$, it follows that $L_{-+-}$ is regular.`,
        },
      },
      {
        title: 'Part 4: L_{+-+} is NOT Necessarily Regular (Non-Closure Proof)',
        intuition: String.raw`Deleting the middle third $v$ leaves $uw$ with $|u| = |w|$! By choosing a regular witness $L$ with a mandatory $1^+$ separator strictly between markers $\#$ and $\$$, intersecting $L_{+-+}$ with $0^* \# \$ 2^*$ forces the omitted middle third $v$ to sit right between $\#$ and $\$$, forcing $|u| = |w|$ and yielding the non-regular language $\{0^i \# \$ 2^i \mid i \geqslant 0\}$!`,
        construction: {
          label: 'Part 4: Counterexample Witness for L_{+-+}',
          model: 'DFA',
          assumptions: String.raw`Let $\Sigma = \{0, 1, 2, \#, \$\}$ and define the regular language $L = \mathcal{L}(0^* \# 1^+ \$ 2^*)$.`,
          tupleDefinition: String.raw`K := L_{+-+} \cap \mathcal{L}(0^* \# \$ 2^*) = \{ 0^i \# \$ 2^i \mid i \geqslant 0 \}`,
          transitions: [
            { lhs: String.raw`L`, rhs: String.raw`\mathcal{L}(0^* \# 1^+ \$ 2^*)`, condition: String.raw`\text{regular (given by regular expression)}` },
            { lhs: String.raw`R`, rhs: String.raw`\mathcal{L}(0^* \# \$ 2^*)`, condition: String.raw`\text{regular filter isolating } v \in 1^+` },
          ],
        },
        proof: {
          kind: 'non-closure',
          nonClosureProof: String.raw`Consider $\Sigma = \{0, 1, 2, \#, \$\}$ and the regular language $L = \mathcal{L}(0^* \# 1^+ \$ 2^*)$. We show that $L_{+-+}$ is **not** regular.

**Step 1: Characterize $K = L_{+-+} \cap \mathcal{L}(0^* \# \$ 2^*)$.** We prove $K = \{ 0^i \# \$ 2^i \mid i \geqslant 0 \}$ by two inclusions:
- ($\subseteq$): Let $x \in K$. By definition of intersection, $x \in L_{+-+}$ and $x \in \mathcal{L}(0^* \# \$ 2^*)$, so $x = 0^i \# \$ 2^k$ for some $i, k \geqslant 0$. By definition of $L_{+-+}$, there exist $u, v, w \in \Sigma^*$ such that $x = uw$, $|u| = |v| = |w|$, and $uvw \in L = \mathcal{L}(0^* \# 1^+ \$ 2^*)$. Because every word in $L$ contains at least one $1$ while $uw = 0^i \# \$ 2^k$ contains no $1$'s, the omitted middle third $v$ must contain at least one $1$. In every word of $0^* \# 1^+ \$ 2^*$, all $1$'s lie strictly between $\#$ and $\$$. Since $\#$ and $\$$ are adjacent in $uw = 0^i \# \$ 2^k$, the insertion point of $v$ between $u$ and $w$ must lie strictly between $\#$ and $\$$. Thus $u = 0^i \#$ and $w = \$ 2^k$. From $|u| = |w|$ we get $i + 1 = k + 1$, so $i = k$, and therefore $x = 0^i \# \$ 2^i$.
- ($\supseteq$): For any $i \geqslant 0$, take $u = 0^i \#$, $v = 1^{i+1}$, and $w = \$ 2^i$. Then $|u| = |v| = |w| = i + 1$ and $uvw = 0^i \# 1^{i+1} \$ 2^i \in L$ (since $i + 1 \geqslant 1$). By definition of $L_{+-+}$ we have $uw = 0^i \# \$ 2^i \in L_{+-+}$, and since $0^i \# \$ 2^i \in \mathcal{L}(0^* \# \$ 2^*)$, by definition of intersection we obtain $0^i \# \$ 2^i \in K$.

**Step 2: Show $K$ is not regular (Pigeonhole Principle, cf. Lecture 3 Slide 34).** Towards a contradiction, suppose $L_{+-+}$ is regular. By closure of regular languages under intersection (since $\mathcal{L}(0^* \# \$ 2^*)$ is regular), $K$ must also be regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ with $\mathcal{L}(D) = K$, and let $p = |Q|$. Consider $s = 0^p \# \$ 2^p \in K = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ with $(q_0, 0^p \# \$ 2^p) \vdash_D^* (q_f, \varepsilon)$; expanding its prefix visits $p + 1$ states $q_0, q_1, \dots, q_p \in Q$ while reading $0^p$:
$$(q_0, 0^p \# \$ 2^p) \vdash_D (q_1, 0^{p-1} \# \$ 2^p) \vdash_D \cdots \vdash_D (q_p, \# \$ 2^p) \vdash_D^* (q_f, \varepsilon).$$
By the pigeonhole principle, there exist $0 \leqslant r < t \leqslant p$ with $q_r = q_t$, yielding by properties of $\vdash_D^*$ (independence of future input) a $0$-loop of length $k = t - r > 0$: $(q_r, 0^k) \vdash_D^* (q_r, \varepsilon)$. Repeating this loop once via properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, 0^{p+k} \# \$ 2^p) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $0^{p+k} \# \$ 2^p \in \mathcal{L}(D) = K$. Since $p + k \neq p$, this contradicts $K = \{0^i \# \$ 2^i \mid i \geqslant 0\}$.`,
          conclusion: String.raw`Contradiction! Therefore $L_{+-+}$ is not necessarily regular when $L$ is regular.`,
        },
      },
    ],
  },
  {
    id: 'square-root',
    title: 'SquareRoot',
    aliases: ['\\text{SquareRoot}(L)', '\\sqrt{L}'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['dual-track', 'new-start-final'],
    sources: [
      { label: 'Bundle 1 Ex. 35 🌶', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{SquareRoot}(L)$ of all words $w$ whose square $ww$ belongs to $L$. Prove that the class of regular languages is closed under $\text{SquareRoot}$.`,
    formalDefinition: String.raw`\text{SquareRoot}(L) = \{ w \in \Sigma^* \mid ww \in L \}`,
    workedExample: {
      input: String.raw`L = \{ abab, aaaa, abba, \varepsilon \}`,
      output: String.raw`\text{SquareRoot}(L) = \{ ab, aa, \varepsilon \}`,
      explanation: String.raw`$(ab)^2 = abab \in L$, $(aa)^2 = aaaa \in L$, $\varepsilon^2 = \varepsilon \in L$; $abba$ is not a square.`,
    },
    hint: String.raw`Same dual-track trick as $\text{Half}(L)$, except now track 2 reads the **exact same** input symbol $a$ as track 1!`,
    intuition: String.raw`To verify $ww \in L$, guess the midpoint state $q_m \in Q$ where $(q_0, w) \vdash_D^* (q_m, \varepsilon)$ and run two copies of $D$ **simultaneously on the same word $w$**: track 1 starts at $q_0$ and must end at $q_m$, while track 2 starts at $q_m$ and must end in $F$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$.`,
      tupleDefinition: String.raw`N = (\{q_0'\} \cup (Q \times Q \times Q),\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q^3 \text{ is fresh and } F' = \{ \langle q_m, q_f, q_m \rangle \mid q_m \in Q,\; q_f \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle q_0, q_m, q_m \rangle \mid q_m \in Q \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, r, q_m \rangle, a)`, rhs: String.raw`\{ \langle \delta(p, a), \delta(r, a), q_m \rangle \}`, condition: String.raw`\text{for all } p, r, q_m \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, r, q_m \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p, r, q_m \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $p, p', r, r', q_m \in Q$: $(\langle p, r, q_m \rangle, w) \vdash_N^* (\langle p', r', q_m \rangle, \varepsilon)$ if, and only if, $(p, w) \vdash_D^* (p', \varepsilon)$ and $(r, w) \vdash_D^* (r', \varepsilon)$.`,
        proof: String.raw`Identical to the product DFA lemma by structural induction on $w$: there are no $\varepsilon$-transitions inside $Q^3$, and every symbol $a \in \Sigma$ deterministically updates track 1 via $\delta(p, a)$ and track 2 via $\delta(r, a)$ while keeping $q_m$ unchanged.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exist $q_m \in Q$ and $q_f \in F$ such that $(q_0', w) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $q_0' \notin F'$, $q_0'$ has no symbol transitions, and the third coordinate stays fixed after the initial $\varepsilon$-transition), the computation has the form
$$(q_0', w) \vdash_N (\langle q_0, q_m, q_m \rangle, w) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon).$$
By the auxiliary lemma, it follows that $(q_0, w) \vdash_D^* (q_m, \varepsilon)$ and $(q_m, w) \vdash_D^* (q_f, \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, ww) \vdash_D^* (q_m, w) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $ww \in \mathcal{L}(D) = L$, and hence by definition of $\text{SquareRoot}$, $w \in \text{SquareRoot}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{SquareRoot}(L)$. By definition of $\text{SquareRoot}$, $ww \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, ww) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation at the boundary between the two copies of $w$ yields some $q_m \in Q$ such that $(q_0, ww) \vdash_D^* (q_m, w) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, w) \vdash_D^* (q_m, \varepsilon)$ and $(q_m, w) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, $(\langle q_0, q_m, q_m \rangle, w) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$. By definition of $\delta'$, $\langle q_0, q_m, q_m \rangle \in \delta'(q_0', \varepsilon)$, so prepending the initial $\varepsilon$-step by transitivity of $\vdash_N^*$ yields
$$(q_0', w) \vdash_N (\langle q_0, q_m, q_m \rangle, w) \vdash_N^* (\langle q_m, q_f, q_m \rangle, \varepsilon)$$
with $\langle q_m, q_f, q_m \rangle \in F'$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{SquareRoot}(L)$, it follows that $\text{SquareRoot}(L)$ is a regular language.`,
    },
  },
  {
    id: 'cursed-root',
    title: 'CursedRoot (w^|w| ∈ L)',
    aliases: ['\\text{CursedRoot}(L)', '\\{ w \\mid w^{|w|} \\in L \\}'],
    category: 'challenges',
    difficulty: 'challenge',
    provenance: 'newly-authored',
    flavors: ['transformation-monoid'],
    sources: [
      { label: 'Bundle 1 Ex. 37 🌶🌶🌶🌶🌶🌶 (Jean-Éric Pin; Murlak, Niwiński & Rytter)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the function $\text{CursedRoot}(L)$, containing every word $w$ such that repeating $w$ exactly $|w|$ times lands in $L$. Despite looking wildly non-regular, prove that the class of regular languages is closed under $\text{CursedRoot}$!`,
    formalDefinition: String.raw`\text{CursedRoot}(L) = \{ w \in \Sigma^* \mid w^{|w|} \in L \}`,
    workedExample: {
      input: String.raw`L = \{ w \in \{a, b\}^* \mid |w| \text{ is a multiple of } 3 \}`,
      output: String.raw`\text{CursedRoot}(L) = \{ w \in \{a, b\}^* \mid |w|^2 \text{ is a multiple of } 3 \} = \{ w \mid |w| \text{ is a multiple of } 3 \}`,
      explanation: String.raw`For any word $w$, $|w^{|w|}| = |w|^2$, and $3 \mid |w|^2 \iff 3 \mid |w|$. In general, for *any* DFA $D$, the effect of $w^{|w|}$ depends only on the finite state-transformation map $f_w : Q \to Q$ and $|w|$ modulo a finite preperiod+period!`,
    },
    hint: String.raw`Track **two finite things** in a deterministic DFA: (1) the full **state-transformation function** $f_w : Q \to Q$ mapping each $q \in Q$ to the state reached on $w$ (there are only $|Q|^{|Q|}$ such functions!), and (2) the length $|w|$ **folded** into a finite preperiod + period cycle so that $f^{|w|} = f^{\mathrm{fold}(|w|)}$ for every function $f : Q \to Q$!`,
    intuition: String.raw`Every word $w$ induces a function $f_w : Q \to Q$ sending each state $q$ to the unique state $q'$ with $(q, w) \vdash_D^* (q', \varepsilon)$. Then $w^{|w|} \in L \iff (f_w)^{|w|}(q_0) \in F$!
Now notice that the set $T_Q = Q^Q$ of all functions $Q \to Q$ is **finite** (size $M = |Q|^{|Q|}$). By the pigeonhole principle, for every $f \in T_Q$ the sequence $f^0, f^1, f^2, \dots$ eventually enters a cycle of period $p_f \leqslant M$ after at most $M$ steps. Taking uniform threshold $I = M$ and common period $P = M!$, we have $f^{n + P} = f^n$ for **every** $f \in T_Q$ and **every** $n \geqslant I$!
Therefore a finite-state **DFA** over $T_Q \times \{0, 1, \dots, I + P - 1\}$ only needs to compose $f \mapsto f_a \circ f$ and increment the folded length counter $k \mapsto \mathrm{next}(k)$ on each symbol $a$, accepting $\langle f, k \rangle$ iff $f^k(q_0) \in F$!`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$. Let $T_Q = \{ f \mid f : Q \to Q \}$ be the finite set of all functions from $Q$ to $Q$ (so $M := |T_Q| = |Q|^{|Q|}$ is finite), with identity $\mathrm{id}_Q \in T_Q$ and, for each $a \in \Sigma$, transition map $f_a \in T_Q$ given by $f_a(q) = \delta(q, a)$. Set $I := M$, $P := M! \geqslant 1$, and $C := \{0, 1, \dots, I + P - 1\}$. Define the finite successor function $\mathrm{next} : C \to C$ by $\mathrm{next}(k) = k + 1$ for $k < I + P - 1$ and $\mathrm{next}(I + P - 1) = I$.`,
      tupleDefinition: String.raw`D' = (T_Q \times C,\; \Sigma,\; \delta',\; \langle \mathrm{id}_Q, 0 \rangle,\; F') \quad \text{where } F' = \{ \langle f, k \rangle \in T_Q \times C \mid f^k(q_0) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(\langle f, k \rangle, a)`, rhs: String.raw`\langle f_a \circ f,\; \mathrm{next}(k) \rangle`, condition: String.raw`\text{for all } f \in T_Q,\; k \in C,\; a \in \Sigma \quad (\text{where } (f_a \circ f)(q) = \delta(f(q), a))` },
      ],
      notes: String.raw`Here $f^0 = \mathrm{id}_Q$ and $f^{k+1} = f \circ f^k$. Both $T_Q$ and $C$ are finite sets, so $D'$ is a completely valid, deterministic finite automaton!`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`Let $f_w \in T_Q$ denote the function $f_w(q) = q'$ where $(q, w) \vdash_D^* (q', \varepsilon)$, and let $\mathrm{fold} : \mathbb{N} \to C$ be defined by $\mathrm{fold}(0) = 0$ and $\mathrm{fold}(n + 1) = \mathrm{next}(\mathrm{fold}(n))$. Then:
1. **(Universal Periodicity)** For every $f \in T_Q$ and every $n \in \mathbb{N}$, $f^n = f^{\mathrm{fold}(n)}$.
2. **(Power Evaluation)** For every $w \in \Sigma^*$ and $k \in \mathbb{N}$, $(q_0, w^k) \vdash_D^* ((f_w)^k(q_0), \varepsilon)$.
3. **(DFA Invariant)** For every $w \in \Sigma^*$, $(\langle \mathrm{id}_Q, 0 \rangle, w) \vdash_{D'}^* (\langle f_w, \mathrm{fold}(|w|) \rangle, \varepsilon)$.`,
        proof: String.raw`**Proof of (1):** Fix $f \in T_Q$. Among the $M + 1$ functions $f^0, f^1, \dots, f^M \in T_Q$, since $|T_Q| = M$, by the pigeonhole principle there exist $0 \leqslant i_f < j_f \leqslant M$ such that $f^{i_f} = f^{j_f}$. Let $p_f = j_f - i_f$, so $1 \leqslant p_f \leqslant M$ and $i_f < M = I$. By induction on $m$, $f^{m + p_f} = f^m$ for all $m \geqslant i_f$. Since $1 \leqslant p_f \leqslant M$, $p_f$ divides $P = M!$, so $f^{m + P} = f^m$ for all $m \geqslant I$ (and hence $f^{m + cP} = f^m$ for all $c \geqslant 0$ and $m \geqslant I$). Now check $\mathrm{fold}(n)$: if $n < I$, then $\mathrm{fold}(n) = n$, so trivially $f^n = f^{\mathrm{fold}(n)}$; if $n \geqslant I$, then $\mathrm{fold}(n) = I + ((n - I) \bmod P) \geqslant I$ and $n = \mathrm{fold}(n) + cP$ for some $c \geqslant 0$, whence $f^n = f^{\mathrm{fold}(n) + cP} = f^{\mathrm{fold}(n)}$.

**Proof of (2):** By induction on $k$: for $k = 0$, $(q_0, \varepsilon) \vdash_D^* (q_0, \varepsilon) = (f_w)^0(q_0)$. Assuming $(q_0, w^k) \vdash_D^* (q', \varepsilon)$ with $q' = (f_w)^k(q_0)$, reading one more copy of $w$ from $q'$ yields $(q', w) \vdash_D^* (f_w(q'), \varepsilon) = ((f_w)^{k+1}(q_0), \varepsilon)$, so $(q_0, w^{k+1}) \vdash_D^* ((f_w)^{k+1}(q_0), \varepsilon)$.

**Proof of (3):** By induction on $|w|$: for $w = \varepsilon$, $f_\varepsilon = \mathrm{id}_Q$ and $\mathrm{fold}(0) = 0$. For $w = va$ ($a \in \Sigma$), assuming $(\langle \mathrm{id}_Q, 0 \rangle, v) \vdash_{D'}^* (\langle f_v, \mathrm{fold}(|v|) \rangle, \varepsilon)$ (IH), taking one more step on $a$ gives $\delta'(\langle f_v, \mathrm{fold}(|v|) \rangle, a) = \langle f_a \circ f_v, \mathrm{next}(\mathrm{fold}(|v|)) \rangle$. Since $(q, va) \vdash_D^* (f_v(q), a) \vdash_D (\delta(f_v(q), a), \varepsilon) = (f_a(f_v(q)), \varepsilon)$ for all $q \in Q$, we have $f_{va} = f_a \circ f_v$, and $\mathrm{next}(\mathrm{fold}(|v|)) = \mathrm{fold}(|v| + 1) = \mathrm{fold}(|va|)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, determinism of $D'$, and Part (3) of the auxiliary lemma, the unique state reached by $D'$ on $w$ is $\langle f_w, \mathrm{fold}(|w|) \rangle \in F'$. By definition of $F'$, this means $(f_w)^{\mathrm{fold}(|w|)}(q_0) \in F$. By Part (1) (Universal Periodicity), $(f_w)^{|w|} = (f_w)^{\mathrm{fold}(|w|)}$, so $(f_w)^{|w|}(q_0) \in F$. By Part (2) (Power Evaluation), $(q_0, w^{|w|}) \vdash_D^* ((f_w)^{|w|}(q_0), \varepsilon)$, hence by definition of $\mathcal{L}$, $w^{|w|} \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{CursedRoot}$, $w \in \text{CursedRoot}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{CursedRoot}(L)$. By definition of $\text{CursedRoot}$, $w^{|w|} \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$, determinism of $D$, and Part (2) of the auxiliary lemma, the unique state reached by $D$ on $w^{|w|}$ is $(f_w)^{|w|}(q_0)$, which must belong to $F$. By Part (1) (Universal Periodicity), $(f_w)^{\mathrm{fold}(|w|)}(q_0) = (f_w)^{|w|}(q_0) \in F$, so by definition of $F'$ we have $\langle f_w, \mathrm{fold}(|w|) \rangle \in F'$. By Part (3) (DFA Invariant), $(\langle \mathrm{id}_Q, 0 \rangle, w) \vdash_{D'}^* (\langle f_w, \mathrm{fold}(|w|) \rangle, \varepsilon)$, and therefore by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{CursedRoot}(L)$, it follows that $\text{CursedRoot}(L)$ is a regular language.`,
    },
  },
  {
    id: 'remove-middle-man',
    title: 'RemoveMiddleMan (Non-Closure)',
    aliases: ['\\text{RemoveMiddleMan}(L)'],
    category: 'challenges',
    difficulty: 'non-closure',
    provenance: 'newly-authored',
    flavors: ['non-closure'],
    sources: [
      { label: 'Bundle 1 Ex. 29 (Non-Closure)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{RemoveMiddleMan}(L)$, which deletes the exact middle symbol from every odd-length word in $L$. Show that the class of regular languages is **not** closed under $\text{RemoveMiddleMan}$.`,
    formalDefinition: String.raw`\text{RemoveMiddleMan}(L) = \{ uv \mid u, v \in \Sigma^* \land |u| = |v| \land \exists x \in \Sigma : uxv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ a^i c b^j \mid i, j \geqslant 0 \} = \mathcal{L}(a^* c b^*)`,
      output: String.raw`\text{RemoveMiddleMan}(L) \cap \mathcal{L}(a^* b^*) = \{ a^i b^i \mid i \geqslant 0 \}`,
      explanation: String.raw`If a word in $a^* b^*$ came from deleting the middle symbol of $a^i c b^j$, the deleted symbol MUST be the $c$, forcing $|a^i| = |b^j|$, i.e., $i = j$!`,
    },
    hint: String.raw`Pick a regular language $L$ with a single unique marker symbol (like $L = \mathcal{L}(a^* c b^*)$) and intersect $\text{RemoveMiddleMan}(L)$ with a regular language that forbids $c$ (namely $\mathcal{L}(a^* b^*)$) to isolate $\{ a^i b^i \mid i \geqslant 0 \}$!`,
    intuition: String.raw`To disprove closure under an operation $f$, exhibit a concrete **regular** language $L$ such that $f(L)$ is **not** regular. Taking $L = \mathcal{L}(a^* c b^*)$ and intersecting $\text{RemoveMiddleMan}(L)$ with the regular language $\mathcal{L}(a^* b^*)$ forces the removed middle symbol $x$ to be $c$, forcing the left part $u = a^i$ and right part $v = b^j$ to have equal length $i = j$. That yields the classic non-regular language $\{a^i b^i \mid i \geqslant 0\}$ from Lecture 3!`,
    construction: {
      label: 'Counterexample Witness & Regular Filter',
      model: 'DFA',
      assumptions: String.raw`Take alphabet $\Sigma = \{a, b, c\}$ and consider the regular language $L = \mathcal{L}(a^* c b^*) = \{ a^i c b^j \mid i, j \geqslant 0 \}$.`,
      tupleDefinition: String.raw`K := \text{RemoveMiddleMan}(L) \cap \mathcal{L}(a^* b^*) = \{ a^i b^i \mid i \geqslant 0 \}`,
      transitions: [
        { lhs: String.raw`L`, rhs: String.raw`\mathcal{L}(a^* c b^*)`, condition: String.raw`\text{regular (witness language)}` },
        { lhs: String.raw`R`, rhs: String.raw`\mathcal{L}(a^* b^*)`, condition: String.raw`\text{regular filter removing words that still contain } c` },
      ],
    },
    proof: {
      kind: 'non-closure',
      nonClosureProof: String.raw`Let $\Sigma = \{a, b, c\}$ and consider the regular language $L = \mathcal{L}(a^* c b^*)$. Towards a contradiction, suppose that the class of regular languages is closed under $\text{RemoveMiddleMan}$. Then $\text{RemoveMiddleMan}(L)$ is regular. By closure of regular languages under intersection (since $\mathcal{L}(a^* b^*)$ is regular), the language
$$K = \text{RemoveMiddleMan}(L) \cap \mathcal{L}(a^* b^*)$$
must also be regular.

**Claim:** $K = \{ a^i b^i \mid i \geqslant 0 \}$.
- ($\subseteq$): Let $w \in K$. By definition of intersection, $w \in \text{RemoveMiddleMan}(L)$ and $w \in \mathcal{L}(a^* b^*)$, so $w = a^i b^j$ for some $i, j \geqslant 0$ and $w$ contains no $c$'s. By definition of $\text{RemoveMiddleMan}$, there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uv$, $|u| = |v|$, and $uxv \in L = \mathcal{L}(a^* c b^*)$. Because every word in $L$ contains exactly one $c$, while $uv = a^i b^j$ contains no $c$, we must have $x = c$. Moreover, since $ucv \in \mathcal{L}(a^* c b^*)$, every symbol to the left of $c$ is $a$ and every symbol to the right of $c$ is $b$; hence $u = a^i$ and $v = b^j$. From $|u| = |v|$ it follows that $i = j$, so $w = a^i b^i$.
- ($\supseteq$): Let $i \geqslant 0$. Taking $u = a^i$, $x = c$, and $v = b^i$, we have $|u| = |v| = i$ and $uxv = a^i c b^i \in L$. By definition of $\text{RemoveMiddleMan}$ we obtain $uv = a^i b^i \in \text{RemoveMiddleMan}(L)$, and since $a^i b^i \in \mathcal{L}(a^* b^*)$, by definition of intersection we have $a^i b^i \in K$.

**Contradiction:** From Lecture 3 (Handout 3 Slide 34), the language $K = \{ a^i b^i \mid i \geqslant 0 \}$ is **not** regular: if a DFA $D = (Q, \Sigma, \delta, q_0, F)$ with $p = |Q|$ states recognized $K$, then by definition of $\mathcal{L}$ its accepting run on $a^p b^p \in K = \mathcal{L}(D)$ visits $p + 1$ states while reading $a^p$; by the pigeonhole principle two states repeat, giving by properties of $\vdash_D^*$ (independence of future input) an $a$-loop of length $k > 0$, and repeating this loop via properties of $\vdash_D^*$ (independence of future input and transitivity) yields an accepting run for $a^{p+k} b^p$, so by definition of $\mathcal{L}$, $a^{p+k} b^p \in \mathcal{L}(D) = K$, a contradiction.

Thus our assumption that $\text{RemoveMiddleMan}(L)$ is regular must be false.`,
      conclusion: String.raw`Since $L = \mathcal{L}(a^* c b^*)$ is regular while $\text{RemoveMiddleMan}(L)$ is not regular, the class of regular languages is not closed under $\text{RemoveMiddleMan}$.`,
    },
  },
  {
    id: 'thanos-snap',
    title: 'ThanosSnap (Non-Closure)',
    aliases: ['\\text{ThanosSnap}(L)'],
    category: 'challenges',
    difficulty: 'non-closure',
    provenance: 'newly-authored',
    flavors: ['non-closure'],
    sources: [
      { label: 'Bundle 1 Ex. 36 🌶 (Non-Closure)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Unlike $\text{Snap}(L)$ (which deterministically deletes every second symbol), $\text{ThanosSnap}(L)$ deletes **any** subset of exactly half the symbols from an even-length word in $L$, wherever they appear. Prove that the class of regular languages is **not** closed under $\text{ThanosSnap}$.`,
    formalDefinition: String.raw`\text{ThanosSnap}(L) = \{ w \in \Sigma^* \mid \exists u \in L : w \text{ is obtained by removing exactly half of the symbols from } u \}`,
    workedExample: {
      input: String.raw`\Sigma = \{a, b, c\},\; L = \mathcal{L}((acc)^* b^*)`,
      output: String.raw`\text{ThanosSnap}(L) \cap \mathcal{L}(a^* b^*) = \{ a^i b^j \mid 0 \leqslant i \leqslant j \}`,
      explanation: String.raw`Every kept $a$ comes with two $c$'s that *must* be deleted to land in $a^* b^*$, creating a deletion surplus that can only be balanced by keeping at least as many $b$'s ($j \geqslant i$)!`,
    },
    hint: String.raw`How do you turn "keep half, delete half" into an inequality between $\#_a(w)$ and $\#_b(w)$? Attach two disposable $c$'s to every $a$ via $L = \mathcal{L}((acc)^* b^*)$ and intersect $\text{ThanosSnap}(L)$ with $\mathcal{L}(a^* b^*)$ so all $c$'s must be deleted!`,
    intuition: String.raw`Take $L = \mathcal{L}((acc)^* b^*)$ and filter $\text{ThanosSnap}(L)$ by $\mathcal{L}(a^* b^*)$. Any $u = (acc)^n b^m \in L$ has length $3n + m$. To produce $w = a^i b^j$ (no $c$'s!), we must have $n \geqslant i$ and $m \geqslant j$, and since we delete half of $u$, $3n + m = 2(i + j)$. Combining gives $2i + 2j = 3n + m \geqslant 3i + j \implies j \geqslant i$! Conversely, every $a^i b^j$ with $j \geqslant i$ arises from $u = (acc)^i b^{2j - i} \in L$. Thus the intersection is $\{ a^i b^j \mid 0 \leqslant i \leqslant j \}$, which is non-regular!`,
    construction: {
      label: 'Counterexample Witness & Regular Filter',
      model: 'DFA',
      assumptions: String.raw`Take alphabet $\Sigma = \{a, b, c\}$ and consider the regular language $L = \mathcal{L}((acc)^* b^*) = \{ (acc)^n b^m \mid n, m \geqslant 0 \}$.`,
      tupleDefinition: String.raw`K := \text{ThanosSnap}(L) \cap \mathcal{L}(a^* b^*) = \{ a^i b^j \mid 0 \leqslant i \leqslant j \}`,
      transitions: [
        { lhs: String.raw`L`, rhs: String.raw`\mathcal{L}((acc)^* b^*)`, condition: String.raw`\text{regular (each } a \text{ brings two } c\text{'s)}` },
        { lhs: String.raw`R`, rhs: String.raw`\mathcal{L}(a^* b^*)`, condition: String.raw`\text{regular filter forcing all } 2n \text{ copies of } c \text{ to be deleted}` },
      ],
    },
    proof: {
      kind: 'non-closure',
      nonClosureProof: String.raw`Let $\Sigma = \{a, b, c\}$ and consider the regular language $L = \mathcal{L}((acc)^* b^*)$. Towards a contradiction, suppose that the class of regular languages is closed under $\text{ThanosSnap}$. Then $\text{ThanosSnap}(L)$ is regular, and by closure of regular languages under intersection with the regular language $\mathcal{L}(a^* b^*)$, the language
$$K = \text{ThanosSnap}(L) \cap \mathcal{L}(a^* b^*)$$
must also be regular.

**Claim:** $K = \{ a^i b^j \mid 0 \leqslant i \leqslant j \}$.
- ($\subseteq$): Let $w \in K$. By definition of intersection, $w \in \text{ThanosSnap}(L)$ and $w \in \mathcal{L}(a^* b^*)$, so write $w = a^i b^j$ for some $i, j \geqslant 0$. By definition of $\text{ThanosSnap}$, there exists $u = (acc)^n b^m \in L$ ($n, m \geqslant 0$) such that $w$ is obtained by deleting exactly half of the symbols of $u$. Because $w$ is a subsequence of $u$, we must have $i = \#_a(w) \leqslant \#_a(u) = n$ and $j = \#_b(w) \leqslant \#_b(u) = m$. Moreover, removing exactly half of the symbols of $u$ means $|u| = 2|w|$, i.e.,
$$3n + m = 2(i + j).$$
Using $n \geqslant i$ and $m \geqslant j$, we obtain $2i + 2j = 3n + m \geqslant 3i + j$, which simplifies to $j \geqslant i$. Hence $w = a^i b^j$ with $0 \leqslant i \leqslant j$.
- ($\supseteq$): Let $0 \leqslant i \leqslant j$. Choose $n = i \geqslant 0$ and $m = 2j - i$ (note $m = j + (j - i) \geqslant j \geqslant 0$). Consider $u = (acc)^i b^{2j - i} \in L$. Its length is $|u| = 3i + (2j - i) = 2(i + j)$. Deleting all $2i$ occurrences of $c$ and $(j - i)$ occurrences of $b$ removes $2i + (j - i) = i + j = |u|/2$ symbols—exactly half—and leaves $w = a^i b^j$. By definition of $\text{ThanosSnap}$ we have $a^i b^j \in \text{ThanosSnap}(L)$, and since $a^i b^j \in \mathcal{L}(a^* b^*)$, by definition of intersection we obtain $a^i b^j \in K$.

**Contradiction (Pigeonhole Principle, cf. Lecture 3 Slide 34):** Since we assumed $K$ is regular, pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ with $\mathcal{L}(D) = K$ and let $p = |Q|$. Consider $s = a^p b^p \in K = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ with $(q_0, a^p b^p) \vdash_D^* (q_f, \varepsilon)$; expanding its prefix while reading $a^p$ visits $p + 1$ states $q_0, q_1, \dots, q_p \in Q$:
$$(q_0, a^p b^p) \vdash_D (q_1, a^{p-1} b^p) \vdash_D \cdots \vdash_D (q_p, b^p) \vdash_D^* (q_f, \varepsilon).$$
By the pigeonhole principle, there exist $0 \leqslant r < t \leqslant p$ with $q_r = q_t$, giving by properties of $\vdash_D^*$ (independence of future input) a non-empty $a$-loop of length $k = t - r > 0$: $(q_r, a^k) \vdash_D^* (q_r, \varepsilon)$. Traversing this loop once more via properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, a^{p+k} b^p) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $a^{p+k} b^p \in \mathcal{L}(D) = K$. However $p + k > p$, contradicting $K = \{ a^i b^j \mid 0 \leqslant i \leqslant j \}$.`,
      conclusion: String.raw`Contradiction! Since $L = \mathcal{L}((acc)^* b^*)$ is regular while $\text{ThanosSnap}(L)$ is not regular, the class of regular languages is not closed under $\text{ThanosSnap}$.`,
    },
  },
];
