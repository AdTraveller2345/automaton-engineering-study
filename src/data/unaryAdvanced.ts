import { Exercise } from './types';

export const UNARY_ADVANCED_EXERCISES: Exercise[] = [
  {
    id: 'noisy',
    title: 'Noisy',
    aliases: ['\\text{Noisy}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 9 (Interim 25-26 — Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026', isExam: true },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Noisy}(L)$ consisting of all words obtained by taking a word in $L$ and flipping (changing) exactly one symbol to a different symbol. Prove that the class of regular languages is closed under $\text{Noisy}$.`,
    formalDefinition: String.raw`\text{Noisy}(L) = \{ uxv \mid u, v \in \Sigma^* \land x \in \Sigma \land \exists y \in \Sigma : x \neq y \land uyv \in L \}`,
    workedExample: {
      input: String.raw`\Sigma = \{0, 1\},\; L = \{ 00, 1 \}`,
      output: String.raw`\text{Noisy}(L) = \{ 10, 01, 0 \}`,
      explanation: String.raw`Changing one bit of $00$ yields $10$ or $01$; changing the single bit of $1$ yields $0$. Note that $00 \notin \text{Noisy}(L)$ since a symbol must actually change ($x \neq y$).`,
    },
    hint: String.raw`Use 2 copies $Q \times \{1, 2\}$ with NO $\varepsilon$-transitions: in copy 1, on symbol $a$, either stay in copy 1 following $\delta(q, a)$, or jump to copy 2 following $\delta(q, b)$ for any $b \neq a$!`,
    intuition: String.raw`Copy 1 tracks $D$ before the single bit-flip; copy 2 tracks $D$ after the bit-flip. To simulate flipping a symbol $y \in \Sigma$ into $x \neq y$, reading $x$ in copy 1 nondeterministically jumps to $\langle \delta(q, y), 2 \rangle$ for any $y \neq x$. Accepting only in $F \times \{2\}$ enforces that *exactly one* symbol was altered.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Let $L$ be a regular language and consider a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 1 \rangle\} \cup \{ \langle \delta(q, b), 2 \rangle \mid b \in \Sigma \land b \neq a \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, i \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; i \in \{1, 2\}` },
      ],
      notes: String.raw`Works for any finite alphabet $\Sigma$ (if $|\Sigma| = 1$, no $b \neq a$ exists, so copy 2 is unreachable and $\mathcal{L}(N) = \emptyset = \text{Noisy}(L)$ automatically).`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there is $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. By the structure of $N$, this computation first reads some symbols while moving through states tagged with $1$, then reads a single symbol while moving to a state tagged with $2$, and finally reads the remaining symbols in states tagged with $2$. More precisely, there exist $u, v \in \Sigma^*$, $x \in \Sigma$ with $w = uxv$, and states $q, q' \in Q$ such that
$$(\langle q_0, 1 \rangle, uxv) \vdash_N^* (\langle q, 1 \rangle, xv) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
From $(\langle q, 1 \rangle, xv) \vdash_N (\langle q', 2 \rangle, v)$, we know by definition of $\delta'$ that $q' = \delta(q, y)$ for some $y \in \Sigma$ with $y \neq x$, hence by definition of $\vdash_D$, $(q, y) \vdash_D (q', \varepsilon)$. Moreover, since $N$ inherits the transitions of $D$ within each copy, by properties of $\vdash^*$ (independence of future input) we know that $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields
$$(q_0, uyv) \vdash_D^* (q, yv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon).$$
Thus by definition of $\mathcal{L}$, $uyv \in \mathcal{L}(D) = L$ with $x \neq y$, and therefore by definition of $\text{Noisy}$, $w = uxv \in \text{Noisy}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Noisy}(L)$. By definition of $\text{Noisy}$, there exist $u, v \in \Sigma^*$ and $x, y \in \Sigma$ such that $w = uxv$, $x \neq y$, and $uyv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, uyv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields states $q, q' \in Q$ such that
$$(q_0, uyv) \vdash_D^* (q, yv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon).$$
By definition of $\vdash_D$, we have $\delta(q, y) = q'$, and by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$. Since $x \neq y$, by definition of $\delta'$ it follows that $\langle q', 2 \rangle \in \delta'(\langle q, 1 \rangle, x)$, hence $(\langle q, 1 \rangle, xv) \vdash_N (\langle q', 2 \rangle, v)$. Moreover, since $N$ inherits the transitions of $D$ in copies 1 and 2, we have $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields
$$(\langle q_0, 1 \rangle, uxv) \vdash_N^* (\langle q, 1 \rangle, xv) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $\langle q_f, 2 \rangle \in F \times \{2\}$, by definition of $\mathcal{L}$ we have $w = uxv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Noisy}(L)$, it follows that $\text{Noisy}(L)$ is a regular language.`,
    },
  },
  {
    id: 'ham-dist-n',
    title: 'HamDist_n (Hamming Distance n)',
    aliases: ['\\text{HamDist}_n(L)'],
    category: 'unary-advanced',
    difficulty: 'extended',
    provenance: 'newly-authored',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 10 ★ (Murlak, Niwiński & Rytter)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Given two words $u, w$ of equal length, the Hamming distance $d(u, w)$ is the number of positions where $u$ and $w$ differ. For a fixed $n \in \mathbb{N}$ and a language $L \subseteq \Sigma^*$, prove that the class of regular languages is closed under $\text{HamDist}_n$. (Fixes a minor typo in the source PDF that printed $d(u, v) = n$ instead of $d(u, w) = n$.)`,
    formalDefinition: String.raw`\text{HamDist}_n(L) = \{ w \in \Sigma^* \mid \exists u \in L : |u| = |w| \land d(u, w) = n \}`,
    workedExample: {
      input: String.raw`n = 2,\; \Sigma = \{a, b\},\; L = \{ abba \}`,
      output: String.raw`\text{HamDist}_2(L) = \{ baab, baaa, bbbb, aabb, aaba, abab \}`,
      explanation: String.raw`Every length-4 word differing from $abba$ in exactly $2$ positions (e.g., $d(abba, abab) = 2$) is in $\text{HamDist}_2(L)$. Note $\text{HamDist}_1(L) = \text{Noisy}(L)$ and $\text{HamDist}_0(L) = L$.`,
    },
    hint: String.raw`Generalize $\text{Noisy}(L)$ from $2$ copies to $n + 1$ copies $Q \times \{0, 1, \dots, n\}$, where the counter $k$ records how many mismatches have occurred so far!`,
    intuition: String.raw`Use $n+1$ copies of $D$: state $\langle q, k \rangle$ means $D$ is currently in state $q$ after simulating a prefix $u'$ of the same length as the input read so far, with exactly $k$ positions differing ($0 \leqslant k \leqslant n$). On input $a$, we can either match ($b = a$, staying in copy $k$) or mismatch ($b \neq a$, advancing to copy $k+1$ if $k < n$). Accept in $F \times \{n\}$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Let $n \in \mathbb{N}$ be fixed. Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
      tupleDefinition: String.raw`N = (Q \times \{0, 1, \dots, n\},\; \Sigma,\; \delta',\; \langle q_0, 0 \rangle,\; F \times \{n\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, k \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), k \rangle\} \cup \{ \langle \delta(q, b), k + 1 \rangle \mid b \in \Sigma \land b \neq a \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma,\; 0 \leqslant k < n` },
        { lhs: String.raw`\delta'(\langle q, n \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), n \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, k \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; 0 \leqslant k \leqslant n` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$, all $q, q' \in Q$, and all $k \in \{0, \dots, n\}$: $(\langle q, 0 \rangle, w) \vdash_N^* (\langle q', k \rangle, \varepsilon)$ if, and only if, there exists $u \in \Sigma^*$ such that $|u| = |w|$, $d(u, w) = k$, and $(q, u) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$ (or induction on $|w|$).

