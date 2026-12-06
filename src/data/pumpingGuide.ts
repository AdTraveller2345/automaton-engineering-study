import { PumpingBoilerplateTemplate, PumpingGuideData } from './types';

export const PUMPING_BOILERPLATE: PumpingBoilerplateTemplate = {
  id: 'cfl-pumping-standard',
  title: '2026 CFL Pumping Lemma Proof Boilerplate',
  subtitle: 'Exact phrasing recommended in Lecture 7 (Slide 24) & Lecture 8 (Slide 12)',
  lemmaStatement: String.raw`\forall L \subseteq \Sigma^*:\; L \text{ is context-free} \implies \exists p > 0:\; \forall w \in L:\; |w| \geqslant p \implies \exists u,v,x,y,z \in \Sigma^*:\; \bigl(w = uvxyz \land |vxy| \leqslant p \land |vy| > 0 \land \forall i \in \mathbb{N}:\; uv^i x y^i z \in L\bigr)`,
  contrapositionStatement: String.raw`\bigl(\forall p > 0:\; \exists s \in L:\; |s| \geqslant p \land \forall u,v,x,y,z:\; (s = uvxyz \land |vxy| \leqslant p \land |vy| > 0) \implies \exists i \in \mathbb{N}:\; uv^i x y^i z \notin L\bigr) \implies L \text{ is not context-free}`,
  boilerplateLines: [
    String.raw`Let $p > 0$ be arbitrary and consider the word $s = [\text{smartly chosen word}]$.`,
    String.raw`Observe that $|s| \geqslant p$ and $s \in L$ because of $[\text{reason}]$.`,
    String.raw`Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$.`,
    String.raw`We find $i$ such that $uv^i x y^i z \notin L$ in each of the following $[\text{number}]$ cases.`,
    String.raw`Case 1, $\dots$ : Consider $s_2 = uv^2 x y^2 z$ (or $s_0 = uxz$). Since $|vxy| \leqslant p$ (or $|vy| > 0$), $\dots$, hence $s_i \notin L$.`,
    String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $L$ is not context-free.`,
  ],
  copyablePlainText: `Let p > 0 be arbitrary and consider the word s = [WORD].
Observe that |s| >= p and s in L because [REASON].
Let s = uvxyz be an arbitrary 5-split such that |vxy| <= p and |vy| > 0.
We find i >= 0 such that uv^i x y^i z not in L in each of the following [K] cases.

Case 1: ...
  Since |vxy| <= p ... Consider s_2 = uv^2 x y^2 z (or s_0 = uxz). Thus s_i not in L.

The cases above cover all possible 5-splits of s. For each case, some i >= 0 exists such that uv^i x y^i z not in L. Therefore, by the pumping lemma for context-free languages, L is not context-free.`,
  copyableLatex: String.raw`Let $p > 0$ be arbitrary and consider the word $s = [\text{smartly chosen word}]$.
Observe that $|s| \geqslant p$ and $s \in L$ because $[\text{reason}]$.
Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$.
We find $i \geqslant 0$ such that $uv^i x y^i z \notin L$ in each of the following $[\text{number}]$ cases.

\begin{itemize}
  \item Case 1: \dots
\end{itemize}

In each case we found a suitable pumping $uv^i x y^i z \notin L$, and the cases cover all possibilities.
So, by the pumping lemma for context-free languages, $L$ is not context-free.`,
  wordChoiceTips: [
    {
      title: 'Why Padding Blocks to Length p Matters (Twins Example)',
      badExample: String.raw`s = a^p b a^p b = \underbrace{a^{p-1}}_{u} \underbrace{a}_{v} \underbrace{b}_{x} \underbrace{a}_{y} \underbrace{a^{p-1} b}_{z}`,
      goodExample: String.raw`s = a^p b^p a^p b^p`,
      explanation: String.raw`In $a^p b a^p b$, the two $a$-blocks are separated by only ONE $b$! So $vxy = aba$ has length $3 \leqslant p$ and pumps both $a$-blocks equally ($a^{p-1+i} b a^{p-1+i} b \in \mathit{Twins}$ for all $i$). Choosing $a^p b^p a^p b^p$ forces distance $p$ between matching blocks so $|vxy| \leqslant p$ cannot touch both.`,
    },
    {
      title: 'Pin Inequalities at the Boundary',
      badExample: String.raw`\text{For } \{a^i b^j c^k \mid i \leqslant j \leqslant k\},\; \text{picking } s = a^p b^{2p} c^{3p}`,
      goodExample: String.raw`s = a^p b^p c^p \quad (\text{boundary } i = j = k = p)`,
      explanation: String.raw`If $j = 2p$ and $k = 3p$, then adding $1 \leqslant |vy| \leqslant p$ to $a^p$ stays $\leqslant 2p$, failing to break $i \leqslant j$ in one pump. Setting $s = a^p b^p c^p$ sits cleanly on every inequality boundary at once.`,
    },
    {
      title: 'Order Unordered Words Strategically',
      goodExample: String.raw`s = a^p c^p b^p d^p \quad \text{for } \{w \in \{a,b,c,d\}^* \mid \#_a=\#_b \land \#_c=\#_d\}`,
      explanation: String.raw`When a language does not enforce block order, YOU pick the order in $s$! Placing $c^p$ between $a^p$ and $b^p$, and $b^p$ between $c^p$ and $d^p$, keeps linked pairs separated by distance $p$.`,
    },
  ],
  caseDistinctionRules: [
    String.raw`**Filter on $vy$, NEVER on $vxy$:** Suppose you split on $\#_a(vxy) > 0$. It can happen that $x = a$ while $vy = b^k$ — then $x$ is NOT pumped, so $uv^2 x y^2 z$ gains no $a$'s at all! Always inspect $\#_a(vy)$ instead (Lecture 7 Slide 26 / Lecture 8 Slide 14).`,
    String.raw`**Verify full coverage:** Together your cases must form a partition or cover of all splits satisfying $|vxy| \leqslant p$ and $|vy| > 0$ (e.g., $\#_a(vy) > 0$, $\#_c(vy) > 0$, and $\#_a(vy) = \#_c(vy) = 0$).`,
    String.raw`**Merge symmetric or redundant cases:** Lecture 8 shows how $\{a^i b^i c^i\}$ drops from 3 cases to 2 cases (either $\#_a(vy) > 0$ or $\#_a(vy) = 0$), and $\mathit{Twins}$ drops from 4 cases to 3 cases.`,
    String.raw`**Specify $i$ explicitly:** State $s_0 = uxz$ ($i = 0$) or $s_2 = uv^2 x y^2 z$ ($i = 2$) explicitly—do not wave your hands with "$i$ exists".`,
  ],
  workedExampleId: 'pl-aibici',
};

