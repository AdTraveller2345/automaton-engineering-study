import { TuringBoilerplateTemplate, TuringGuideData } from './types';

export const TURING_BOILERPLATE: TuringBoilerplateTemplate = {
  id: 'tm-reduction-standard',
  title: '2026 Undecidability Reduction Boilerplate (≤_T and ≤_m)',
  subtitle: 'Exact structures from Lecture 10 (Slides 16, 21), Lecture 11 (Slides 7–15), and Lecture 12 (Slide 25)',
  turingReductionLines: [
    String.raw`**1. Assume & Declare $R$:** Suppose, to arrive at a contradiction, that $B$ is decidable. Pick a TM $R$ that decides $B$.`,
    String.raw`**2. Construct $S$ & $M'$:** We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ as follows: On input $\langle M, w \rangle$, (1) compute $\langle M' \rangle$ where $M'$ is the transformed TM (hard-coding $M, w$), (2) run $R$ on $\langle M' \rangle$, and (3a/3b) accept/reject $\langle M, w \rangle$ according to $R$'s answer (flipping if $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}} \iff \langle M' \rangle \notin B$).`,
    String.raw`**3. Prove $S$ is a Decider:** Note that $S$ always terminates: computing $\langle M' \rangle$ terminates, and $R$ terminates because $R$ is assumed to be a decider. Hence $S$ is a decider.`,
    String.raw`**4. Prove $M$ accepts $w \iff S$ accepts $\langle M, w \rangle$ (3 Cases!):** Explicitly check all three outcomes for $M$ on $w$: (i) $M$ accepts $w$, (ii) $M$ rejects $w$, and (iii) $M$ diverges on $w$ (remember: $M$ is NOT assumed to be a decider!).`,
    String.raw`**5. Contradict & Conclude:** Thus $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting the undecidability of $\mathcal{A}_{\mathrm{TM}}$. Therefore no TM $R$ decides $B$, so $B$ is undecidable.`,
  ],
  manyOneReductionLines: [
    String.raw`**1. Choose Source Problem $A$:** Pick a known undecidable language $A$ (typically $\mathcal{A}_{\mathrm{TM}}$ or $\overline{\mathcal{A}_{\mathrm{TM}}}$).`,
    String.raw`**2. Define Computable Transformation $f$:** Define $f(\langle M, w \rangle) = \langle M' \rangle$ (or $\langle M_1, M_2 \rangle$), describing $M'$ on input $x$ explicitly. Note that $f$ is clearly computable by a TM that always terminates.`,
    String.raw`**3. Prove Equivalence $\langle M, w \rangle \in A \iff f(\langle M, w \rangle) \in B$:** Check both directions (or all three cases: $M$ accepts $w$, $M$ rejects $w$, $M$ diverges on $w$) to establish membership iff.`,
    String.raw`**4. Invoke Corollary:** Hence $A \leqslant_m B$. Since $A$ is undecidable and $A \leqslant_m B$, by the reduction corollary $B$ is undecidable.`,
  ],
  copyableTuringPlainText: `Suppose, to arrive at a contradiction, that B is decidable. Pick a TM R that decides B.
We construct a TM S to decide A_TM as follows.

TM S = "On input <M, w> where M is a TM and w is a word:
  1. Compute <M'> where M' is defined as:
     TM M' = "On input x:
       [Check special inputs / run M on w / accept or reject]"
  2. Run R on <M'>.
  3a. If R accepts <M'>, then S [accepts/rejects] <M, w>.
  3b. If R rejects <M'>, then S [rejects/accepts] <M, w>."

Note that S is a decider because transforming <M, w> into <M'> terminates and R is a decider.
Let M be a TM and w be a word. We show that M accepts w iff S accepts <M, w>:
- If M accepts w: then L(M') = [...], so <M'> in/not in B. Hence R accepts/rejects <M'>, so S accepts <M, w>.
- If M rejects w: then L(M') = [...], so <M'> not in/in B. Hence R rejects/accepts <M'>, so S rejects <M, w>.
- If M diverges on w: then L(M') = [...], so <M'> not in/in B. Hence R rejects/accepts <M'>, so S rejects <M, w>.

Thus S decides A_TM, contradicting the undecidability of A_TM. Therefore B is undecidable.`,
  copyableTuringLatex: String.raw`Suppose, to arrive at a contradiction, that $B$ is decidable. Pick a TM $R$ that decides $B$. We construct a TM $S$ to decide $\mathcal{A}_{\mathrm{TM}}$ as follows.

\begin{itemize}
  \item $S = \text{“On input } \langle M, w \rangle\text{: compute } \langle M' \rangle\text{; run } R \text{ on } \langle M' \rangle\text{; accept/reject } \langle M, w \rangle \text{ accordingly.”}$
  \item $M' = \text{“On input } x\text{: \dots”}$
\end{itemize}

Note that $S$ is a decider because computing $\langle M' \rangle$ terminates and $R$ is assumed to be a decider.
Let $M$ be a TM and $w$ be a word. We prove that $M$ accepts $w$ iff $S$ accepts $\langle M, w \rangle$:
\begin{itemize}
  \item If $M$ accepts $w$, then \dots, so $S$ accepts $\langle M, w \rangle$.
  \item If $M$ rejects $w$, then \dots, so $S$ rejects $\langle M, w \rangle$.
  \item If $M$ diverges on $w$, then \dots, so $S$ rejects $\langle M, w \rangle$.
\end{itemize}
Hence $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting the undecidability of $\mathcal{A}_{\mathrm{TM}}$. Thus $B$ is undecidable.`,
  copyableManyOnePlainText: `We prove B is undecidable by showing A_TM <=_m B (or co-A_TM <=_m B).
Define the computable function f by f(<M, w>) = <M'> where:
  TM M' = "On input x:
    [Check special inputs / simulate M on w]"
Clearly f can be computed by a TM that always terminates.
We validate that <M, w> in A_TM iff <M'> in B:
- If <M, w> in A_TM, then M accepts w, so L(M') = [...], hence <M'> in B.
- If <M, w> not in A_TM, then M rejects or diverges on w, so L(M') = [...], hence <M'> not in B.
Therefore A_TM <=_m B. Since A_TM is undecidable, B is undecidable.`,
  copyableManyOneLatex: String.raw`We show that $\mathcal{A}_{\mathrm{TM}} \leqslant_m B$ (or $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m B$). Define $f(\langle M, w \rangle) = \langle M' \rangle$ where:
\[
  M' = \text{“On input } x\text{: \dots”}
\]
The transformation $f$ is clearly computable by a TM. We verify that $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}} \iff f(\langle M, w \rangle) \in B$:
\begin{itemize}
  \item If $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}}$, then $M$ accepts $w$, so \dots, hence $\langle M' \rangle \in B$.
  \item If $\langle M, w \rangle \notin \mathcal{A}_{\mathrm{TM}}$, then $M$ rejects or diverges on $w$, so \dots, hence $\langle M' \rangle \notin B$.
\end{itemize}
Since $\mathcal{A}_{\mathrm{TM}}$ is undecidable and $\mathcal{A}_{\mathrm{TM}} \leqslant_m B$, it follows that $B$ is undecidable.`,
  fiveMachinesBreakdown: [
    {
      symbol: String.raw`R`,
      role: 'Assumed Decider for Target Problem B',
      notes: String.raw`Assumed for contradiction to decide $B$ (so $R$ always terminates). Never simulate $M$ directly inside $S$ without guarding divergence!`,
    },
    {
      symbol: String.raw`S`,
      role: 'Constructed Decider for Known Undecidable Problem A',
      notes: String.raw`Takes $\langle M, w \rangle$, builds $\langle M' \rangle$ (does NOT run $M$ on $w$ itself!), feeds $\langle M' \rangle$ to $R$, and optionally flips $R$'s decision.`,
    },
    {
      symbol: String.raw`M,\; w`,
      role: 'Arbitrary Input TM & Word',
      notes: String.raw`Decoded from input $\langle M, w \rangle$ of $S$. Crucial: $M$ may accept, reject, OR diverge on $w$!`,
    },
    {
      symbol: String.raw`M' \text{ (or } M_1, M_2\text{)}`,
      role: 'Constructed Machine(s) Built by S / T',
      notes: String.raw`Hard-codes $M$ and $w$. $S$ only writes down the description $\langle M' \rangle$ (always terminates!); $M'$ only simulates $M$ on $w$ when someone runs $M'$ (which $S$ never does—$R$ analyzes $\langle M' \rangle$).`,
    },
    {
      symbol: String.raw`\text{Input } x \text{ of } M'`,
      role: 'Dummy / Filter Input Read by M’',
      notes: String.raw`$M'$ filters on $x$ (e.g. $x = 100$ vs $x = 001$, or $x \in \{a^i b^i c^i\}$, or ignores $x$ altogether) to shape $\mathcal{L}(M')$ depending on whether $M$ accepts $w$.`,
    },
  ],
  methodComparison: [
    {
      aspect: 'Proof Style',
      turingReduction: String.raw`Proof by contradiction: assume decider $R$ for $B$, build decider $S$ for $\mathcal{A}_{\mathrm{TM}}$, show $S$ halts & $L(S) = \mathcal{A}_{\mathrm{TM}}$.`,
      manyOneReduction: String.raw`Direct function $f$: prove $f$ is computable and $\forall x:\; x \in A \iff f(x) \in B$, then cite the $\leqslant_m$ undecidability corollary.`,
    },
    {
      aspect: 'Flipping Output (Complement)',
      turingReduction: String.raw`Easy: just swap step 3a and 3b in $S$ (if $R$ accepts then $S$ rejects, and vice versa).`,
      manyOneReduction: String.raw`Cannot flip inside $f$! Must instead reduce from $\overline{\mathcal{A}_{\mathrm{TM}}}$ ($\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m B$).`,
    },
    {
      aspect: 'Extra Power (RE / co-RE)',
      turingReduction: String.raw`Proves undecidability only (cannot distinguish RE from non-RE, since $\mathcal{A}_{\mathrm{TM}} \leqslant_T \overline{\mathcal{A}_{\mathrm{TM}}}$).`,
      manyOneReduction: String.raw`Also proves non-RE! E.g. $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m \mathcal{EQ}_{\mathrm{TM}}$ proves $\mathcal{EQ}_{\mathrm{TM}}$ is NOT recursively enumerable (Sheet 6 Ex. 5).`,
    },
    {
      aspect: 'Exam 2026 Expectation',
      turingReduction: String.raw`Fully accepted in 2026 (Lecture 12 Slide 25: "You can choose which reduction to use").`,
      manyOneReduction: String.raw`Fully accepted in 2026 (unless a question specifically asks for $\leqslant_m$ or non-RE!).`,
    },
  ],
  workedExampleId: 'tm-s6-ex1-revclosed',
};