**Base case** ($w = \varepsilon$): Since $N$ has no $\varepsilon$-transitions, $(\langle q, 0 \rangle, \varepsilon) \vdash_N^* (\langle q', k \rangle, \varepsilon)$ holds iff $q = q'$ and $k = 0$. Likewise, the unique $u$ with $|u| = 0$ is $u = \varepsilon$, which has $d(\varepsilon, \varepsilon) = 0$ and $(q, \varepsilon) \vdash_D^* (q', \varepsilon) \iff q = q'$.

**Induction step**: Let $w = va$ with $v \in \Sigma^*$ and $a \in \Sigma$, and assume the claim holds for $v$ (IH).
- $\Rightarrow$: Suppose $(\langle q, 0 \rangle, va) \vdash_N^* (\langle q', k \rangle, \varepsilon)$. Since there are no $\varepsilon$-transitions, there exist $r \in Q$ and $j \in \{0, \dots, k\}$ such that $(\langle q, 0 \rangle, va) \vdash_N^* (\langle r, j \rangle, a) \vdash_N (\langle q', k \rangle, \varepsilon)$. By definition of $\delta'$, either:
  - $j = k$ and $q' = \delta(r, a)$: set $b = a$ (so $d(b, a) = 0$); or
  - $j = k - 1$ (with $k \geqslant 1$) and $q' = \delta(r, b)$ for some $b \in \Sigma$ with $b \neq a$ (so $d(b, a) = 1$).
  By IH applied to $(\langle q, 0 \rangle, v) \vdash_N^* (\langle r, j \rangle, \varepsilon)$, there exists $u' \in \Sigma^*$ with $|u'| = |v|$, $d(u', v) = j$, and $(q, u') \vdash_D^* (r, \varepsilon)$. Setting $u = u'b$ gives $|u| = |va| = |w|$, $d(u, w) = d(u', v) + d(b, a) = k$, and $(q, u'b) \vdash_D^* (r, b) \vdash_D (q', \varepsilon)$.
- $\Leftarrow$: Suppose $u \in \Sigma^*$ satisfies $|u| = |va|$, $d(u, va) = k$, and $(q, u) \vdash_D^* (q', \varepsilon)$. Write $u = u'b$ with $|u'| = |v|$ and $b \in \Sigma$. Expanding $(q, u'b) \vdash_D^* (q', \varepsilon)$ yields $r \in Q$ with $(q, u') \vdash_D^* (r, \varepsilon)$ and $\delta(r, b) = q'$. Let $j = d(u', v)$. By IH, $(\langle q, 0 \rangle, v) \vdash_N^* (\langle r, j \rangle, \varepsilon)$. If $b = a$, then $j = k$ and $\langle q', k \rangle \in \delta'(\langle r, k \rangle, a)$; if $b \neq a$, then $j = k - 1 < n$ and $\langle q', k \rangle \in \delta'(\langle r, k - 1 \rangle, a)$. In both cases $(\langle q, 0 \rangle, va) \vdash_N^* (\langle r, j \rangle, a) \vdash_N (\langle q', k \rangle, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 0 \rangle, w) \vdash_N^* (\langle q_f, n \rangle, \varepsilon)$. By the auxiliary lemma (with $k = n$), there exists $u \in \Sigma^*$ such that $|u| = |w|$, $d(u, w) = n$, and $(q_0, u) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $u \in \mathcal{L}(D) = L$, and hence by definition of $\text{HamDist}_n$, $w \in \text{HamDist}_n(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{HamDist}_n(L)$. By definition of $\text{HamDist}_n$, there exists $u \in L = \mathcal{L}(D)$ such that $|u| = |w|$ and $d(u, w) = n$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, u) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma (with $k = n$), it follows that $(\langle q_0, 0 \rangle, w) \vdash_N^* (\langle q_f, n \rangle, \varepsilon)$. Since $\langle q_f, n \rangle \in F \times \{n\}$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{HamDist}_n(L)$, it follows that $\text{HamDist}_n(L)$ is regular.`,
    },
  },
  {
    id: 'sticky-key',
    title: 'StickyKey',
    aliases: ['\\text{StickyKey}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['multi-copy', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 12', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{StickyKey}(L)$ consisting of all words obtained by duplicating exactly one symbol of a word in $L$ (as if a keyboard key stuck once). Prove that the class of regular languages is closed under $\text{StickyKey}$.`,
    formalDefinition: String.raw`\text{StickyKey}(L) = \{ uxxv \mid u, v \in \Sigma^* \land x \in \Sigma \land uxv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ab, c, \varepsilon \}`,
      output: String.raw`\text{StickyKey}(L) = \{ aab, abb, cc \}`,
      explanation: String.raw`Duplicating $a$ or $b$ in $ab$ yields $aab$ or $abb$; duplicating $c$ yields $cc$; $\varepsilon$ has no symbol to duplicate.`,
    },
    hint: String.raw`Use 2 copies of $D$ plus an intermediate memory layer $Q \times \Sigma$: on reading the first $x$ in copy 1, nondeterministically move to $\langle \delta(q, x), x \rangle$, where the next symbol **must** be the same $x$ to enter copy 2 without advancing $D$ again!`,
    intuition: String.raw`The NFA works in three stages:
- **Copy 1** ($\langle q, 1 \rangle$): reads $u$ simulating $D$. Upon reading a symbol $x$, it may either stay in copy 1 or decide that $x$ is the sticky key—advancing $D$ to $q' = \delta(q, x)$ and jumping to an intermediate memory state $\langle q', \text{mem}, x \rangle$.
- **Middle memory layer** ($\langle q', \text{mem}, x \rangle$): expects the duplicate symbol $x$ and moves to $\langle q', 2 \rangle$ *without* advancing $D$'s state.
- **Copy 2** ($\langle q, 2 \rangle$): reads $v$ simulating $D$ and accepts in $F \times \{2\}$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $L$. (Using distinct stage tags $1, 2$ and $\text{mid}$, assume $1, 2 \notin \Sigma$ or tag the middle layer explicitly as $Q \times \{\text{mid}\} \times \Sigma$ so the three sets are pairwise disjoint.)`,
      tupleDefinition: String.raw`N = (Q', \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{2\}) \quad \text{where } Q' = (Q \times \{1, 2\}) \cup (Q \times \{\text{mid}\} \times \Sigma)`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\{ \langle \delta(q, a), 1 \rangle,\; \langle \delta(q, a), \text{mid}, a \rangle \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, \text{mid}, x \rangle, x)`, rhs: String.raw`\{ \langle q, 2 \rangle \}`, condition: String.raw`\text{for all } q \in Q,\; x \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, \text{mid}, x \rangle, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; x, a \in \Sigma \text{ with } a \neq x` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\{ \langle \delta(q, a), 2 \rangle \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(s, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } s \in Q'` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. By the structure of $N$ (since by definition of $\delta'$ there are no $\varepsilon$-transitions, copy 1 can only reach copy 2 through a single state $\langle q', \text{mid}, x \rangle$, and that state only accepts symbol $x$), there exist $u, v \in \Sigma^*$, $x \in \Sigma$ with $w = uxxv$, and states $q, q' \in Q$ such that
$$(\langle q_0, 1 \rangle, uxxv) \vdash_N^* (\langle q, 1 \rangle, xxv) \vdash_N (\langle q', \text{mid}, x \rangle, xv) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D$ in copies 1 and 2, by properties of $\vdash^*$ (independence of future input) we obtain $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$. Moreover, from $(\langle q, 1 \rangle, xxv) \vdash_N (\langle q', \text{mid}, x \rangle, xv)$, by definition of $\delta'$ we have $q' = \delta(q, x)$, hence by definition of $\vdash_D$, $(q, x) \vdash_D (q', \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields
$$(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon).$$
Thus by definition of $\mathcal{L}$, $uxv \in \mathcal{L}(D) = L$, so by definition of $\text{StickyKey}$, $w = uxxv \in \text{StickyKey}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{StickyKey}(L)$. By definition of $\text{StickyKey}$, there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uxxv$ and $uxv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ such that $(q_0, uxv) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation around $x$ yields states $q, q' \in Q$ with
$$(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon).$$
By definition of $\vdash_D$, we have $q' = \delta(q, x)$, and by properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$. By definition of $\delta'$, we have $\langle q', \text{mid}, x \rangle \in \delta'(\langle q, 1 \rangle, x)$ and $\langle q', 2 \rangle \in \delta'(\langle q', \text{mid}, x \rangle, x)$, while since $N$ inherits the transitions of $D$ in copies 1 and 2, we have $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$. Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields the accepting computation
$$(\langle q_0, 1 \rangle, uxxv) \vdash_N^* (\langle q, 1 \rangle, xxv) \vdash_N (\langle q', \text{mid}, x \rangle, xv) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $\langle q_f, 2 \rangle \in F \times \{2\}$, by definition of $\mathcal{L}$ it follows that $w = uxxv \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{StickyKey}(L)$, it follows that $\text{StickyKey}(L)$ is regular.`,
    },
  },
  {
    id: 'echo',
    title: 'Echo',
    aliases: ['\\text{Echo}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['new-start-final', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 27 (Exam 25-26 — Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026', isExam: true },
    ],
    statementProse: String.raw`Let $\Sigma = \{0, 1\}$ (or any finite alphabet $\Sigma$) and define for a language $L \subseteq \Sigma^*$ the language $\text{Echo}(L)$ that repeats the last symbol of any non-empty word in $L$ one or more times ($x \mapsto xx^n$ for $n \geqslant 0$). Prove that the class of regular languages is closed under $\text{Echo}$.`,
    formalDefinition: String.raw`\text{Echo}(L) = \{ vxx^n \mid v \in \Sigma^* \land x \in \Sigma \land n \geqslant 0 \land vx \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, 0, 01 \}`,
      output: String.raw`\text{Echo}(L) = \{ 0, 00, 000, \dots \} \cup \{ 01, 011, 0111, \dots \}`,
      explanation: String.raw`$\varepsilon$ has no last symbol to echo so $\varepsilon \notin \text{Echo}(L)$; $0$ echoes to $0^+$, and $01$ echoes to $01^+$.`,
    },
    hint: String.raw`Add one fresh final state $f_x$ per symbol $x \in \Sigma$ with a single self-loop on $x$. From any $q \in Q$, if $\delta(q, x) \in F$, also allow an $x$-transition directly into $f_x$!`,
    intuition: String.raw`You CANNOT just add self-loops directly on $F$ (that could accept $\varepsilon$ or echo the wrong symbol!). Instead, add fresh final states $f_0, f_1$ (or one fresh state per $x \in \Sigma$) where $f_x$ has only a self-loop on $x$. Whenever reading $x$ from $q$ reaches $F$ in $D$, allow $N$ to nondeterministically branch into $f_x$ on $x$, after which it may repeat $x$ zero or more times.`,
    construction: {
      label: 'Construction 1: General Alphabet Σ (Official 2026 Generalized)',
      model: 'NFA',
      assumptions: String.raw`Let $L \subseteq \Sigma^*$ be a regular language and consider a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$. Without loss of generality, assume that $Q \cap \Sigma = \emptyset$ (or use fresh tagged states $\{f_x \mid x \in \Sigma\}$ disjoint from $Q$).`,
      tupleDefinition: String.raw`N = (Q \cup \{f_x \mid x \in \Sigma\},\; \Sigma,\; \delta',\; q_0,\; \{f_x \mid x \in \Sigma\}) \quad \text{with all } f_x \notin Q \text{ fresh and distinct}`,
      transitions: [
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ with } \delta(q, a) \notin F` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a), f_a\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ with } \delta(q, a) \in F` },
        { lhs: String.raw`\delta'(f_x, x)`, rhs: String.raw`\{f_x\}`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(f_x, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } x, a \in \Sigma \text{ with } a \neq x` },
        { lhs: String.raw`\delta'(s, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } s \in Q \cup \{f_x \mid x \in \Sigma\}` },
      ],
      notes: String.raw`Setting $\Sigma = \{0, 1\}$ gives the exact 2-state $\{f_0, f_1\}$ construction from the 2025–26 Exam official solution.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there is $x \in \Sigma$ such that $(q_0, w) \vdash_N^* (f_x, \varepsilon)$. By the structure of $N$, observe that: (1) $q_0$ is not accepting in $N$, (2) by definition of $\delta'$, $f_x$ can only be reached by an $x$-transition from a state $q \in Q$ such that $\delta(q, x) \in F$, and (3) from $f_x$ there are only $x$-transitions back to $f_x$. Hence this NFA computation has the form
$$(q_0, vxx^n) \vdash_N^* (q, xx^n) \vdash_N (f_x, x^n) \vdash_N^* (f_x, \varepsilon)$$
for some $q \in Q$, $v \in \Sigma^*$, and $n \geqslant 0$ with $w = vxx^n$. Since $N$ inherits the transitions of $D$ on $Q$, from $(q_0, vxx^n) \vdash_N^* (q, xx^n)$ it follows by properties of $\vdash^*$ (independence of future input) that $(q_0, v) \vdash_D^* (q, \varepsilon)$. From $(q, xx^n) \vdash_N (f_x, x^n)$, it follows by definition of $\delta'$ that $\delta(q, x) \in F$, so there exists $q_f \in F$ with $(q, x) \vdash_D (q_f, \varepsilon)$ by definition of $\vdash_D$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, vx) \vdash_D^* (q, x) \vdash_D (q_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $vx \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{Echo}$, $w = vxx^n \in \text{Echo}(L)$ as needed.`,
      supersetProof: String.raw`Let $w \in \text{Echo}(L)$. By definition of $\text{Echo}$, there exist $v \in \Sigma^*$, $x \in \Sigma$, and $n \geqslant 0$ such that $w = vxx^n$ and $vx \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ with $(q_0, vx) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation before the last symbol yields some $q \in Q$ such that $(q_0, vx) \vdash_D^* (q, x) \vdash_D (q_f, \varepsilon)$. By definition of $\vdash_D$, we have $\delta(q, x) = q_f \in F$, and by properties of $\vdash_D^*$ (independence of future input), $(q_0, v) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$, we obtain $(q_0, v) \vdash_N^* (q, \varepsilon)$, and by definition of $\delta'$ we have $f_x \in \delta'(q, x)$ (giving $(q, xx^n) \vdash_N (f_x, x^n)$) and $\delta'(f_x, x) = \{f_x\}$ (so repeating this $x$-loop $n$ times gives $(f_x, x^n) \vdash_N^* (f_x, \varepsilon)$). Combining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields
$$(q_0, vxx^n) \vdash_N^* (q, xx^n) \vdash_N (f_x, x^n) \vdash_N^* (f_x, \varepsilon)$$
with $f_x \in F'$, hence by definition of $\mathcal{L}$, $w = vxx^n \in \mathcal{L}(N)$ as required.`,
      conclusion: String.raw`Thus, NFA $N$ accepts $\text{Echo}(L)$. Therefore $\text{Echo}(L)$ is a regular language.`,
    },
    alternativeSolutions: [
      {
        title: 'Concrete Alphabet Σ = {0, 1} (Exam 25-26 Solution)',
        intuition: String.raw`For the binary exam version $\Sigma = \{0, 1\}$, we explicitly add two fresh final states $f_0$ (with $0$-loop) and $f_1$ (with $1$-loop).`,
        construction: {
          label: 'Exam 25-26 Concrete Binary NFA (Σ = {0, 1})',
          model: 'NFA',
          assumptions: String.raw`Let $\Sigma = \{0, 1\}$ and pick DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
          tupleDefinition: String.raw`N = (Q \cup \{f_0, f_1\},\; \{0, 1\},\; \delta',\; q_0,\; \{f_0, f_1\}) \quad \text{where } f_0, f_1 \notin Q \text{ are fresh}`,
          transitions: [
            { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for } q \in Q,\; a \in \{0, 1\} \text{ if } \delta(q, a) \notin F` },
            { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a), f_a\}`, condition: String.raw`\text{for } q \in Q,\; a \in \{0, 1\} \text{ if } \delta(q, a) \in F` },
            { lhs: String.raw`\delta'(f_0, 0)`, rhs: String.raw`\{f_0\}`, condition: String.raw`\delta'(f_0, 1) = \emptyset` },
            { lhs: String.raw`\delta'(f_1, 1)`, rhs: String.raw`\{f_1\}`, condition: String.raw`\delta'(f_1, 0) = \emptyset` },
            { lhs: String.raw`\delta'(s, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } s \in Q \cup \{f_0, f_1\}` },
          ],
        },
        proof: {
          kind: 'equivalence',
          subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there is $b \in \{0, 1\}$ such that $(q_0, w) \vdash_N^* (f_b, \varepsilon)$. By the structure of $N$, this computation decomposes as $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$ for some $q \in Q$, $v \in \Sigma^*$, and $n \geqslant 0$ with $w = vbb^n$. Since $N$ inherits $D$'s transitions on $Q$, by properties of $\vdash^*$ (independence of future input) we have $(q_0, v) \vdash_D^* (q, \varepsilon)$, and by definition of $\delta'$ we have $\delta(q, b) \in F$, so by definition of $\vdash_D$, $(q, b) \vdash_D (q_f, \varepsilon)$ for some $q_f \in F$. Combining these by properties of $\vdash_D^*$ yields $(q_0, vb) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $vb \in \mathcal{L}(D) = L$, and hence by definition of $\text{Echo}$, $w = vbb^n \in \text{Echo}(L)$.`,
          supersetProof: String.raw`Let $w \in \text{Echo}(L)$. By definition of $\text{Echo}$, there exist $v \in \Sigma^*$, $b \in \{0, 1\}$, and $n \geqslant 0$ with $w = vbb^n$ and $vb \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, vb) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields $q \in Q$ with $(q_0, vb) \vdash_D^* (q, b) \vdash_D (q_f, \varepsilon)$. By definition of $\vdash_D$, $\delta(q, b) = q_f \in F$, and by properties of $\vdash_D^*$ (independence of future input), $(q_0, v) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$ and by definition of $\delta'$ both $f_b \in \delta'(q, b)$ and $\delta'(f_b, b) = \{f_b\}$, combining these by properties of $\vdash_N^*$ yields $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$ with $f_b \in F'$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(N)$.`,
          conclusion: String.raw`Hence $\mathcal{L}(N) = \text{Echo}(L)$, so $\text{Echo}(L)$ is regular.`,
        },
      },
    ],
  },
  {
    id: 'stutter',
    title: 'Stutter',
    aliases: ['\\text{Stutter}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 28 (Resit 25-26)', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026', isExam: true },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Stutter}(L)$ that repeats the **first** symbol of any non-empty word in $L$ one or more times ($xv \mapsto xx^n v$ for $n \geqslant 0$). Prove that the class of regular languages is closed under $\text{Stutter}$.`,
    formalDefinition: String.raw`\text{Stutter}(L) = \{ xx^n v \mid v \in \Sigma^* \land x \in \Sigma \land n \geqslant 0 \land xv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, 01, 1 \}`,
      output: String.raw`\text{Stutter}(L) = \{ 01, 001, 0001, \dots \} \cup \{ 1, 11, 111, \dots \}`,
      explanation: String.raw`$\varepsilon$ has no first symbol so $\varepsilon \notin \text{Stutter}(L)$; $01$ stutters to $0^+ 1$; $1$ stutters to $1^+$.`,
    },
    hint: String.raw`Dual of $\text{Echo}(L)$: add a fresh start state $q_0'$ and one stuttering state $s_x$ per symbol $x \in \Sigma$. On first symbol $x$, move $q_0' \xrightarrow{x} s_x$, loop on $x$ at $s_x$, and $\varepsilon$-jump from $s_x$ to $\delta(q_0, x)$!`,
    intuition: String.raw`From a fresh initial state $q_0'$, reading the first symbol $x \in \Sigma$ enters a dedicated state $s_x$ that has an $x$-self-loop (consuming the extra $x^n$) and an $\varepsilon$-transition to $\delta(q_0, x)$ inside $D$. Once inside $D$, it reads $v$ normally and accepts in $F$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$.`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\} \cup \{s_x \mid x \in \Sigma\},\; \Sigma,\; \delta',\; q_0',\; F) \quad \text{where } q_0' \text{ and all } s_x \text{ are fresh and pairwise distinct}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', x)`, rhs: String.raw`\{s_x\}`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`` },
        { lhs: String.raw`\delta'(s_x, x)`, rhs: String.raw`\{s_x\}`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(s_x, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } x, a \in \Sigma \text{ with } a \neq x` },
        { lhs: String.raw`\delta'(s_x, \varepsilon)`, rhs: String.raw`\{\delta(q_0, x)\}`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0', w) \vdash_N^* (q_f, \varepsilon)$. By the structure of $N$ (since $q_0' \notin F$, $q_0'$ has no $\varepsilon$-transitions, and at $s_x$ the NFA can only loop on $x$ before taking the $\varepsilon$-transition into $Q$), the first step must consume some symbol $x \in \Sigma$ into $s_x$, loop on $x$ some $n \geqslant 0$ times, take the $\varepsilon$-transition to $q \in Q$, and read the remaining suffix $v \in \Sigma^*$ inside $Q$. More precisely, there exist $x \in \Sigma$, $n \geqslant 0$, $v \in \Sigma^*$ with $w = xx^n v$, and $q \in Q$ such that
$$(q_0', xx^n v) \vdash_N (s_x, x^n v) \vdash_N^* (s_x, v) \vdash_N (q, v) \vdash_N^* (q_f, \varepsilon).$$
From $(s_x, v) \vdash_N (q, v)$, by definition of $\delta'$ we have $q = \delta(q_0, x)$, so by definition of $\vdash_D$, $(q_0, x) \vdash_D (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$, $(q, v) \vdash_N^* (q_f, \varepsilon)$ implies $(q, v) \vdash_D^* (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, xv) \vdash_D (q, v) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $xv \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{Stutter}$, $w = xx^n v \in \text{Stutter}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Stutter}(L)$. By definition of $\text{Stutter}$, there exist $x \in \Sigma$, $n \geqslant 0$, and $v \in \Sigma^*$ such that $w = xx^n v$ and $xv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, xv) \vdash_D^* (q_f, \varepsilon)$. Expanding the first step yields $q \in Q$ such that $(q_0, xv) \vdash_D (q, v) \vdash_D^* (q_f, \varepsilon)$, where by definition of $\vdash_D$, $q = \delta(q_0, x)$. By definition of $\delta'$, we have $(q_0', xx^n v) \vdash_N (s_x, x^n v)$, taking the $x$-loop $n$ times gives $(s_x, x^n v) \vdash_N^* (s_x, v)$, and the $\varepsilon$-transition gives $(s_x, v) \vdash_N (q, v)$; moreover, since $N$ inherits $D$'s transitions on $Q$, we have $(q, v) \vdash_N^* (q_f, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ yields
$$(q_0', xx^n v) \vdash_N (s_x, x^n v) \vdash_N^* (s_x, v) \vdash_N (q, v) \vdash_N^* (q_f, \varepsilon)$$
with $q_f \in F$, so by definition of $\mathcal{L}$, $w = xx^n v \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Stutter}(L)$, it follows that $\text{Stutter}(L)$ is a regular language.`,
    },
  },
  {
    id: 'multidip',
    title: 'Multidip',
    aliases: ['\\text{Multidip}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 11 (Official 2026)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Multidip}(L)$ of all words in $L$ that also have a **proper** prefix in $L$ (i.e., $D$ visits an accepting state at least twice along the run). Prove that the class of regular languages is closed under $\text{Multidip}$.`,
    formalDefinition: String.raw`\text{Multidip}(L) = \{ uv \mid u, v \in \Sigma^* \land v \neq \varepsilon \land u \in L \land uv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ a, ab, abb, c \}`,
      output: String.raw`\text{Multidip}(L) = \{ ab, abb \}`,
      explanation: String.raw`$ab$ has proper prefix $a \in L$; $abb$ has proper prefixes $a, ab \in L$; neither $a$ nor $c$ has a proper prefix in $L$ (since $\varepsilon \notin L$).`,
    },
    hint: String.raw`You can build a **DFA** on $Q \times \{1, 2\}$! Stay in copy 1 until you leave an accepting state $q \in F$ on some symbol $a \in \Sigma$, at which point switch permanently to copy 2!`,
    intuition: String.raw`A word $w$ is in $\text{Multidip}(L)$ iff $D$'s run on $w$ hits an accepting state $q \in F$ strictly before the end of $w$ (so at least one more symbol $a$ is read after hitting $q$) and ends in $F$. Using a 2-copy **DFA**, any transition *out* of $\langle q, 1 \rangle$ with $q \in F$ switches to copy 2 (recording that we already dipped into $F$ and read at least one further symbol), and we accept in $F \times \{2\}$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Let $L$ be a regular language. Choose a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`D' = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{2\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\langle \delta(q, a), 1 \rangle`, condition: String.raw`\text{for all } q \in Q \setminus F,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\langle \delta(q, a), 2 \rangle`, condition: String.raw`\text{for all } q \in F,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\langle \delta(q, a), 2 \rangle`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
      ],
      notes: String.raw`Fixes two minor typos in the official PDF (bundleselectedsolutions1.pdf p. 12): replaces $b \in \Sigma$ with $a \in \Sigma$ in the side conditions and fixes the second bullet label from $\subseteq$ to $\supseteq$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_{D'}^* (\langle q_f, 2 \rangle, \varepsilon)$. By the structure of $D'$ (and by definition of $\delta'$), every accepting computation in $D'$ must move from a state labelled $1$ to a state labelled $2$ exactly once, via some symbol transition leaving a state in $F \times \{1\}$. Thus there exist $q \in F$, $q' \in Q$, $u, v \in \Sigma^*$, and $a \in \Sigma$ with $w = uav$ such that
$$(\langle q_0, 1 \rangle, uav) \vdash_{D'}^* (\langle q, 1 \rangle, av) \vdash_{D'} (\langle q', 2 \rangle, v) \vdash_{D'}^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $D'$ inherits the transitions of $D$ in the first component, by properties of $\vdash^*$ (independence of future input) and definition of $\delta'$ we have $(q_0, u) \vdash_D^* (q, \varepsilon)$, $(q, a) \vdash_D (q', \varepsilon)$, and $(q', v) \vdash_D^* (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, uav) \vdash_D^* (q, av) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$ with both $q \in F$ and $q_f \in F$. Hence by definition of $\mathcal{L}$, $u \in \mathcal{L}(D) = L$ and $uav \in \mathcal{L}(D) = L$. Since $av \neq \varepsilon$, by definition of $\text{Multidip}$ we have shown $w = u(av) \in \text{Multidip}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Multidip}(L)$. By definition of $\text{Multidip}$, there exist $u, v \in \Sigma^*$ such that $w = uv$, $v \neq \varepsilon$, $u \in L$, and $uv \in L$. Take the **shortest** prefix $u$ of $w$ such that $u \in L$ and $w = uv$ with $v \neq \varepsilon$ (so no proper prefix of $u$ is in $L$). Since $v \neq \varepsilon$, write $v = av'$ for some $a \in \Sigma$ and $v' \in \Sigma^*$. Because $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exists $q_f \in F$ with $(q_0, uav') \vdash_D^* (q_f, \varepsilon)$. Expanding this computation yields some $q \in Q$ such that $(q_0, uav') \vdash_D^* (q, av') \vdash_D (\delta(q, a), v') \vdash_D^* (q_f, \varepsilon)$. By properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$, so since $u \in \mathcal{L}(D)$ and $D$ is deterministic, by definition of $\mathcal{L}$ we have $q \in F$, while every state visited strictly before $q$ is in $Q \setminus F$ by minimality of $u$. By definition of $\delta'$ (and since $D'$ inherits the transitions of $D$ in the first component), $D'$ stays in copy 1 throughout $u$, transitions to copy 2 on $a$, and stays in copy 2 throughout $v'$; chaining these by properties of $\vdash_{D'}^*$ yields
$$(\langle q_0, 1 \rangle, uav') \vdash_{D'}^* (\langle q, 1 \rangle, av') \vdash_{D'} (\langle \delta(q, a), 2 \rangle, v') \vdash_{D'}^* (\langle q_f, 2 \rangle, \varepsilon).$$
Since $\langle q_f, 2 \rangle \in F \times \{2\}$, by definition of $\mathcal{L}$ it follows that $w = uav' \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`We have shown that there is a DFA that accepts $\text{Multidip}(L)$, hence $\text{Multidip}(L)$ is regular.`,
    },
  },
  {
    id: 'matryoshka',
    title: 'Matryoshka',
    aliases: ['\\text{Matryoshka}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['multi-copy', 'product'],
    sources: [
      { label: 'Bundle 1 Ex. 19', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$, the language $\text{Matryoshka}(L)$ consists of all words in $L$ that contain a substring (possibly empty or the whole word) which is also in $L$. Prove that the class of regular languages is closed under $\text{Matryoshka}$.`,
    formalDefinition: String.raw`\text{Matryoshka}(L) = \{ uvw \mid u, v, w \in \Sigma^* \land v \in L \land uvw \in L \}`,
    workedExample: {
      input: String.raw`L = \{ ab, cabd, aa \}`,
      output: String.raw`\text{Matryoshka}(L) = \{ ab, cabd, aa \}`,
      explanation: String.raw`Every word in $L$ is a trivial substring of itself ($u = w = \varepsilon$), wait—notice that for $u = w = \varepsilon$, $v = x \in L \implies x \in \text{Matryoshka}(L)$! Indeed $\text{Matryoshka}(L) = L$! (See note below for both the trivial observation AND the general 3-stage product NFA that also works for the two-language version $\{uvw \in A \mid v \in B\}$!)`,
    },
    hint: String.raw`Careful! Read the quantifiers: $u, v, w \in \Sigma^*$ are allowed to be $\varepsilon$, so actually $\text{Matryoshka}(L) = L$! Even better, a 3-stage product NFA $(Q \times \{1\}) \cup (Q \times Q \times \{2\}) \cup (Q \times \{3\})$ also directly verifies $uvw \in L \land v \in L$ (and immediately generalizes to $v \in B$ or $uw \neq \varepsilon$).`,
    intuition: String.raw`There are two valid approaches!
1. **Direct 3-stage product NFA** (the intended proof-by-construction pattern, which also works verbatim if the inner word is from a second language $B$): stage 1 simulates $D$ on $u$; $\varepsilon$-jump to stage 2 which runs **two copies** of $D$ in parallel (continuing $uvw$ in track 1 while starting a fresh run of $D$ on $v$ from $q_0$ in track 2); once track 2 hits $F$, $\varepsilon$-jump to stage 3 which finishes $w$ on track 1 and accepts in $F \times \{3\}$.
2. **Short algebraic observation** (shown as Alternative Solution): because $u = \varepsilon, w = \varepsilon$ is permitted by $u, v, w \in \Sigma^*$, we in fact have $\text{Matryoshka}(L) = L$, which is already regular!`,
    construction: {
      label: 'Construction 1: 3-Stage Product NFA (General Pattern)',
      model: 'NFA',
      assumptions: String.raw`Suppose $L$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that recognizes $L$.`,
      tupleDefinition: String.raw`N = (Q', \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{3\}) \quad \text{where } Q' = (Q \times \{1\}) \cup (Q \times Q \times \{2\}) \cup (Q \times \{3\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle p, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta(p, a), 1 \rangle\}`, condition: String.raw`\text{for all } p \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, 1 \rangle, \varepsilon)`, rhs: String.raw`\{\langle p, q_0, 2 \rangle\}`, condition: String.raw`\text{for all } p \in Q` },
        { lhs: String.raw`\delta'(\langle p, q, 2 \rangle, a)`, rhs: String.raw`\{\langle \delta(p, a), \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } p, q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\{\langle p, 3 \rangle\}`, condition: String.raw`\text{for all } p \in Q,\; q \in F` },
        { lhs: String.raw`\delta'(\langle p, q, 2 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in Q,\; q \in Q \setminus F` },
        { lhs: String.raw`\delta'(\langle p, 3 \rangle, a)`, rhs: String.raw`\{\langle \delta(p, a), 3 \rangle\}`, condition: String.raw`\text{for all } p \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle p, 3 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } p \in Q` },
      ],
      notes: String.raw`Notice that this 3-stage NFA proves $\mathcal{L}(N) = \{ uvw \mid v \in L \land uvw \in L \}$ constructively and immediately extends to $\{ uvw \in A \mid v \in B \}$ (substring containment of $B$ inside $A$) or to requiring $uw \neq \varepsilon$ (proper nested doll).`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $z \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $p_f \in F$ such that $(\langle q_0, 1 \rangle, z) \vdash_N^* (\langle p_f, 3 \rangle, \varepsilon)$. By the structure of $N$ (strictly staged $1 \to 2 \to 3$, where by definition of $\delta'$ the stage $2 \to 3$ $\varepsilon$-transition is only allowed when the second coordinate is in $F$), there exist $u, v, w \in \Sigma^*$ with $z = uvw$, states $p_1, p_2 \in Q$, and a state $q_f \in F$ such that
$$(\langle q_0, 1 \rangle, uvw) \vdash_N^* (\langle p_1, 1 \rangle, vw) \vdash_N (\langle p_1, q_0, 2 \rangle, vw) \vdash_N^* (\langle p_2, q_f, 2 \rangle, w) \vdash_N (\langle p_2, 3 \rangle, w) \vdash_N^* (\langle p_f, 3 \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D$ in the first coordinate across all three stages and in the second coordinate throughout stage 2, by properties of $\vdash^*$ (independence of future input) we obtain $(q_0, u) \vdash_D^* (p_1, \varepsilon)$, $(p_1, v) \vdash_D^* (p_2, \varepsilon)$, $(p_2, w) \vdash_D^* (p_f, \varepsilon)$, and $(q_0, v) \vdash_D^* (q_f, \varepsilon)$. Combining the first three runs by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, uvw) \vdash_D^* (p_1, vw) \vdash_D^* (p_2, w) \vdash_D^* (p_f, \varepsilon)$, so by definition of $\mathcal{L}$, $uvw \in \mathcal{L}(D) = L$; and since $q_f \in F$, by definition of $\mathcal{L}$ we also have $v \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{Matryoshka}$, $z = uvw \in \text{Matryoshka}(L)$ as required.`,
      supersetProof: String.raw`Let $z \in \text{Matryoshka}(L)$. By definition of $\text{Matryoshka}$, there exist $u, v, w \in \Sigma^*$ such that $z = uvw$, $v \in L$, and $uvw \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exist $p_f, q_f \in F$ such that $(q_0, uvw) \vdash_D^* (p_f, \varepsilon)$ and $(q_0, v) \vdash_D^* (q_f, \varepsilon)$. Expanding the first computation yields states $p_1, p_2 \in Q$ with $(q_0, uvw) \vdash_D^* (p_1, vw) \vdash_D^* (p_2, w) \vdash_D^* (p_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (p_1, \varepsilon)$, $(p_1, v) \vdash_D^* (p_2, \varepsilon)$, and $(p_2, w) \vdash_D^* (p_f, \varepsilon)$. By definition of $\delta'$ (for the two $\varepsilon$-transitions, using $q_f \in F$ for $2 \to 3$) and since $N$ inherits the transitions of $D$ in all three stages, chaining these segments by properties of $\vdash_N^*$ produces the accepting computation
$$(\langle q_0, 1 \rangle, uvw) \vdash_N^* (\langle p_1, 1 \rangle, vw) \vdash_N (\langle p_1, q_0, 2 \rangle, vw) \vdash_N^* (\langle p_2, q_f, 2 \rangle, w) \vdash_N (\langle p_2, 3 \rangle, w) \vdash_N^* (\langle p_f, 3 \rangle, \varepsilon).$$
Since $\langle p_f, 3 \rangle \in F \times \{3\}$, by definition of $\mathcal{L}$ it follows that $z = uvw \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Matryoshka}(L)$, it follows that $\text{Matryoshka}(L)$ is regular.`,
    },
    alternativeSolutions: [
      {
        title: 'Shortcut: Matryoshka(L) = L (Because u = w = ε is Allowed!)',
        intuition: String.raw`Read the definition carefully: for any $x \in L$, choosing $u = \varepsilon$, $v = x$, $w = \varepsilon$ satisfies $v \in L$ and $uvw = x \in L$. Conversely, every $uvw \in \text{Matryoshka}(L)$ satisfies $uvw \in L$. Hence $\text{Matryoshka}(L) = L$!`,
        construction: {
          label: 'Direct Observation: D itself accepts Matryoshka(L)',
          model: 'DFA',
          assumptions: String.raw`Let $L$ be regular and pick DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$.`,
          tupleDefinition: String.raw`D \text{ itself already recognizes } \text{Matryoshka}(L) = L`,
          transitions: [
            { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
          ],
          notes: String.raw`Note that if the exercise intended a *strict* nested doll ($uw \neq \varepsilon$), then one uses Construction 1 with a boolean bit recording that at least one symbol was read in stage 1 or stage 3.`,
        },
        proof: {
          kind: 'equivalence',
          subsetProof: String.raw`Let $x \in \mathcal{L}(D) = L$. Taking $u = \varepsilon$, $v = x$, and $w = \varepsilon$, we have $u, v, w \in \Sigma^*$, $v = x \in L$, and $uvw = x \in L$. Thus by definition of $\text{Matryoshka}$, $x \in \text{Matryoshka}(L)$.`,
          supersetProof: String.raw`Let $x \in \text{Matryoshka}(L)$. By definition of $\text{Matryoshka}$, there exist $u, v, w \in \Sigma^*$ such that $x = uvw$ and $uvw \in L = \mathcal{L}(D)$, so immediately $x \in \mathcal{L}(D)$.`,
          conclusion: String.raw`Thus $\text{Matryoshka}(L) = L$, which is regular by assumption.`,
        },
      },
    ],
  },
  {
    id: 'no-prefix',
    title: 'NO-PREFIX',
    aliases: ['\\text{NO-PREFIX}(A)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final'],
    sources: [
      { label: 'Collected Exam-Level Questions Q1a (Sipser 1.45 / 1.40)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`Show that the class of regular languages is closed under $\text{NO-PREFIX}$, which keeps only those words in $A$ that have no proper prefix in $A$.`,
    formalDefinition: String.raw`\text{NO-PREFIX}(A) = \{ w \in A \mid \text{no proper prefix of } w \text{ is a member of } A \} = \{ w \in A \mid \neg \exists u, v \in \Sigma^* : w = uv \land v \neq \varepsilon \land u \in A \}`,
    workedExample: {
      input: String.raw`A = \{ a, ab, b, ba, bbb \}`,
      output: String.raw`\text{NO-PREFIX}(A) = \{ a, b \}`,
      explanation: String.raw`$ab$ has proper prefix $a \in A$, and $ba, bbb$ have proper prefix $b \in A$, so only $a$ and $b$ survive. Note if $\varepsilon \in A$, then $\text{NO-PREFIX}(A) = \{\varepsilon\}$.`,
    },
    hint: String.raw`Modify DFA $D$ by adding a fresh non-accepting trap/sink state $q_{\text{sink}}$ and redirecting **all** outgoing transitions from every accepting state $q \in F$ into $q_{\text{sink}}$!`,
    intuition: String.raw`A word $w \in A$ has no proper prefix in $A$ iff the computation of $D$ on $w$ enters an accepting state for the *first* time at the very end of $w$. By redirecting all transitions leaving any $q \in F$ into a fresh dead sink state $q_{\text{sink}}$, once $D'$ reaches an accepting state it can never accept a longer extension of that word.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $A \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $A$.`,
      tupleDefinition: String.raw`D' = (Q \cup \{q_{\text{sink}}\},\; \Sigma,\; \delta',\; q_0,\; F) \quad \text{where } q_{\text{sink}} \notin Q \text{ is a fresh trap state}`,
      transitions: [
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q \setminus F,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`q_{\text{sink}}`, condition: String.raw`\text{for all } q \in F,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q_{\text{sink}}, a)`, rhs: String.raw`q_{\text{sink}}`, condition: String.raw`\text{for all } a \in \Sigma` },
      ],
      notes: String.raw`Notice that $\text{NO-PREFIX}(A) = A \setminus \text{Multidip}(A)$! Also works cleanly when $\varepsilon \in A$ ($q_0 \in F$): $\varepsilon$ is accepted in $0$ steps, and any non-empty word immediately enters $q_{\text{sink}}$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, w) \vdash_{D'}^* (q_f, \varepsilon)$. By the structure of $D'$ and definition of $\delta'$ (since $q_{\text{sink}} \notin F$ and has only self-loops), this computation never visits $q_{\text{sink}}$. Consequently, no intermediate configuration strictly before $(q_f, \varepsilon)$ can be in a state from $F$ (otherwise by definition of $\delta'$, the next symbol would send $D'$ into $q_{\text{sink}}$, contradicting $q_f \in F$). Therefore every step taken in $D'$ leaves a state in $Q \setminus F$, where $D'$ inherits the transitions of $D$. Hence $(q_0, w) \vdash_D^* (q_f, \varepsilon)$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D) = A$. Moreover, for any proper prefix $u$ of $w$ (writing $w = uv$ with $v \neq \varepsilon$), expanding $(q_0, uv) \vdash_{D'}^* (q, v) \vdash_{D'}^* (q_f, \varepsilon)$ shows $q \notin F$, and since $D'$ inherits $D$'s transitions along $u$, by properties of $\vdash^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q, \varepsilon)$ with $q \notin F$. Since $D$ is deterministic, by definition of $\mathcal{L}$ we have $u \notin A$. Thus by definition of $\text{NO-PREFIX}$, $w \in \text{NO-PREFIX}(A)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{NO-PREFIX}(A)$. By definition of $\text{NO-PREFIX}$, $w \in A = \mathcal{L}(D)$ and no proper prefix of $w$ is in $A$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, w) \vdash_D^* (q_f, \varepsilon)$. For every proper prefix $u$ of $w$, writing $w = uv$ with $v \neq \varepsilon$ and expanding this computation yields some $q \in Q$ with $(q_0, uv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$, so by properties of $\vdash_D^*$ (independence of future input), $(q_0, u) \vdash_D^* (q, \varepsilon)$; we must have $q \notin F$ (otherwise by definition of $\mathcal{L}$, $u \in \mathcal{L}(D) = A$, contradicting $w \in \text{NO-PREFIX}(A)$). Because by definition of $\delta'$ we have $\delta'(q, a) = \delta(q, a)$ for all $q \in Q \setminus F$ and $a \in \Sigma$, $D'$ inherits every step of $(q_0, w) \vdash_D^* (q_f, \varepsilon)$. Hence $(q_0, w) \vdash_{D'}^* (q_f, \varepsilon)$ with $q_f \in F$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{NO-PREFIX}(A)$, it follows that $\text{NO-PREFIX}(A)$ is regular.`,
    },
  },
  {
    id: 'no-extend',
    title: 'NO-EXTEND',
    aliases: ['\\text{NO-EXTEND}(A)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Collected Exam-Level Questions Q1b (Sipser 1.45 / 1.40)', file: 'automatay3/midterm1/collected-exam-level-questions.pdf', isExam: true },
    ],
    statementProse: String.raw`Show that the class of regular languages is closed under $\text{NO-EXTEND}$, which keeps only those words in $A$ that cannot be extended by any non-empty suffix to form another word in $A$.`,
    formalDefinition: String.raw`\text{NO-EXTEND}(A) = \{ w \in A \mid w \text{ is not a proper prefix of any string in } A \} = \{ w \in A \mid \neg \exists v \in \Sigma^+ : wv \in A \}`,
    workedExample: {
      input: String.raw`A = \{ a, ab, b, ba, bbb \}`,
      output: String.raw`\text{NO-EXTEND}(A) = \{ ab, ba, bbb \}`,
      explanation: String.raw`$a$ extends to $ab \in A$ and $b$ extends to $ba, bbb \in A$; none of $ab, ba, bbb$ is a proper prefix of any other word in $A$.`,
    },
    hint: String.raw`Keep the exact same DFA $D$, and shrink the final set $F$ to only those states $q \in F$ from which **no non-empty string** $v \in \Sigma^+$ can reach $F$!`,
    intuition: String.raw`A word $w$ ending at state $q$ in $D$ has a proper extension $wv \in A$ ($v \neq \varepsilon$) precisely when $q$ can reach some state in $F$ via one or more transitions. So we simply define $F'$ to be the subset of $F$ with no non-empty path back to $F$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $A \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ accept $A$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in F \mid \forall a \in \Sigma\; \forall v \in \Sigma^*\; \forall q_f \in F : \neg ((\delta(q, a), v) \vdash_D^* (q_f, \varepsilon)) \}`,
      transitions: [
        { lhs: String.raw`\delta(q, a)`, rhs: String.raw`\delta(q, a)`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma \text{ (unchanged from } D\text{)}` },
      ],
      notes: String.raw`Equivalently, $F' = \{ q \in F \mid \neg \exists v \in \Sigma^+ \exists q_f \in F : (q, v) \vdash_D^* (q_f, \varepsilon) \}$.`,
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$. Since $D'$ has the same transitions as $D$ and by definition of $F'$ we have $F' \subseteq F$, we obtain $(q_0, w) \vdash_D^* (q, \varepsilon)$ with $q \in F$, so by definition of $\mathcal{L}$, $w \in \mathcal{L}(D) = A$. Now suppose for contradiction that $w$ were a proper prefix of some string in $A$, i.e., there exists $v' \in \Sigma^+$ such that $wv' \in A = \mathcal{L}(D)$. Write $v' = av$ with $a \in \Sigma$ and $v \in \Sigma^*$. By definition of $\mathcal{L}$, there exists $q_f \in F$ with $(q_0, wav) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation and using determinism of $D$ (together with $(q_0, w) \vdash_D^* (q, \varepsilon)$ and definition of $\vdash_D$) gives $(q_0, wav) \vdash_D^* (q, av) \vdash_D (\delta(q, a), v) \vdash_D^* (q_f, \varepsilon)$, contradicting the definition of $F'$ since $q \in F'$. Hence no proper extension of $w$ is in $A$, so by definition of $\text{NO-EXTEND}$, $w \in \text{NO-EXTEND}(A)$.`,
      supersetProof: String.raw`Let $w \in \text{NO-EXTEND}(A)$. By definition of $\text{NO-EXTEND}$, $w \in A = \mathcal{L}(D)$ and no proper extension of $w$ is in $A$. By definition of $\mathcal{L}$, there exists $q \in F$ with $(q_0, w) \vdash_D^* (q, \varepsilon)$. We claim that $q \in F'$. Suppose for contradiction that there exist $a \in \Sigma$, $v \in \Sigma^*$, and $q_f \in F$ such that $(\delta(q, a), v) \vdash_D^* (q_f, \varepsilon)$. By definition of $\vdash_D$ and properties of $\vdash_D^*$ (independence of future input and transitivity), $(q_0, wav) \vdash_D^* (q, av) \vdash_D (\delta(q, a), v) \vdash_D^* (q_f, \varepsilon)$, which by definition of $\mathcal{L}$ implies $wav \in \mathcal{L}(D) = A$. Since $av \neq \varepsilon$, this contradicts $w \in \text{NO-EXTEND}(A)$. Thus by definition of $F'$, $q \in F'$. Since $D'$ has the same transitions as $D$, we have $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$, hence by definition of $\mathcal{L}$, $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{NO-EXTEND}(A)$, it follows that $\text{NO-EXTEND}(A)$ is regular.`,
    },
  },
  {
    id: 'snap',
    title: 'Snap / alt',
    aliases: ['\\text{Snap}(L)', '\\mathit{SNAP}(L)', '\\mathit{alt}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['multi-copy'],
    sources: [
      { label: 'Bundle 1 Ex. 13 / Exercise Sheet 2 Ex. 12', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
      { label: 'Week 2 Solutions Ex. 4* (Q2.4)', file: 'automatay2/2IRR90_exercises_week2_solutions.pdf', year: '2024' },
      { label: 'Extra Exam 2021 (Aug 17, 2022) Q1 (as alt(L))', file: 'automatay3/midterm1/elab-2021-extra.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{Snap}(L)$ (called $\mathit{alt}(L)$ in Extra Exam 2021), which deletes every symbol at an even position from every even-length word in $L$. Prove that the class of regular languages is closed under $\text{Snap}$.`,
    formalDefinition: String.raw`\text{Snap}(L) = \{ x_1 \cdots x_n \mid n \geqslant 0 \land x_1, \dots, x_n \in \Sigma \land \exists y_1, \dots, y_n \in \Sigma : x_1 y_1 x_2 y_2 \cdots x_n y_n \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, ab, abc, abcd \}`,
      output: String.raw`\text{Snap}(L) = \{ \varepsilon, a, ac \}`,
      explanation: String.raw`$\varepsilon \to \varepsilon$ ($n=0$), $ab \to a$, $abcd \to ac$, while odd-length $abc$ contributes nothing.`,
    },
    hint: String.raw`Use two copies $Q \times \{1, 2\}$ that strictly alternate: copy 1 reads an input symbol $a$ and jumps to copy 2; copy 2 makes an $\varepsilon$-transition simulating any skipped symbol $c \in \Sigma$ back to copy 1!`,
    intuition: String.raw`To skip every second symbol, bounce back and forth between two copies of $Q$:
- In **copy 1**, reading symbol $a$ moves to $\langle \delta(q, a), 2 \rangle$ (no $\varepsilon$-transitions allowed).
- In **copy 2**, an $\varepsilon$-transition moves to $\langle \delta(q, c), 1 \rangle$ for any guessed symbol $c \in \Sigma$ (no symbol transitions allowed).
- Accept in $F \times \{1\}$ so every odd-positioned symbol $x_i$ is matched by a skipped even-positioned symbol $y_i$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma,\; \delta',\; \langle q_0, 1 \rangle,\; F \times \{1\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`, rhs: String.raw`\{ \langle \delta(q, c), 1 \rangle \mid c \in \Sigma \}`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $n \geqslant 0$, all $x_1, \dots, x_n \in \Sigma$, and all $q, q' \in Q$: $(\langle q, 1 \rangle, x_1 \cdots x_n) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$ if, and only if, there exist $y_1, \dots, y_n \in \Sigma$ such that $(q, x_1 y_1 \cdots x_n y_n) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by induction on $n$.

**Base case** ($n = 0$): The input is $\varepsilon$. Since $\delta'(\langle q, 1 \rangle, \varepsilon) = \emptyset$, we have $(\langle q, 1 \rangle, \varepsilon) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$ iff $q = q'$, which holds iff $(q, \varepsilon) \vdash_D^* (q', \varepsilon)$.

**Induction step**: Let $n \geqslant 0$ and assume the claim holds for words of length $n$ (IH). Consider $x_1 x_2 \cdots x_{n+1}$ ($x_i \in \Sigma$).
- $\Rightarrow$: Suppose $(\langle q, 1 \rangle, x_1 x_2 \cdots x_{n+1}) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$. Since copy 1 has only symbol transitions into copy 2 and copy 2 has only $\varepsilon$-transitions back into copy 1, the first two steps must be
  $$(\langle q, 1 \rangle, x_1 x_2 \cdots x_{n+1}) \vdash_N (\langle p, 2 \rangle, x_2 \cdots x_{n+1}) \vdash_N (\langle r, 1 \rangle, x_2 \cdots x_{n+1}) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$$
  where $p = \delta(q, x_1)$ and $r = \delta(p, y_1)$ for some $y_1 \in \Sigma$. By IH on $(\langle r, 1 \rangle, x_2 \cdots x_{n+1}) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$, there exist $y_2, \dots, y_{n+1} \in \Sigma$ with $(r, x_2 y_2 \cdots x_{n+1} y_{n+1}) \vdash_D^* (q', \varepsilon)$. Prepending $(q, x_1 y_1) \vdash_D (p, y_1) \vdash_D (r, \varepsilon)$ yields $(q, x_1 y_1 \cdots x_{n+1} y_{n+1}) \vdash_D^* (q', \varepsilon)$.
- $\Leftarrow$: Suppose $(q, x_1 y_1 \cdots x_{n+1} y_{n+1}) \vdash_D^* (q', \varepsilon)$ for some $y_1, \dots, y_{n+1} \in \Sigma$. Expanding the first two steps gives $p = \delta(q, x_1)$ and $r = \delta(p, y_1)$ with $(r, x_2 y_2 \cdots x_{n+1} y_{n+1}) \vdash_D^* (q', \varepsilon)$. By IH, $(\langle r, 1 \rangle, x_2 \cdots x_{n+1}) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$. By definition of $\delta'$, $(\langle q, 1 \rangle, x_1 \cdots x_{n+1}) \vdash_N (\langle p, 2 \rangle, x_2 \cdots x_{n+1}) \vdash_N (\langle r, 1 \rangle, x_2 \cdots x_{n+1}) \vdash_N^* (\langle q', 1 \rangle, \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$ and write $w = x_1 \cdots x_n$ ($n \geqslant 0$, $x_i \in \Sigma$). By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, x_1 \cdots x_n) \vdash_N^* (\langle q_f, 1 \rangle, \varepsilon)$. By the auxiliary lemma, there exist $y_1, \dots, y_n \in \Sigma$ such that $(q_0, x_1 y_1 \cdots x_n y_n) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $x_1 y_1 \cdots x_n y_n \in \mathcal{L}(D) = L$, so by definition of $\text{Snap}$, $w = x_1 \cdots x_n \in \text{Snap}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{Snap}(L)$. By definition of $\text{Snap}$, $w = x_1 \cdots x_n$ for some $n \geqslant 0$ and $x_1, \dots, x_n \in \Sigma$, and there exist $y_1, \dots, y_n \in \Sigma$ such that $x_1 y_1 \cdots x_n y_n \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, there exists $q_f \in F$ with $(q_0, x_1 y_1 \cdots x_n y_n) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, it follows that $(\langle q_0, 1 \rangle, x_1 \cdots x_n) \vdash_N^* (\langle q_f, 1 \rangle, \varepsilon)$. Since $\langle q_f, 1 \rangle \in F \times \{1\}$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{Snap}(L)$, it follows that $\text{Snap}(L)$ is a regular language.`,
    },
    oldComparison: {
      sourceLabel: 'Extra Exam 2021 (Aug 17, 2022) Q1 (alt(L)) & Week 2 Ex. 4* (SNAP(L))',
      oldConstructionSummary: String.raw`Identical 2-copy alternating NFA $N = (Q \times \{1, 2\}, \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{1\})$.`,
      oldProofSteps: [
        { formula: String.raw`a_1 a_2 \cdots a_n \in \mathcal{L}(N)` },
        { formula: String.raw`\iff \exists q_f \in F : (\langle q_0, 1 \rangle, a_1 a_2 \cdots a_n) \vdash_N^* (\langle q_f, 1 \rangle, \varepsilon)`, justification: 'definition L(N)' },
        { formula: String.raw`\iff \exists q_f \in F \exists q_0', q_1, \dots, q_{n-1}', q_n \in Q : (\langle q_0, 1 \rangle, a_1 \cdots a_n) \vdash_N (\langle q_0', 2 \rangle, a_2 \cdots a_n) \vdash_N (\langle q_1, 1 \rangle, a_2 \cdots a_n) \vdash_N \cdots \vdash_N (\langle q_n, 1 \rangle, \varepsilon) \land q_n = q_f`, justification: 'alternating structure of N' },
        { formula: String.raw`\iff \exists q_f \in F \exists q_0', q_1, \dots, q_n \in Q \exists b_1, \dots, b_n \in \Sigma : (q_0, a_1 b_1 \cdots a_n b_n) \vdash_D (q_0', b_1 \cdots a_n b_n) \vdash_D (q_1, a_2 b_2 \cdots a_n b_n) \vdash_D \cdots \vdash_D (q_n, \varepsilon) \land q_n = q_f`, justification: 'definition of δ\'' },
        { formula: String.raw`\iff \exists b_1, \dots, b_n \in \Sigma : a_1 b_1 \cdots a_n b_n \in \mathcal{L}(D)`, justification: 'definition L(D)' },
        { formula: String.raw`\iff \exists b_1, \dots, b_n \in \Sigma : a_1 b_1 \cdots a_n b_n \in L`, justification: 'choice of D' },
        { formula: String.raw`\iff a_1 a_2 \cdots a_n \in \mathit{alt}(L)`, justification: 'definition alt(L)' },
      ],
      styleShiftNotes: [
        'Fixes two typos in elab-2021-extra.pdf: step 3 accidentally left copy tags ⟨q, 1⟩, ⟨q\', 2⟩ inside ⊢_D configurations, and steps 4–5 wrote a_1 b_1 a_2 b_n instead of a_1 b_1 a_2 b_2.',
        'Replaces the informal ellipsis chain with a clean induction lemma on n paired with two explicit ⊆ and ⊇ inclusions.',
      ],
    },
  },
  {
    id: 'two-direct',
    title: '2DIRECT',
    aliases: ['\\mathit{2DIRECT}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'rewritten-y2y3',
    flavors: ['multi-copy', 'reversal'],
    sources: [
      { label: 'Resit Exam 2021 (Jan 26, 2022), Q1', file: 'automatay3/midterm1/exam-2021-resit.pdf', year: '2022', isExam: true },
      { label: 'Elaboration Resit 2021, Q1', file: 'automatay3/midterm1/elab-resit-2021.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`For a language $L \subseteq \Sigma^*$ and a fresh separator symbol $\# \notin \Sigma$, the language $\mathit{2DIRECT}(L)$ consists of all strings $u \# v$ where $u \in L$ and $v \in L^R$. Prove that $\mathit{2DIRECT}(L)$ is regular whenever $L$ is regular.`,
    formalDefinition: String.raw`\mathit{2DIRECT}(L) = \{ u \# v \mid u, v \in \Sigma^* \land u \in L \land v \in L^R \}`,
    workedExample: {
      input: String.raw`L = \{ ab, bba \}`,
      output: String.raw`\mathit{2DIRECT}(L) = \{ ab\#ba,\; ab\#abb,\; bba\#ba,\; bba\#abb \}`,
      explanation: String.raw`The left side of $\#$ is any word in $L$ and the right side is the reversal of any (possibly different!) word in $L$.`,
    },
    hint: String.raw`Use two copies $Q \times \{1, 2\}$ with NO $\varepsilon$-transitions: copy 1 runs $D$ forward on $u$, symbol $\#$ jumps from any accepting state $\langle q, 1 \rangle$ ($q \in F$) to any $\langle q', 2 \rangle$ ($q' \in F$), and copy 2 runs $D$ in reverse until accepting at $\langle q_0, 2 \rangle$!`,
    intuition: String.raw`Combine forward simulation and reversal into one 2-copy NFA over $\Sigma \cup \{\#\}$:
- Copy 1 simulates $D$ forward on $u$.
- On reading $\#$, only states $\langle q, 1 \rangle$ with $q \in F$ (verifying $u \in L$) may transition—nondeterministically jumping into any $\langle q', 2 \rangle$ with $q' \in F$.
- Copy 2 reverses all transitions of $D$, reading $v$ backwards toward the sole accepting state $\langle q_0, 2 \rangle$ (verifying $v^R \in L$).`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$. Let $\# \notin \Sigma$ and $\Sigma' = \Sigma \cup \{\#\}$.`,
      tupleDefinition: String.raw`N = (Q \times \{1, 2\},\; \Sigma \cup \{\#\},\; \delta',\; \langle q_0, 1 \rangle,\; \{\langle q_0, 2 \rangle\})`,
      transitions: [
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`, rhs: String.raw`\{\langle \delta(q, a), 1 \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \#)`, rhs: String.raw`\{ \langle q', 2 \rangle \mid q' \in F \}`, condition: String.raw`\text{for all } q \in F` },
        { lhs: String.raw`\delta'(\langle q, 1 \rangle, \#)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q \setminus F` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`, rhs: String.raw`\{ \langle q', 2 \rangle \mid \delta(q', a) = q \}`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, 2 \rangle, \#)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(\langle q, i \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; i \in \{1, 2\}` },
      ],
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $v \in \Sigma^*$ and all $q, q' \in Q$: $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q, 2 \rangle, \varepsilon)$ if, and only if, $(q, v^R) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`Identical to the reversal auxiliary property in Lecture 2 (Handout 2 Slides 27–28), by structural induction on $v$: copy 2 has no $\varepsilon$-transitions and no $\#$-transitions, and its $a$-transitions are the exact reversals of $\delta$: $\langle r, 2 \rangle \in \delta'(\langle q', 2 \rangle, a) \iff \delta(r, a) = q'$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since copy 1 can only reach copy 2 by reading a single symbol $\#$ from a state in $F \times \{1\}$ into a state in $F \times \{2\}$, and neither copy has $\#$-transitions staying within itself), there exist $u, v \in \Sigma^*$ with $w = u \# v$ and states $q, q' \in F$ such that
$$(\langle q_0, 1 \rangle, u \# v) \vdash_N^* (\langle q, 1 \rangle, \# v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon).$$
Since $N$ inherits the transitions of $D$ on $\Sigma$ in copy 1, by properties of $\vdash^*$ (independence of future input) we have $(q_0, u) \vdash_D^* (q, \varepsilon)$ with $q \in F$, hence by definition of $\mathcal{L}$, $u \in \mathcal{L}(D) = L$. By the reversal auxiliary lemma applied to $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)$, we obtain $(q_0, v^R) \vdash_D^* (q', \varepsilon)$ with $q' \in F$, hence by definition of $\mathcal{L}$, $v^R \in \mathcal{L}(D) = L$, and therefore by definition of $L^R$, $v \in L^R$. Thus by definition of $\mathit{2DIRECT}$, $w = u \# v \in \mathit{2DIRECT}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \mathit{2DIRECT}(L)$. By definition of $\mathit{2DIRECT}$ (and definition of $L^R$), there exist $u, v \in \Sigma^*$ such that $w = u \# v$, $u \in L$, and $v^R \in L$. Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$ there exist $q, q' \in F$ such that $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q_0, v^R) \vdash_D^* (q', \varepsilon)$. Since $N$ inherits $D$'s transitions in copy 1, by properties of $\vdash_N^*$ (independence of future input) we have $(\langle q_0, 1 \rangle, u \# v) \vdash_N^* (\langle q, 1 \rangle, \# v)$. Because $q, q' \in F$, by definition of $\delta'$ we have $(\langle q, 1 \rangle, \# v) \vdash_N (\langle q', 2 \rangle, v)$. By the reversal auxiliary lemma, $(q_0, v^R) \vdash_D^* (q', \varepsilon)$ implies $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (transitivity) yields
$$(\langle q_0, 1 \rangle, u \# v) \vdash_N^* (\langle q, 1 \rangle, \# v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)$$
with $\langle q_0, 2 \rangle \in F'$, so by definition of $\mathcal{L}$, $w = u \# v \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\mathit{2DIRECT}(L)$, it follows that $\mathit{2DIRECT}(L)$ is regular.`,
    },
    oldComparison: {
      sourceLabel: 'Resit Exam 2021 (Jan 26, 2022), Handwritten Elaboration Q1',
      oldConstructionSummary: String.raw`Identical 2-copy NFA without $\varepsilon$-transitions: forward copy 1, $\#$-jump from $F \times \{1\}$ to $F \times \{2\}$, reversed copy 2 accepting at $\langle q_0, 2 \rangle$.`,
      oldProofSteps: [
        { formula: String.raw`w \in \mathcal{L}(N)` },
        { formula: String.raw`\iff (\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)`, justification: 'def. L(N)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = u \# v \land \exists \bar{q}, \bar{q}' \in F : (\langle q_0, 1 \rangle, u \# v) \vdash_N^* (\langle \bar{q}, 1 \rangle, \# v) \vdash_N (\langle \bar{q}', 2 \rangle, v) \vdash_N^* (\langle q_0, 2 \rangle, \varepsilon)`, justification: 'def. N (note: handwritten sheet wrote ⊢*_N on the #-step)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* \exists \bar{q}, \bar{q}' \in F : w = u \# v \land (q_0, u) \vdash_D^* (\bar{q}, \varepsilon) \land (q_0, v^R) \vdash_D^* (\bar{q}', \varepsilon)`, justification: 'def. N, props ⊢_D, ⊢_N' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = u \# v \land u \in \mathcal{L}(D) \land v^R \in \mathcal{L}(D)`, justification: 'def. L(D)' },
        { formula: String.raw`\iff \exists u, v \in \Sigma^* : w = u \# v \land u \in L \land v \in L^R`, justification: 'def. D' },
        { formula: String.raw`\iff w \in \mathit{2DIRECT}(L)`, justification: 'def. 2DIRECT(L)' },
      ],
      styleShiftNotes: [
        'Fixes a minor handwritten slip where the single #-step was written with ⊢*_N instead of ⊢_N.',
        'Separates the reversal correspondence cleanly into an explicit auxiliary lemma (matching Handout 2 Slides 26–28) and writes the main proof as two natural-language inclusions ⊆ and ⊇.',
      ],
    },
  },
  {
    id: 'inverse-homomorphism',
    title: 'Inverse Homomorphism f⁻¹(L)',
    aliases: ['f^{-1}(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['quotient-shift'],
    sources: [
      { label: 'Extra Exam 2022 (Aug 16, 2023), Q1', file: 'automatay3/midterm1/exam-2022-extra.pdf', year: '2023', isExam: true },
    ],
    statementProse: String.raw`Let $\Sigma = \{0, 1\}$ (or any finite alphabet) and fix two strings $w_0, w_1 \in \Sigma^*$. Define the homomorphism $f : \Sigma^* \to \Sigma^*$ by $f(\varepsilon) = \varepsilon$, $f(0) = w_0$, $f(1) = w_1$, and $f(a_1 \cdots a_n) = f(a_1) \cdots f(a_n)$. Given a regular language $L \subseteq \Sigma^*$ accepted by a DFA $D = (Q, \Sigma, \delta, q_0, F)$, construct a DFA $D'$ with the **same** state set $Q$ accepting $f^{-1}(L)$ and prove that $\mathcal{L}(D') = f^{-1}(L)$.`,
    formalDefinition: String.raw`f^{-1}(L) = \{ w \in \Sigma^* \mid f(w) \in L \}`,
    workedExample: {
      input: String.raw`f(0) = 01,\; f(1) = \varepsilon,\; L = \{ 0101 \}`,
      output: String.raw`f^{-1}(L) = L(1^* 0 1^* 0 1^*) = \{ w \in \{0, 1\}^* \mid \#_0(w) = 2 \}`,
      explanation: String.raw`Any word with exactly two $0$'s maps under $f$ to $0101 \in L$ because $1$'s map to $\varepsilon$.`,
    },
    hint: String.raw`Keep the exact same $Q$, $q_0$, and $F$! On reading a single symbol $a \in \Sigma$, simply jump directly to the unique state $q'$ that $D$ reaches by reading the whole word $f(a)$ from $q$!`,
    intuition: String.raw`Because $D$ is deterministic, starting from any state $q \in Q$ and feeding the entire string $f(a)$ leads to a *unique* state $q' \in Q$ satisfying $(q, f(a)) \vdash_D^* (q', \varepsilon)$. Defining $\delta'(q, a) = q'$ makes each single transition of $D'$ simulate an entire block $f(a)$ in $D$—including staying put when $f(a) = \varepsilon$!`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$.`,
      tupleDefinition: String.raw`D' = (Q, \Sigma, \delta', q_0, F)`,
      transitions: [
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`q'`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma,\; \text{where } q' \in Q \text{ is the unique state with } (q, f(a)) \vdash_D^* (q', \varepsilon)` },
      ],
      notes: String.raw`Since $D$ is a DFA, for every $q \in Q$ and every word $f(a) \in \Sigma^*$ there exists a *unique* $q' \in Q$ such that $(q, f(a)) \vdash_D^* (q', \varepsilon)$, so $\delta' : Q \times \Sigma \to Q$ is well-defined even if $f(a) = \varepsilon$ (in which case $\delta'(q, a) = q$).`,
    },
    proof: {
      kind: 'equivalence',
      auxiliaryLemma: {
        statement: String.raw`For all $w \in \Sigma^*$ and all $q, q' \in Q$: $(q, w) \vdash_{D'}^* (q', \varepsilon)$ if, and only if, $(q, f(w)) \vdash_D^* (q', \varepsilon)$.`,
        proof: String.raw`We prove this by structural induction on $w$.

**Base case** ($w = \varepsilon$): Since $f(\varepsilon) = \varepsilon$ and both $D'$ and $D$ are DFAs, $(q, \varepsilon) \vdash_{D'}^* (q', \varepsilon) \iff q = q' \iff (q, f(\varepsilon)) \vdash_D^* (q', \varepsilon)$.

**Induction step**: Let $w = av$ with $a \in \Sigma$ and $v \in \Sigma^*$, and assume the claim holds for $v$ (IH). Note $f(av) = f(a)f(v)$, and let $r = \delta'(q, a)$ be the unique state with $(q, f(a)) \vdash_D^* (r, \varepsilon)$.
- $\Rightarrow$: Suppose $(q, av) \vdash_{D'}^* (q', \varepsilon)$. By determinism of $D'$, the first step gives $(q, av) \vdash_{D'} (r, v) \vdash_{D'}^* (q', \varepsilon)$. By IH, $(r, f(v)) \vdash_D^* (q', \varepsilon)$. Combining $(q, f(a)) \vdash_D^* (r, \varepsilon)$ with $(r, f(v)) \vdash_D^* (q', \varepsilon)$ via independence of future input and transitivity yields $(q, f(a)f(v)) \vdash_D^* (r, f(v)) \vdash_D^* (q', \varepsilon)$, i.e. $(q, f(av)) \vdash_D^* (q', \varepsilon)$.
- $\Leftarrow$: Suppose $(q, f(av)) = (q, f(a)f(v)) \vdash_D^* (q', \varepsilon)$. Expanding this computation at the boundary between $f(a)$ and $f(v)$, determinism of $D$ forces the intermediate state to be $r = \delta'(q, a)$, giving $(q, f(a)f(v)) \vdash_D^* (r, f(v)) \vdash_D^* (q', \varepsilon)$. By IH applied to $(r, f(v)) \vdash_D^* (q', \varepsilon)$, we get $(r, v) \vdash_{D'}^* (q', \varepsilon)$. Prepending $(q, av) \vdash_{D'} (r, v)$ gives $(q, av) \vdash_{D'}^* (q', \varepsilon)$.`,
      },
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $q_f \in F$ such that $(q_0, w) \vdash_{D'}^* (q_f, \varepsilon)$. By the auxiliary lemma, it follows that $(q_0, f(w)) \vdash_D^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we have $f(w) \in \mathcal{L}(D) = L$, and hence by definition of $f^{-1}$, $w \in f^{-1}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in f^{-1}(L)$. By definition of $f^{-1}$, $f(w) \in L = \mathcal{L}(D)$, so by definition of $\mathcal{L}$ there exists $q_f \in F$ such that $(q_0, f(w)) \vdash_D^* (q_f, \varepsilon)$. By the auxiliary lemma, it follows that $(q_0, w) \vdash_{D'}^* (q_f, \varepsilon)$. Since $q_f \in F$, by definition of $\mathcal{L}$ we conclude that $w \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $f^{-1}(L)$, it follows that $f^{-1}(L)$ is a regular language.`,
    },
  },
  {
    id: 'rotate-right-a',
    title: 'RotateRight_a',
    aliases: ['\\text{RotateRight}_a(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 20', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma$ be an alphabet containing the fixed symbol $a$. Define for a language $L \subseteq \Sigma^*$ the language $\text{RotateRight}_a(L)$ that rotates a trailing $a$ from the end of a word in $L$ to the front. Prove that the class of regular languages is closed under $\text{RotateRight}_a$.`,
    formalDefinition: String.raw`\text{RotateRight}_a(L) = \{ av \mid v \in \Sigma^* \land va \in L \}`,
    workedExample: {
      input: String.raw`a = 0,\; L = \{ 0, 10, 110, 01 \}`,
      output: String.raw`\text{RotateRight}_0(L) = \{ 0, 01, 011 \}`,
      explanation: String.raw`Only words ending in $0$ contribute: $0 = \varepsilon 0 \to 0\varepsilon = 0$, $10 \to 01$, $110 \to 011$, while $01$ does not end in $0$.`,
    },
    hint: String.raw`Add a fresh start state $q_0'$ that must read $a$ to enter $q_0$, and shift the final states back by one $a$-step ($F' = \{q \in Q \mid \delta(q, a) \in F\}$)!`,
    intuition: String.raw`First enforce that the input starts with $a$ by moving from a fresh initial state $q_0'$ to $q_0$ on $a$ (and rejecting any other first symbol). Then simulate $D$ on $v$, and accept at state $q$ precisely when reading a trailing $a$ from $q$ would have reached $F$ in $D$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and let DFA $D = (Q, \Sigma, \delta, q_0, F)$ recognize $L$. (We use $b \in \Sigma$ as our general symbol variable so it does not clash with the fixed $a \in \Sigma$.)`,
      tupleDefinition: String.raw`N = (Q \cup \{q_0'\},\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q \text{ is fresh and } F' = \{ q \in Q \mid \delta(q, a) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\{q_0\}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', b)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } b \in \Sigma \setminus \{a\}` },
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q, b)`, rhs: String.raw`\{\delta(q, b)\}`, condition: String.raw`\text{for all } q \in Q,\; b \in \Sigma` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, there exists $q \in F'$ such that $(q_0', w) \vdash_N^* (q, \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $q_0' \notin F'$ and the only outgoing transition from $q_0'$ is an $a$-transition to $q_0$), there exists $v \in \Sigma^*$ such that $w = av$ and $(q_0', av) \vdash_N (q_0, v) \vdash_N^* (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$, it follows that $(q_0, v) \vdash_D^* (q, \varepsilon)$. By definition of $F'$, since $q \in F'$ we have $q_f = \delta(q, a) \in F$, so by definition of $\vdash_D$, $(q, a) \vdash_D (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, va) \vdash_D^* (q, a) \vdash_D (q_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $va \in \mathcal{L}(D) = L$. Therefore, by definition of $\text{RotateRight}_a$, $w = av \in \text{RotateRight}_a(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{RotateRight}_a(L)$. By definition of $\text{RotateRight}_a$, there exists $v \in \Sigma^*$ such that $w = av$ and $va \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, va) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation before the last symbol yields some $q \in Q$ such that $(q_0, va) \vdash_D^* (q, a) \vdash_D (q_f, \varepsilon)$. By definition of $\vdash_D$, $\delta(q, a) = q_f \in F$, so by definition of $F'$, $q \in F'$, and by properties of $\vdash_D^*$ (independence of future input), $(q_0, v) \vdash_D^* (q, \varepsilon)$. By definition of $\delta'$, we have $(q_0', av) \vdash_N (q_0, v)$, and since $N$ inherits $D$'s transitions on $Q$, we have $(q_0, v) \vdash_N^* (q, \varepsilon)$. Combining these by properties of $\vdash_N^*$ gives $(q_0', av) \vdash_N (q_0, v) \vdash_N^* (q, \varepsilon)$ with $q \in F'$, hence by definition of $\mathcal{L}$, $w = av \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{RotateRight}_a(L)$, it follows that $\text{RotateRight}_a(L)$ is regular.`,
    },
  },
  {
    id: 'rotate-left-a',
    title: 'RotateLeft_a',
    aliases: ['\\text{RotateLeft}_a(L)'],
    category: 'unary-advanced',
    difficulty: 'standard',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'quotient-shift'],
    sources: [
      { label: 'Bundle 1 Ex. 21', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma$ be an alphabet containing the fixed symbol $a$. Define for a language $L \subseteq \Sigma^*$ the language $\text{RotateLeft}_a(L)$ that rotates a leading $a$ from the front of a word in $L$ to the end. Prove that the class of regular languages is closed under $\text{RotateLeft}_a$.`,
    formalDefinition: String.raw`\text{RotateLeft}_a(L) = \{ va \mid v \in \Sigma^* \land av \in L \}`,
    workedExample: {
      input: String.raw`a = 0,\; L = \{ 0, 01, 011, 10 \}`,
      output: String.raw`\text{RotateLeft}_0(L) = \{ 0, 10, 110 \}`,
      explanation: String.raw`Only words starting with $0$ contribute: $0 \to 0$, $01 \to 10$, $011 \to 110$, while $10$ does not start with $0$.`,
    },
    hint: String.raw`Start at $\delta(q_0, a)$ (like $\text{Deriv}_a$) and add a fresh final state $q_f'$ reachable on symbol $a$ from every state $q \in F$!`,
    intuition: String.raw`Pre-consume the leading $a$ by starting in $\delta(q_0, a)$. Simulate $D$ on $v$, and whenever $D$ is in an accepting state $q \in F$, allow reading a final symbol $a$ to jump into a fresh dead-end accepting state $q_f'$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepting $L$. (We use $b \in \Sigma$ as our general symbol variable.)`,
      tupleDefinition: String.raw`N = (Q \cup \{q_f'\},\; \Sigma,\; \delta',\; \delta(q_0, a),\; \{q_f'\}) \quad \text{where } q_f' \notin Q \text{ is fresh}`,
      transitions: [
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a), q_f'\}`, condition: String.raw`\text{for all } q \in F` },
        { lhs: String.raw`\delta'(q, a)`, rhs: String.raw`\{\delta(q, a)\}`, condition: String.raw`\text{for all } q \in Q \setminus F` },
        { lhs: String.raw`\delta'(q, b)`, rhs: String.raw`\{\delta(q, b)\}`, condition: String.raw`\text{for all } q \in Q,\; b \in \Sigma \setminus \{a\}` },
        { lhs: String.raw`\delta'(q, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q` },
        { lhs: String.raw`\delta'(q_f', b)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } b \in \Sigma \cup \{\varepsilon\}` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(\delta(q_0, a), w) \vdash_N^* (q_f', \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $\delta(q_0, a) \neq q_f'$, $q_f'$ has no outgoing transitions, and $q_f'$ can only be entered by an $a$-transition from some $q \in F$), there exist $v \in \Sigma^*$ with $w = va$ and $q \in F$ such that
$$(\delta(q_0, a), va) \vdash_N^* (q, a) \vdash_N (q_f', \varepsilon).$$
Since $N$ inherits $D$'s transitions on $Q$, by properties of $\vdash^*$ (independence of future input) we obtain $(\delta(q_0, a), v) \vdash_D^* (q, \varepsilon)$. By definition of $\vdash_D$, we also have $(q_0, a) \vdash_D (\delta(q_0, a), \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, av) \vdash_D (\delta(q_0, a), v) \vdash_D^* (q, \varepsilon)$. Since $q \in F$, by definition of $\mathcal{L}$ we have $av \in \mathcal{L}(D) = L$, and hence by definition of $\text{RotateLeft}_a$, $w = va \in \text{RotateLeft}_a(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{RotateLeft}_a(L)$. By definition of $\text{RotateLeft}_a$, there exists $v \in \Sigma^*$ such that $w = va$ and $av \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q \in F$ with $(q_0, av) \vdash_D^* (q, \varepsilon)$. Expanding the first step using the definition of $\vdash_D$ yields $(q_0, av) \vdash_D (\delta(q_0, a), v) \vdash_D^* (q, \varepsilon)$. Since $N$ inherits $D$'s transitions on $Q$, we have $(\delta(q_0, a), v) \vdash_N^* (q, \varepsilon)$, and by definition of $\delta'$, since $q \in F$, we have $q_f' \in \delta'(q, a)$, giving $(q, a) \vdash_N (q_f', \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) produces the accepting computation
$$(\delta(q_0, a), va) \vdash_N^* (q, a) \vdash_N (q_f', \varepsilon)$$
with $q_f' \in F'$, so by definition of $\mathcal{L}$, $w = va \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ accepts $\text{RotateLeft}_a(L)$, it follows that $\text{RotateLeft}_a(L)$ is regular.`,
    },
  },
  {
    id: 'rotate-left',
    title: 'RotateLeft',
    aliases: ['\\text{RotateLeft}(L)'],
    category: 'unary-advanced',
    difficulty: 'extended',
    provenance: 'official-2026',
    flavors: ['new-start-final', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 22 ★ (Official 2026 construction; proof completed)', file: 'exercises/Exercises/bundleselectedsolutions1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{RotateLeft}(L)$ that moves the first symbol of any non-empty word in $L$ to the very end. Prove that the class of regular languages is closed under $\text{RotateLeft}$. (Construction from Bundle Selected Solutions 1 p. 23; the omitted correctness proof is completed here in 2026 natural-language style.)`,
    formalDefinition: String.raw`\text{RotateLeft}(L) = \{ vx \mid x \in \Sigma \land v \in \Sigma^* \land xv \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, a, abc, ba \}`,
      output: String.raw`\text{RotateLeft}(L) = \{ a, bca, ab \}`,
      explanation: String.raw`$a \to a$, $abc \to bca$, $ba \to ab$; $\varepsilon$ has no symbol to rotate.`,
    },
    hint: String.raw`Guess the rotated symbol $x \in \Sigma$ at the start using $\varepsilon$-transitions into $Q \times \Sigma$ ($\langle \delta(q_0, x), x \rangle$), simulate $D$ on $v$ remembering $x$, and allow reading $x$ from $\langle q, x \rangle$ into a fresh final state $q_f'$ whenever $q \in F$!`,
    intuition: String.raw`Generalize $\text{RotateLeft}_a$ by making $|\Sigma|$ parallel copies of $D$, one for each possible rotated letter $x \in \Sigma$. At the start, $q_0'$ guesses $x$ via an $\varepsilon$-transition to $\langle \delta(q_0, x), x \rangle$. While reading $v$, the first component tracks $D$ and the second component remembers $x$. Upon reaching $\langle q, x \rangle$ with $q \in F$, reading the matching symbol $x$ can enter the sole final state $q_f'$.`,
    construction: {
      model: 'NFA',
      assumptions: String.raw`Let $L$ be a regular language. Choose a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`N = ((Q \times \Sigma) \cup \{q_0', q_f'\},\; \Sigma,\; \delta',\; q_0',\; \{q_f'\}) \quad \text{where } q_0', q_f' \notin Q \times \Sigma \text{ are distinct fresh states}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', \varepsilon)`, rhs: String.raw`\{ \langle \delta(q_0, a), a \rangle \mid a \in \Sigma \}`, condition: String.raw`` },
        { lhs: String.raw`\delta'(q_0', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, a \rangle, b)`, rhs: String.raw`\{\langle \delta(q, b), a \rangle\}`, condition: String.raw`\text{for all } q \in Q,\; a, b \in \Sigma \text{ if } q \notin F \text{ or } a \neq b` },
        { lhs: String.raw`\delta'(\langle q, a \rangle, b)`, rhs: String.raw`\{\langle \delta(q, b), a \rangle, q_f'\}`, condition: String.raw`\text{for all } q \in Q,\; a, b \in \Sigma \text{ if } q \in F \text{ and } a = b` },
        { lhs: String.raw`\delta'(\langle q, a \rangle, \varepsilon)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma` },
        { lhs: String.raw`\delta'(q_f', a)`, rhs: String.raw`\emptyset`, condition: String.raw`\text{for all } a \in \Sigma \cup \{\varepsilon\}` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(N)$. By definition of $\mathcal{L}$, we have $(q_0', w) \vdash_N^* (q_f', \varepsilon)$. By the structure of $N$ and definition of $\delta'$ (since $q_0' \neq q_f'$, $q_0'$ only has $\varepsilon$-transitions into $Q \times \Sigma$, the second coordinate never changes within $Q \times \Sigma$, and $q_f'$ has no outgoing transitions and can only be entered by reading $x$ from $\langle q, x \rangle$ with $q \in F$), there exist $v \in \Sigma^*$, $x \in \Sigma$ with $w = vx$, and $q \in F$ such that
$$(q_0', vx) \vdash_N (\langle \delta(q_0, x), x \rangle, vx) \vdash_N^* (\langle q, x \rangle, x) \vdash_N (q_f', \varepsilon).$$
Since $N$ inherits $D$'s transitions in the first coordinate while staying in $Q \times \{x\}$, from $(\langle \delta(q_0, x), x \rangle, vx) \vdash_N^* (\langle q, x \rangle, x)$ it follows by properties of $\vdash^*$ (independence of future input) that $(\delta(q_0, x), v) \vdash_D^* (q, \varepsilon)$. By definition of $\vdash_D$, we also have $(q_0, x) \vdash_D (\delta(q_0, x), \varepsilon)$. Combining these by properties of $\vdash_D^*$ (independence of future input and transitivity) gives $(q_0, xv) \vdash_D (\delta(q_0, x), v) \vdash_D^* (q, \varepsilon)$. Since $q \in F$, by definition of $\mathcal{L}$ we have $xv \in \mathcal{L}(D) = L$, and therefore by definition of $\text{RotateLeft}$, $w = vx \in \text{RotateLeft}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{RotateLeft}(L)$. By definition of $\text{RotateLeft}$, there exist $x \in \Sigma$ and $v \in \Sigma^*$ such that $w = vx$ and $xv \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q \in F$ with $(q_0, xv) \vdash_D^* (q, \varepsilon)$. Expanding the first step using the definition of $\vdash_D$ yields $(q_0, xv) \vdash_D (\delta(q_0, x), v) \vdash_D^* (q, \varepsilon)$. By definition of $\delta'$, we have $(q_0', vx) \vdash_N (\langle \delta(q_0, x), x \rangle, vx)$ and (since $q \in F$) $q_f' \in \delta'(\langle q, x \rangle, x)$, giving $(\langle q, x \rangle, x) \vdash_N (q_f', \varepsilon)$; moreover, since $N$ inherits $D$'s transitions in the first coordinate, we have $(\langle \delta(q_0, x), x \rangle, v) \vdash_N^* (\langle q, x \rangle, \varepsilon)$. Chaining these by properties of $\vdash_N^*$ (independence of future input and transitivity) yields
$$(q_0', vx) \vdash_N (\langle \delta(q_0, x), x \rangle, vx) \vdash_N^* (\langle q, x \rangle, x) \vdash_N (q_f', \varepsilon)$$
with $q_f' \in F'$, so by definition of $\mathcal{L}$, $w = vx \in \mathcal{L}(N)$ as needed.`,
      conclusion: String.raw`Since NFA $N$ recognizes $\text{RotateLeft}(L)$, it follows that $\text{RotateLeft}(L)$ is a regular language.`,
    },
  },
  {
    id: 'rotate-right',
    title: 'RotateRight',
    aliases: ['\\text{RotateRight}(L)'],
    category: 'unary-advanced',
    difficulty: 'extended',
    provenance: 'newly-authored',
    flavors: ['new-start-final', 'symbol-memory'],
    sources: [
      { label: 'Bundle 1 Ex. 23 ★ / Exercise Sheet 2 Ex. 13', file: 'exercises/Exercises/bundleexercises1.pdf', year: '2026' },
    ],
    statementProse: String.raw`Define for a language $L \subseteq \Sigma^*$ the language $\text{RotateRight}(L)$ that moves the last symbol of any non-empty word in $L$ to the front. Prove that the class of regular languages is closed under $\text{RotateRight}$.`,
    formalDefinition: String.raw`\text{RotateRight}(L) = \{ xv \mid x \in \Sigma \land v \in \Sigma^* \land vx \in L \}`,
    workedExample: {
      input: String.raw`L = \{ \varepsilon, a, abc, ba \}`,
      output: String.raw`\text{RotateRight}(L) = \{ a, cab, ab \}`,
      explanation: String.raw`$a \to a$, $abc \to cab$, $ba \to ab$; $\varepsilon$ has no symbol to rotate.`,
    },
    hint: String.raw`This can be done with a pure **DFA**! Read the first symbol $x \in \Sigma$ from a fresh start state $q_0'$ into $\langle q_0, x \rangle$, simulate $D$ on $v$ remembering $x$, and accept at $\langle q, x \rangle$ iff $\delta(q, x) \in F$!`,
    intuition: String.raw`Unlike $\text{RotateLeft}$ (which has to guess the moved symbol upfront), in $\text{RotateRight}$ the moved symbol $x$ appears right at the **front** of the input! So a DFA can simply read $x$ deterministically on step 1, store $x$ in its state $\langle q_0, x \rangle$, run $D$ on $v$, and accept at $\langle q, x \rangle$ iff $\delta(q, x) \in F$.`,
    construction: {
      model: 'DFA',
      assumptions: String.raw`Suppose $L \subseteq \Sigma^*$ is regular and pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
      tupleDefinition: String.raw`D' = ((Q \times \Sigma) \cup \{q_0'\},\; \Sigma,\; \delta',\; q_0',\; F') \quad \text{where } q_0' \notin Q \times \Sigma \text{ is fresh and } F' = \{ \langle q, x \rangle \in Q \times \Sigma \mid \delta(q, x) \in F \}`,
      transitions: [
        { lhs: String.raw`\delta'(q_0', x)`, rhs: String.raw`\langle q_0, x \rangle`, condition: String.raw`\text{for all } x \in \Sigma` },
        { lhs: String.raw`\delta'(\langle q, x \rangle, a)`, rhs: String.raw`\langle \delta(q, a), x \rangle`, condition: String.raw`\text{for all } q \in Q,\; x, a \in \Sigma` },
      ],
    },
    proof: {
      kind: 'equivalence',
      subsetProof: String.raw`Let $w \in \mathcal{L}(D')$. By definition of $\mathcal{L}$, there exists $\langle q, x \rangle \in F'$ such that $(q_0', w) \vdash_{D'}^* (\langle q, x \rangle, \varepsilon)$. By the structure of $D'$ and definition of $\delta'$ (since $q_0' \notin F'$ and the second coordinate never changes inside $Q \times \Sigma$), the computation takes at least one step consuming $x \in \Sigma$ into $\langle q_0, x \rangle$. Thus there exists $v \in \Sigma^*$ such that $w = xv$ and
$$(q_0', xv) \vdash_{D'} (\langle q_0, x \rangle, v) \vdash_{D'}^* (\langle q, x \rangle, \varepsilon).$$
Since $D'$ inherits the transitions of $D$ in its first coordinate, we obtain $(q_0, v) \vdash_D^* (q, \varepsilon)$. Moreover, by definition of $F'$, $\langle q, x \rangle \in F'$ implies $q_f = \delta(q, x) \in F$, so by definition of $\vdash_D$, $(q, x) \vdash_D (q_f, \varepsilon)$. Putting these together by properties of $\vdash_D^*$ (independence of future input and transitivity) yields $(q_0, vx) \vdash_D^* (q, x) \vdash_D (q_f, \varepsilon)$, hence by definition of $\mathcal{L}$, $vx \in \mathcal{L}(D) = L$, and therefore by definition of $\text{RotateRight}$, $w = xv \in \text{RotateRight}(L)$ as required.`,
      supersetProof: String.raw`Let $w \in \text{RotateRight}(L)$. By definition of $\text{RotateRight}$, there exist $x \in \Sigma$ and $v \in \Sigma^*$ such that $w = xv$ and $vx \in L = \mathcal{L}(D)$. By definition of $\mathcal{L}$, pick $q_f \in F$ with $(q_0, vx) \vdash_D^* (q_f, \varepsilon)$. Expanding this computation before the last step yields some $q \in Q$ such that $(q_0, vx) \vdash_D^* (q, x) \vdash_D (q_f, \varepsilon)$. From $(q, x) \vdash_D (q_f, \varepsilon)$, by definition of $\vdash_D$ we get $\delta(q, x) = q_f \in F$, so by definition of $F'$, $\langle q, x \rangle \in F'$. From $(q_0, vx) \vdash_D^* (q, x)$, by properties of $\vdash_D^*$ (independence of future input) we get $(q_0, v) \vdash_D^* (q, \varepsilon)$, and since $D'$ inherits the transitions of $D$ in its first coordinate, $(\langle q_0, x \rangle, v) \vdash_{D'}^* (\langle q, x \rangle, \varepsilon)$. By definition of $\delta'$, we also have $(q_0', xv) \vdash_{D'} (\langle q_0, x \rangle, v)$. Combining these by properties of $\vdash_{D'}^*$ produces
$$(q_0', xv) \vdash_{D'} (\langle q_0, x \rangle, v) \vdash_{D'}^* (\langle q, x \rangle, \varepsilon)$$
with $\langle q, x \rangle \in F'$, so by definition of $\mathcal{L}$, $w = xv \in \mathcal{L}(D')$ as needed.`,
      conclusion: String.raw`Since DFA $D'$ recognizes $\text{RotateRight}(L)$, it follows that $\text{RotateRight}(L)$ is regular.`,
    },
  },
];