export const PUMPING_GUIDE: PumpingGuideData = {
  lemmaStatement: PUMPING_BOILERPLATE.lemmaStatement,
  contrapositionStatement: PUMPING_BOILERPLATE.contrapositionStatement,
  regularLemmaStatement: String.raw`\forall L \subseteq \Sigma^*:\; L \text{ is regular} \implies \exists p > 0:\; \forall w \in L:\; |w| \geqslant p \implies \exists x,y,z \in \Sigma^*:\; \bigl(w = xyz \land |xy| \leqslant p \land |y| > 0 \land \forall i \in \mathbb{N}:\; x y^i z \in L\bigr)`,
  parseTreeSketchSummary: String.raw`Given a CFG $G = (V, \Sigma, R, S)$ for $L$ (with at most $b \geqslant 2$ symbols on any rule RHS), pick $p = b^{|V|+1}$. A word $w \in L$ of length $\geqslant p$ must have a parse tree of height at least $|V| + 1$. Any longest root-to-leaf path has at least $|V| + 2$ nodes, hence at least $|V| + 1$ variables, so by the Pigeonhole Principle some non-terminal $R \in V$ repeats among the bottom $|V| + 1$ variables. Picking the lowest repeated pair gives $R \Rightarrow^* vRy$ and $R \Rightarrow^* x$ inside a subtree of height $\leqslant |V| + 1$, guaranteeing $|vxy| \leqslant b^{|V|+1} = p$. (Wait: $|vy| > 0$ holds after converting $G$ to Chomsky Normal Form or picking the smallest parse tree!)`,
  cflClosureFacts: [
    {
      operation: String.raw`Union ($A \cup B$), Concatenation ($A \cdot B$), Kleene Star ($A^*$)`,
      closed: true,
      witnessOrReason: String.raw`Closed under all three regular operations (direct CFG constructions from Lecture 5/8).`,
    },
    {
      operation: String.raw`Intersection ($A \cap B$)`,
      closed: false,
      witnessOrReason: String.raw`Counterexample: $A = \{a^i b^i c^j \mid i,j \geqslant 0\}$ and $B = \{a^i b^j c^j \mid i,j \geqslant 0\}$ are both context-free, but $A \cap B = \{a^i b^i c^i \mid i \geqslant 0\}$ is NOT context-free.`,
    },
    {
      operation: String.raw`Complement ($\overline{L}$)`,
      closed: false,
      witnessOrReason: String.raw`De Morgan's law $\overline{\overline{A} \cup \overline{B}} = A \cap B$ combined with closure under union would force CFLs to be closed under intersection—contradiction!`,
    },
    {
      operation: String.raw`Intersection with Regular Language ($A \cap R$)`,
      closed: true,
      witnessOrReason: String.raw`Product PDA $\times$ DFA construction: track states $\langle p, q \rangle \in P \times Q$; advance both on terminal $a$, advance only the PDA on $\varepsilon$-transitions, accept in $F_A \times F_R$.`,
    },
  ],
  markingGuidelines: [
    {
      id: 'pl-rubric-1',
      criterion: '1. Clear Structure & Contrapposition Setup',
      detail: String.raw`Pumping bound $p > 0$ is introduced arbitrarily, chosen string $s$ is stated with $s \in L$ and $|s| \geqslant p$, and a proper 5-split $s = uvxyz$ is declared before analysis.`,
    },
    {
      id: 'pl-rubric-2',
      criterion: '2. Plausible Choice of String s ∈ L',
      detail: String.raw`Parameterized in $p$ so that blocks are separated by at least $p$ symbols and inequalities are tight on the boundary.`,
    },
    {
      id: 'pl-rubric-3',
      criterion: '3. No Extra Unjustified Split Assumptions',
      detail: String.raw`ONLY assume $|vxy| \leqslant p$ and $|vy| > 0$. Never pick a "specific" split or silently assume $x \neq \varepsilon$ or that $v$ and $y$ lie in separate blocks without proving it from $|vxy| \leqslant p$.`,
    },
    {
      id: 'pl-rubric-4',
      criterion: '4. Covering, Adequate, Non-Redundant Case Distinction',
      detail: String.raw`Cases must cover 100% of allowed 5-splits. Typically 2–5 cases are sufficient—avoid unnecessarily fine-grained splits that repeat identical arguments.`,
    },
    {
      id: 'pl-rubric-5',
      criterion: '5. Explicit Property Citations & Concrete Pumping Index i',
      detail: String.raw`Explicitly cite $|vxy| \leqslant p$ or $|vy| > 0$ when ruling out symbols or bounding counts, specify concrete $i$ (e.g., $i = 0$ or $i = 2$), and give clear arithmetic checking $uv^i x y^i z \notin L$.`,
    },
    {
      id: 'pl-rubric-6',
      criterion: '6. Explicit Appeal to the Pumping Lemma',
      detail: String.raw`Conclude explicitly that since every valid 5-split yields some $i \geqslant 0$ with $uv^i x y^i z \notin L$, by the Pumping Lemma for Context-Free Languages, $L$ is not context-free.`,
    },
  ],
  scoreBands: [
    { grade: 'E — Excellent', points: '10 / 10 (or 25 / 25)', summary: 'All 6 criteria concisely and completely covered.' },
    { grade: 'G — Good', points: '8 / 10', summary: 'Complete and convincing, with at most a minor omission, minor mistake, or unnecessary remark.' },
    { grade: 'S — Satisfactory', points: '6 / 10', summary: 'Proper case distinction and valid pumping arguments, though crucial reasoning steps are only limitedly motivated.' },
    { grade: 'I — Insufficient', points: '4 / 10', summary: 'Reasonable attempt at analyzing a string in $L$ by cases, but fails to be complete, covering, or convincing.' },
    { grade: 'P — Poor', points: '2 / 10', summary: 'Only a fraction of the required structure and reasoning is addressed.' },
    { grade: 'N — No score', points: '0 / 10', summary: 'Almost none of the aspects in the grading guidelines have been addressed.' },
  ],
  commonMistakes: [
    {
      title: 'Splitting Cases on #_a(vxy) Instead of #_a(vy)',
      source: 'Lecture 7 Slide 26 / Lecture 8 Slide 14',
      badExample: String.raw`\text{Case 1: } \#_a(vxy) > 0 \implies \#_a(uv^2 x y^2 z) > p`,
      goodExample: String.raw`\text{Case 1: } \#_a(vy) > 0 \implies \#_a(uv^2 x y^2 z) = p + \#_a(vy) > p`,
      explanation: String.raw`Only $v$ and $y$ are repeated when pumping! If $a$ sits only inside $x$, pumping gives $uv^2 x y^2 z$ with zero extra $a$'s.`,
    },
    {
      title: 'Misplaced Window Bound on SortedTriple (Exam 2025 Student Attempt, 10/25)',
      source: 'failed_exams/Screenshot 2025-06-14 111430.png',
      badExample: String.raw`\#_0(vy) = 1 \implies s_0 = 1^{p-q} 0 1^{p-d} 0 1^p \text{ with only } 1 \text{ zero deleted?}`,
      goodExample: String.raw`\#_0(vy) > 0 \implies \#_0(s_0) = \#_0(s) - \#_0(vy) < 2 \implies s_0 \notin ST`,
      explanation: String.raw`Deleting even one $0$ already destroys the two-$0$ separator requirement ($\#_0(s_0) < 2$), without guessing block positions! Likewise when $\#_0(vy) = 0$, pumping down the *first* block leaves $1^{p-r} 0 1^p 0 1^p$ which IS STILL in $ST$ ($p - r \leqslant p \leqslant p$)! Only the third block can be pumped down, while blocks 1 and 2 must be pumped UP.`,
    },
    {
      title: 'Quantifier Flip: "Not Satisfying PL" vs. "Can Be Pumped => CFL"',
      source: 'Lecture 7 Slide 27 / Bundle 2 Ex. 13',
      badExample: String.raw`\text{Every long word in } L \text{ can be pumped} \implies L \text{ is context-free}`,
      goodExample: String.raw`\text{The implication } \text{CFL} \implies \text{Pumping Property} \text{ is ONE-WAY only!}`,
      explanation: String.raw`The Pumping Lemma is necessary but NOT sufficient for context-freeness (see Bundle 2 Ex. 13: $L = \{\#^m a^i b^j c^k \mid m=1 \Rightarrow i=j=k\}$ satisfies the pumping property yet is non-CFL!).`,
    },
  ],
};