export const TURING_GUIDE: TuringGuideData = {
  decidableDefinition: String.raw`\text{A TM } M \text{ is a \textbf{decider} if it terminates (accepts or rejects) on every input } w \in \Sigma^*.\quad L \text{ is \textbf{decidable} iff } L = \mathcal{L}(M) \text{ for some decider } M.`,
  recognizableDefinition: String.raw`L \text{ is \textbf{Turing-recognizable} (equivalently, \textbf{recursively enumerable / RE}) iff } L = \mathcal{L}(M) \text{ for some TM } M \text{ (which may diverge when } w \notin L\text{).}`,
  manyOneDefinition: String.raw`A \leqslant_m B \iff \exists \text{ computable } f : \Sigma^* \to \Sigma^* \text{ such that } \forall x \in \Sigma^*:\; \bigl(x \in A \iff f(x) \in B\bigr).`,
  arithmeticalHierarchy: [
    {
      level: String.raw`\text{Decidable } (\Delta_1^0 = \mathrm{RE} \cap \mathrm{co\text{-}RE})`,
      examples: String.raw`\mathcal{A}_{\mathrm{DFA}},\; \mathcal{A}_{\mathrm{NFA}},\; \mathcal{E}_{\mathrm{DFA}},\; \mathcal{EQ}_{\mathrm{DFA}},\; \mathcal{A}_{\mathrm{CFG}},\; \mathit{Timeout}\mathcal{H}_{\mathrm{TM}}`,
      meaning: String.raw`Closed under complement, union, intersection, concatenation, star. Both $L$ and $\overline{L}$ are RE.`,
    },
    {
      level: String.raw`\mathrm{RE} = \Sigma_1^0 \text{ (Turing-Recognizable)}`,
      examples: String.raw`\mathcal{A}_{\mathrm{TM}},\; \mathcal{H}_{\mathrm{TM}},\; \overline{\mathcal{E}_{\mathrm{TM}}}`,
      meaning: String.raw`Roughly $\exists k : P(x, k)$ ("accepts within $k$ steps"). Complete problem: $\mathcal{A}_{\mathrm{TM}}$ ($A \leqslant_m \mathcal{A}_{\mathrm{TM}} \iff A \in \mathrm{RE}$).`,
    },
    {
      level: String.raw`\mathrm{co\text{-}RE} = \Pi_1^0`,
      examples: String.raw`\overline{\mathcal{A}_{\mathrm{TM}}},\; \overline{\mathcal{H}_{\mathrm{TM}}},\; \mathcal{E}_{\mathrm{TM}}`,
      meaning: String.raw`Roughly $\forall k : P(x, k)$ (e.g., $\mathcal{E}_{\mathrm{TM}}$: no word is accepted in $k$ steps). Not RE if undecidable!`,
    },
    {
      level: String.raw`\text{Neither RE nor co-RE } (\Sigma_2^0 / \Pi_2^0 / \dots)`,
      examples: String.raw`\mathcal{EQ}_{\mathrm{TM}},\; \mathcal{ALL}_{\mathrm{TM}}`,
      meaning: String.raw`Both $\mathcal{A}_{\mathrm{TM}} \leqslant_m L$ and $\overline{\mathcal{A}_{\mathrm{TM}}} \leqslant_m L$ hold, so neither $L$ nor $\overline{L}$ can be RE.`,
    },
  ],
  decidabilityFacts: [
    {
      claim: String.raw`L \text{ decidable} \iff L \text{ is RE and } \overline{L} \text{ is RE}`,
      status: 'Theorem',
      explanation: String.raw`Run recognizers for $L$ and $\overline{L}$ in parallel (one step each); since every $x$ is in $L$ or $\overline{L}$, one must eventually accept.`,
    },
    {
      claim: String.raw`\text{Decidable languages are closed under complement}`,
      status: 'Closed',
      explanation: String.raw`Swap accept and reject states of a decider $R$ for $L$. (Wait: does NOT work for recognizers because diverging stays diverging!)`,
    },
    {
      claim: String.raw`\text{RE languages are closed under } \cup,\; \cdot,\; *,\; \cap`,
      status: 'Closed',
      explanation: String.raw`Sheet 6 Exercise 9: parallel simulation for $\cup$ and $\cap$; step-bounded dovetailing (` + '`max_nr`' + ` / ` + '`cnt`' + `) for $\cdot$ and $*$. NOT closed under complement.`,
    },
    {
      claim: String.raw`\mathcal{A}_{\mathrm{NFA}} \text{ vs } \mathcal{A}_{\mathrm{TM}}`,
      status: 'Trap Avoided',
      explanation: String.raw`Lecture 10 Slide 6–7: simulating NFA runs one by one can diverge on $\varepsilon$-loops! Convert NFA $\to$ DFA first (powerset construction), then run $\mathcal{A}_{\mathrm{DFA}}$ decider.`,
    },
  ],
  markingGuidelines: [
    {
      id: 'tm-rubric-1',
      criterion: '1. Alleged Decider Construction for A_TM (or Known Undecidable Problem)',
      detail: String.raw`Includes the construction of a TM $S$ intended to decide $\mathcal{A}_{\mathrm{TM}}$ (or states the mapping reduction $A \leqslant_m B$ cleanly).`,
    },
    {
      id: 'tm-rubric-2',
      criterion: '2. Clear Assumed Decider R & Transformer T / M’',
      detail: String.raw`Explicitly assumes a decider $R$ for the target language $B$ and clearly defines how $\langle M, w \rangle$ is transformed into $\langle M' \rangle$.`,
    },
    {
      id: 'tm-rubric-3',
      criterion: '3. No Uncomputable Branching on Divergence!',
      detail: String.raw`The definition of $M'$ must NOT say "if $M$ diverges on $w$ then accept/reject"! Divergence can only cause $M'$ itself to diverge during simulation.`,
    },
    {
      id: 'tm-rubric-4',
      criterion: '4. Explicit Property / Table Connecting M on w to M’',
      detail: String.raw`Explicitly states what $\mathcal{L}(M')$ (or membership $\langle M' \rangle \in B$) is when $M$ accepts $w$, rejects $w$, and diverges on $w$.`,
    },
    {
      id: 'tm-rubric-5',
      criterion: '5. Argue That S Is a Decider',
      detail: String.raw`Notes why $S$ always terminates: constructing $\langle M' \rangle$ is syntactic (no simulation of $M$ inside $S$!) and $R$ is assumed to be a decider.`,
    },
    {
      id: 'tm-rubric-6',
      criterion: '6. Correct & Concise Equivalence / Case Proof',
      detail: String.raw`Proves $\langle M, w \rangle \in \mathcal{A}_{\mathrm{TM}} \iff S \text{ accepts } \langle M, w \rangle$ (covering accepts, rejects, diverges) with every bi-implication justified.`,
    },
    {
      id: 'tm-rubric-7',
      criterion: '7. Explicit Contradiction & Conclusion',
      detail: String.raw`Concludes that $S$ decides $\mathcal{A}_{\mathrm{TM}}$, contradicting undecidability of $\mathcal{A}_{\mathrm{TM}}$, hence no decider $R$ exists and $B$ is undecidable.`,
    },
  ],
  scoreBands: [
    { grade: 'E — Excellent', points: '10 / 10 (or 20 / 20)', summary: 'All 7 marking criteria concisely and completely covered.' },
    { grade: 'G — Good', points: '8 / 10 (or 15 / 20)', summary: 'Complete and convincing, with at most a minor omission, minor mistake, or missing flip.' },
    { grade: 'S — Satisfactory', points: '6 / 10 (or 10 / 20)', summary: 'Clear definition of alleged TM and correspondence proof, though minor mistakes or limited motivation.' },
    { grade: 'I — Insufficient', points: '4 / 10 (or 5 / 20)', summary: 'Reasonable effort to construct $S$ / $M’$ with plausible partial argumentation.' },
    { grade: 'P — Poor', points: '2 / 10', summary: 'Only a small fraction of the structure and reasoning addressed.' },
    { grade: 'N — No score', points: '0 / 10', summary: 'Missing overall structure, e.g., no construction of $M’$ / $T$ at all.' },
  ],
  commonMistakes: [
    {
      title: 'Branching on Divergence Inside M’ (Uncomputable!)',
      source: 'marking-undecidability.pdf Criterion 3',
      badExample: String.raw`\text{2c. If } M \text{ diverges on } w \text{ then } M' \text{ rejects } x`,
      goodExample: String.raw`\text{1. Run } M \text{ on } w.\; \text{2a. If } M \text{ accepts } w,\; \dots\; \text{2b. If } M \text{ rejects } w,\; \dots`,
      explanation: String.raw`A Turing machine cannot "detect" that simulating $M$ on $w$ diverges! If $M$ diverges on $w$, step 1 simply diverges too—you must design $M'$ so that diverging on $w$ (and thus $M'$ diverging on those inputs) lands on the SAME side of $B$ as rejecting $w$.`,
    },
    {
      title: 'Confusing "Does Not Accept" with "Rejects"',
      source: 'Lecture 10 Slide 20',
      badExample: String.raw`M \text{ does not accept } w \implies M \text{ rejects } w`,
      goodExample: String.raw`M \text{ does not accept } w \iff M \text{ rejects } w \text{ OR } M \text{ diverges on } w`,
      explanation: String.raw`$S$ is assumed to be a decider (so $S$ does not accept $\equiv S$ rejects), whereas the arbitrary input TM $M$ need NOT be a decider! Always verify all three cases: $M$ accepts $w$, $M$ rejects $w$, and $M$ diverges on $w$.`,
    },
    {
      title: 'Missing or Misplacing the Output Flip in S',
      source: 'Automata 2023 Final Exam Q3 Feedback',
      badExample: String.raw`S \text{ accepts } \langle M, w \rangle \text{ iff } R \text{ accepts } \langle M' \rangle \quad (\text{when } M \text{ accepts } w \implies \langle M' \rangle \notin B)`,
      goodExample: String.raw`\text{If } M \text{ accepts } w \implies \langle M' \rangle \notin B,\; \text{then } S \text{ must FLIP } R\text{'s output!}`,
      explanation: String.raw`In problems like $\mathit{EvenLength}_{\mathrm{TM}}$, $\mathcal{E}_{\mathrm{TM}}$, or $\mathcal{EQ}_{\mathrm{TM}}$ (with empty $M_2$), accepting $w$ puts $\langle M' \rangle$ OUTSIDE the target language $B$. Either flip $R$'s answer in $S$ (Turing reduction), or reduce from $\overline{\mathcal{A}_{\mathrm{TM}}}$ (many-one reduction).`,
    },
    {
      title: 'Wrong Quantifier Check in EvenLength_TM / Universal Properties',
      source: 'Automata 2023 Final Exam Q3 Feedback',
      badExample: String.raw`M' \text{ accepts even-length words only when } M \text{ accepts } w`,
      goodExample: String.raw`\langle M' \rangle \in EL \iff \text{NO odd-length word is accepted by } M'`,
      explanation: String.raw`For $\mathit{EvenLength}_{\mathrm{TM}} = \{\langle M' \rangle \mid M' \text{ accepts strings of even length only}\}$, accepting nothing ($\emptyset$) satisfies "all accepted strings have even length" vacuously! So $\emptyset \in EL$ while $\Sigma^* \notin EL$.`,
    },
  ],
};
