import { ProofBoilerplateData } from './types';

export const PROOF_BOILERPLATE: ProofBoilerplateData = {
  definitionReferences: [
    {
      id: 'def-language-automaton',
      phrase: String.raw`"By definition of $\mathcal{L}$" (or "Since $L = \mathcal{L}(D)$")`,
      sourceSlide: 'Handout 1 Slide 20 (DFA) & Handout 2 Slide 7 (NFA)',
      formalDefinitionLatex: String.raw`\mathcal{L}(M) = \{ w \in \Sigma^* \mid \exists q_f \in F : (q_0, w) \vdash_M^* (q_f, \varepsilon) \}`,
      bridgesFrom: String.raw`Set membership $w \in \mathcal{L}(M)$`,
      bridgesTo: String.raw`Existence of an accepting run $(q_0, w) \vdash_M^* (q_f, \varepsilon)$ with $q_f \in F$`,
      whenInSubset: String.raw`**Sentence 1:** Unpack $w \in \mathcal{L}(N)$ into $(q_0', w) \vdash_N^* (q_f', \varepsilon)$ for some $q_f' \in F'$. Also used at the end of $\subseteq$ to pack $(q_0, u') \vdash_D^* (q_f, \varepsilon)$ into $u' \in \mathcal{L}(D) = L$.`,
      whenInSuperset: String.raw`**Sentence 2:** Unpack the witness word $u' \in L = \mathcal{L}(D)$ into $(q_0, u') \vdash_D^* (q_f, \varepsilon)$ for some $q_f \in F$. Also used at the very end to pack $(q_0', w) \vdash_N^* (q_f', \varepsilon)$ into $w \in \mathcal{L}(N)$.`,
    },
    {
      id: 'def-transformer',
      phrase: String.raw`"By definition of $f$" (e.g., "By definition of $\mathit{Suffix}$")`,
      sourceSlide: 'Handout 4 Slides 9, 13, 17, 23 (Set Comprehensions)',
      formalDefinitionLatex: String.raw`f(L) = \{ \text{collected word } w \mid \exists \text{ witnesses } u, v \in \Sigma^* : \text{condition in } L \}`,
      bridgesFrom: String.raw`Membership in the transformed language $w \in f(L)$`,
      bridgesTo: String.raw`Existence of witness string(s) satisfying the condition in the original language $L$`,
      whenInSubset: String.raw`**Final Sentence of $\subseteq$:** Once you have shown the reconstructed word belongs to $\mathcal{L}(D) = L$ (e.g. $uw \in L$), conclude $w \in f(L)$.`,
      whenInSuperset: String.raw`**Sentence 1 of $\supseteq$:** Right after assuming $w \in f(L)$, unpack the set comprehension to pick the witness strings/symbols (e.g., "pick $u \in \Sigma^*$ such that $uw \in L$").`,
    },
    {
      id: 'structure-of-n',
      phrase: String.raw`"By the structure of $N$" (or "Since $q_0' \notin F'$, by construction of $N$")`,
      sourceSlide: 'Handout 4 Slides 10, 14, 18',
      formalDefinitionLatex: String.raw`(q_0', w) \vdash_N^* (q_f', \varepsilon) \implies \text{decomposed stages } (q_0', uv) \vdash_N^* \dots \vdash_N \dots \vdash_N^* (q_f', \varepsilon)`,
      bridgesFrom: String.raw`A single opaque multi-step run $(q_0', w) \vdash_N^* (q_f', \varepsilon)$ in $N$`,
      bridgesTo: String.raw`The mandatory stages and special transition(s) that any accepting path from $q_0'$ to $F'$ must pass through`,
      whenInSubset: String.raw`**Sentence 2 of $\subseteq$ (The SPLIT step in $N$):** Explain why the run cannot stay in the start state/copy (e.g., $q_0' \notin F'$ or start is in copy 1 while $F' = F \times \{2\}$), forcing it to take the special transition exactly once.`,
      whenInSuperset: String.raw`*Not needed in $\supseteq$* (in $\supseteq$ you build a specific run in $N$ directly rather than analyzing an unknown run).`,
    },
    {
      id: 'def-delta-prime',
      phrase: String.raw`"By definition of $\delta'$" (combined with definition of $\vdash_N$)`,
      sourceSlide: 'Handout 2 Slide 7 & Handout 4 Slides 9–10, 13–15',
      formalDefinitionLatex: String.raw`(s, w) \vdash_N (s', w') \iff \big(w = aw' \land s' \in \delta'(s, a)\big) \lor \big(w = w' \land s' \in \delta'(s, \varepsilon)\big)`,
      bridgesFrom: String.raw`A specific transition step in $N$ (in $\subseteq$) or a known computation in $D$ (in $\supseteq$)`,
      bridgesTo: String.raw`The set-comprehension condition in your $\delta'$ table connecting $N$ and $D$`,
      whenInSubset: String.raw`**The SWITCH step ($N \to D$):** Zoom in on the isolated special step in $N$ (e.g., $(q_0', w) \vdash_N (q, w)$ or $(\langle q, 1 \rangle, xv) \vdash_N (\langle q', 2 \rangle, v)$) and unpack the condition from $\delta'$ into a statement about $\vdash_D$ or $\vdash_D^*$.`,
      whenInSuperset: String.raw`**The SWITCH step ($D \to N$):** Take a piece of $D$'s expanded run (e.g., $(q_0, u) \vdash_D^* (q, \varepsilon)$ or $\delta(q, x) = q'$), note that it satisfies the rule in $\delta'$, and conclude that $N$ can make the corresponding transition.`,
    },
    {
      id: 'inherits-transitions',
      phrase: String.raw`"Since $N$ inherits (or copies) the transitions from $D$"`,
      sourceSlide: 'Handout 4 Slides 10, 14–15, 18',
      formalDefinitionLatex: String.raw`\delta'(q, a) = \{\delta(q, a)\} \implies \big((q, v) \vdash_N^* (q', \varepsilon) \iff (q, v) \vdash_D^* (q', \varepsilon)\big)`,
      bridgesFrom: String.raw`A multi-step normal subcomputation inside a copied copy of $Q$ in $N$`,
      bridgesTo: String.raw`The exact same multi-step subcomputation in the original DFA $D$ (and vice versa)`,
      whenInSubset: String.raw`**The SWITCH step ($N \to D$ for normal steps):** Convert the remaining normal segments like $(q, w) \vdash_N^* (q_f, \varepsilon)$ or $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ directly into $(q, w) \vdash_D^* (q_f, \varepsilon)$ and $(q_0, u) \vdash_D^* (q, \varepsilon)$.`,
      whenInSuperset: String.raw`**The SWITCH step ($D \to N$ for normal steps):** Lift normal segments $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q', v) \vdash_D^* (q_f, \varepsilon)$ directly into $N$'s copied states.`,
    },
    {
      id: 'computation-expansion',
      phrase: String.raw`"Expanding this computation yields some $q \in Q$ with..."`,
      sourceSlide: 'Handout 4 Slide 20 (Property 2: Computation Expansion)',
      formalDefinitionLatex: String.raw`(q, uv) \vdash_M^* (q'', \varepsilon) \implies \exists q' \in Q : (q, uv) \vdash_M^* (q', v) \vdash_M^* (q'', \varepsilon)`,
      bridgesFrom: String.raw`A full run of a concatenated word $(q_0, uv) \vdash_D^* (q_f, \varepsilon)$ in $D$`,
      bridgesTo: String.raw`Intermediate state(s) $q \in Q$ reached at the exact boundary between substrings $u$ and $v$`,
      whenInSubset: String.raw`*Rarely needed in $\subseteq$* (in $\subseteq$, "by the structure of $N$" already splits the run at the stage boundary).`,
      whenInSuperset: String.raw`**Sentence 3 of $\supseteq$ (The SPLIT step in $D$):** Immediately after getting $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$ or $(q_0, uxv) \vdash_D^* (q_f, \varepsilon)$, expand it at the substring boundaries to name the intermediate state(s) $q, q' \in Q$ that $N$ needs to visit.`,
    },
    {
      id: 'properties-turnstile',
      phrase: String.raw`"By properties of $\vdash^*$" (or "Putting these together we obtain...")`,
      sourceSlide: 'Handout 4 Slide 20 (Property 1: Independence of Future Input & Property 3: Transitivity)',
      formalDefinitionLatex: String.raw`(q_0, u) \vdash_D^* (q, \varepsilon) \;\land\; (q, w) \vdash_D^* (q_f, \varepsilon) \implies (q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)`,
      bridgesFrom: String.raw`Separate sub-computations in the same machine (e.g., $(q_0, u) \vdash_D^* (q, \varepsilon)$ and $(q, w) \vdash_D^* (q_f, \varepsilon)$)`,
      bridgesTo: String.raw`One single end-to-end accepting computation $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$`,
      whenInSubset: String.raw`**The GLUE step in $D$:** Append the remaining suffix to earlier pieces (by *independence of future input*) and chain the pieces together (by *transitivity*) into one full accepting run in $D$.`,
      whenInSuperset: String.raw`**The GLUE step in $N$:** Chain the lifted $N$-pieces together into $(q_0', w) \vdash_N^* (q_f', \varepsilon)$ (and implicitly strip unread suffixes from expanded $D$-runs before using $\delta'$).`,
    },
  ],
  pipelineComparison: [
    {
      stage: '1. Unpack to Full Run',
      phase: 'unpack',
      subsetMachine: 'Start in N',
      subsetAction: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there is $q_f' \in F'$ with $(q_0', w) \vdash_N^* (q_f', \varepsilon)$.`,
      supersetMachine: 'Start in f(L) → D',
      supersetAction: String.raw`Let $w \in f(L)$. **By definition of $f$**, pick witnesses (e.g. $uw \in L$). Since $L = \mathcal{L}(D)$, **by definition of $\mathcal{L}$**, there is $q_f \in F$ with $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$.`,
    },
    {
      stage: '2. SPLIT inside Current Machine',
      phase: 'split',
      subsetMachine: 'Stay in N',
      subsetAction: String.raw`**By the structure of $N$**, break $N$'s run at the special transition(s) / stage change: e.g. $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$.`,
      supersetMachine: 'Stay in D',
      supersetAction: String.raw`**Expanding this computation** in $D$, break $D$'s run at the substring boundary: e.g. $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$ for some $q \in Q$.`,
    },
    {
      stage: '3. SWITCH Machines Piece-by-Piece',
      phase: 'switch',
      subsetMachine: 'Switch N → D',
      subsetAction: String.raw`Translate each piece from $\vdash_N$ to $\vdash_D$:\n• Special step: **by definition of $\delta'$**, $(q_0', w) \vdash_N (q, w) \implies \exists u : (q_0, u) \vdash_D^* (q, \varepsilon)$.\n• Normal steps: **since $N$ inherits transitions from $D$**, $(q, w) \vdash_N^* (q_f, \varepsilon) \implies (q, w) \vdash_D^* (q_f, \varepsilon)$.`,
      supersetMachine: 'Switch D → N',
      supersetAction: String.raw`Translate each piece from $\vdash_D$ to $\vdash_N$:\n• First piece: $(q_0, u) \vdash_D^* (q, \varepsilon)$ triggers $(q_0', w) \vdash_N (q, w)$ **by definition of $\delta'$**.\n• Normal piece: $(q, w) \vdash_D^* (q_f, \varepsilon)$ gives $(q, w) \vdash_N^* (q_f, \varepsilon)$ **by definition of $\delta'$ (normal transitions)**.`,
    },
    {
      stage: '4. GLUE in New Machine & Conclude',
      phase: 'glue',
      subsetMachine: 'Glue in D → f(L)',
      subsetAction: String.raw`**By properties of $\vdash^*$**, glue the $D$-pieces into $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so $uw \in \mathcal{L}(D) = L$. **By definition of $f$**, conclude $w \in f(L)$.`,
      supersetMachine: 'Glue in N → L(N)',
      supersetAction: String.raw`**By properties of $\vdash^*$**, glue the $N$-pieces into $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$. **By definition of $\mathcal{L}$**, conclude $w \in \mathcal{L}(N)$.`,
    },
  ],
  languageRoles: [
    {
      role: '1. The Old / Input Language',
      setNotation: String.raw`$L$ (or $A, B$)`,
      automatonNotation: String.raw`$\mathcal{L}(D)$ — recognized by the given DFA $D = (Q, \Sigma, \delta, q_0, F)$`,
      whichWordsLiveHere: String.raw`The **original, untransformed witness words** (e.g., the full word $uw \in L$ in $\mathit{Suffix}(L)$, or $uxv \in L$ in $\mathit{DropOut}(L)$).`,
      machineAction: String.raw`DFA **$D$ always reads the original word** ($uw$ or $uxv$) from $q_0$ to $q_f \in F$.`,
      commonConfusionNote: String.raw`We already know $\mathcal{L}(D) = L$ by assumption! You never prove $L \subseteq \mathcal{L}(D)$; you use $L = \mathcal{L}(D)$ to convert between $uw \in L$ and $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$.`,
    },
    {
      role: '2. The New / Transformed Language',
      setNotation: String.raw`$f(L)$ (e.g., $\mathit{Suffix}(L)$, $\mathit{DropOut}(L)$)`,
      automatonNotation: String.raw`$\mathcal{L}(N)$ — recognized by your constructed NFA $N$ (or DFA $D'$)`,
      whichWordsLiveHere: String.raw`The **transformed candidate words $w$** (e.g., the suffix $w$ after chopping off $u$, or the word $uv$ after dropping $x$).`,
      machineAction: String.raw`NFA **$N$ only ever reads the transformed word $w$** (e.g. $w$ or $uv$), using $\varepsilon$-transitions or modified transitions to simulate skipping/mutating $u$ or $x$.`,
      commonConfusionNote: String.raw`The two proof directions $\subseteq$ and $\supseteq$ compare **$\mathcal{L}(N)$ and $f(L)$** (proving they are the exact same set). Also remember: in $\mathit{Suffix}(L)$, individual words get *shorter* ($|w| \leqslant |uw|$), but the set $\mathit{Suffix}(L)$ is a *superset* of $L$ ($L \subseteq \mathit{Suffix}(L)$) because choosing $u = \varepsilon$ keeps every original word in $L$ plus all shorter endings!`,
    },
  ],
  flavorBoilerplates: [
    {
      id: 'fresh-start',
      title: 'Pattern 1: Fresh Initial State with ε-Jump',
      subtitle: 'Q ∪ {q₀\'} — Used for Suffix, AfterEight, LeftQuotient, Mid',
      flavor: 'new-start-final',
      exampleExerciseId: 'suffix',
      exampleName: 'Suffix(L) — Official Handout 4 Slides 9–10',
      whenToUse: String.raw`Use when the automaton must skip an arbitrary prefix $u$ (or jump to any state reachable via a prefix condition) before reading the remaining suffix $w$ using $D$'s normal transitions.`,
      setupTemplate: {
        assumptions: String.raw`Let $L \subseteq \Sigma^*$ be a regular language. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = L$.`,
        tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
        transitions: [
          {
            lhs: String.raw`\delta'(q_0', \varepsilon)`,
            rhs: String.raw`\{ q \in Q \mid \exists u \in \Sigma^* : \text{[PREFIX\_CONDITION\_IN\_D]}(q_0, u, q) \}`,
          },
          {
            lhs: String.raw`\delta'(q_0', a)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(q, a)`,
            rhs: String.raw`\{\delta(q, a)\}`,
            condition: String.raw`\text{for all } q \in Q \text{ and } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(q, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } q \in Q`,
          },
        ],
        closingLine: String.raw`Thus, there is an NFA that accepts $f(L)$, so $f(L)$ is a regular language.`,
      },
      setupExample: {
        assumptions: String.raw`Suppose DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepts $L$.`,
        tupleDefinition: String.raw`N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \quad \text{where } q_0' \notin Q \text{ is fresh}`,
        transitions: [
          {
            lhs: String.raw`\delta'(q_0', a)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(q_0', \varepsilon)`,
            rhs: String.raw`\{ q' \mid \exists u \in \Sigma^* : (q_0, u) \vdash_D^* (q', \varepsilon) \}`,
          },
          {
            lhs: String.raw`\delta'(q, a)`,
            rhs: String.raw`\{\delta(q, a)\}`,
            condition: String.raw`\text{for all } q \in Q \text{ and } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(q, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } q \in Q`,
          },
        ],
        closingLine: String.raw`With that, we have shown that $\mathcal{L}(N) = \mathit{Suffix}(L)$, so $\mathit{Suffix}(L)$ is regular as needed.`,
      },
      subsetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack L(N)',
          machineContext: 'N',
          citationTrigger: String.raw`By definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there is $q_f \in F$ with $(q_0', w) \vdash_N^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$** there is $q_f \in F$ with $(q_0', w) \vdash_N^* (q_f, \varepsilon)$.`,
          whyHere: 'Translates language membership w ∈ L(N) into an accepting computation in N.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in N',
          machineContext: 'N',
          citationTrigger: String.raw`Since $q_0'$ is not accepting in $N$, by the structure of $N$`,
          templateText: String.raw`**Since $q_0'$ is not accepting in $N$, by the structure of $N$**, the first step must be an $\varepsilon$-transition to some $q \in Q$ such that $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`**Since $q_0'$ is not accepting in $N$, by the structure of $N$**, there must be $q \in Q$ such that $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$.`,
          whyHere: 'Isolates the special initial ε-transition from the normal transitions in Q.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch N → D (Special Step)',
          machineContext: 'N->D',
          citationTrigger: String.raw`By definition of $\delta'$`,
          templateText: String.raw`Then **by definition of $\delta'$** there exists $u \in \Sigma^*$ such that $(q_0, u) \vdash_D^* (q, \varepsilon)$ [or prefix condition].`,
          exampleText: String.raw`Then **by definition of $\delta'$** there exists $u \in \Sigma^*$ such that $(q_0, u) \vdash_D^* (q, \varepsilon)$.`,
          whyHere: 'Unpacks q ∈ δ\'(q₀\', ε) into the prefix computation that D performs on u.',
        },
        {
          phase: 'switch',
          phaseLabel: '4. Switch N → D (Normal Steps)',
          machineContext: 'N->D',
          citationTrigger: String.raw`Since $N$ inherits the transitions from $D$`,
          templateText: String.raw`Moreover, **since $N$ inherits the transitions from $D$**, we have that $(q, w) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Moreover **since $N$ inherits the transitions from $D$** we have that $(q, w) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Converts the remaining multi-step run in Q from ⊢*_N to ⊢*_D.',
        },
        {
          phase: 'glue',
          phaseLabel: '5. Glue in D & Conclude',
          machineContext: 'D',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$ ... By definition of $f$`,
          templateText: String.raw`**By properties of $\vdash^*$** (independence of future input and transitivity) it follows that $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so **by definition of $\mathcal{L}$**, $uw \in \mathcal{L}(D) = L$. Therefore, **by definition of $f$**, we have that $w \in f(L)$.`,
          exampleText: String.raw`**By properties of $\vdash^*$** it follows that $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so $uw \in \mathcal{L}(D)$. Therefore, **by definition** we have that $w \in \mathit{Suffix}(L)$.`,
          whyHere: 'Combines the two D-runs via independence of future input + transitivity, then applies the definition of L and f(L).',
        },
      ],
      supersetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack f(L) & L(D)',
          machineContext: 'D',
          citationTrigger: String.raw`By definition of $f$ ... Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in f(L)$. **By definition of $f$**, pick $u \in \Sigma^*$ such that $uw \in L$. **Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$**, there exists $q_f \in F$ such that $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathit{Suffix}(L)$. **By definition of $\mathit{Suffix}$**, pick $u \in \Sigma^*$ such that $uw \in L$. **Since $L = \mathcal{L}(D)$** there exists $q_f \in F$ such that $(q_0, uw) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Extracts the witness prefix u and converts uw ∈ L into a full run in D.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in D',
          machineContext: 'D',
          citationTrigger: String.raw`Expanding this computation ... By properties of $\vdash^*$`,
          templateText: String.raw`**Expanding this computation** yields some $q \in Q$ with $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$, so **by properties of $\vdash^*$ (independence of future input)** we have $(q_0, u) \vdash_D^* (q, \varepsilon)$.`,
          exampleText: String.raw`**Expanding this computation** yields some $q \in Q$ with $(q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Uses computation expansion to find the state q ∈ Q reached in D right after reading prefix u.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch D → N (Both Pieces)',
          machineContext: 'D->N',
          citationTrigger: String.raw`By definition of $\delta'$ ... Since $N$ inherits the transitions from $D$`,
          templateText: String.raw`**By definition of $\delta'$** it follows that $q \in \delta'(q_0', \varepsilon)$, hence $(q_0', w) \vdash_N (q, w)$; moreover, **since $N$ inherits the transitions from $D$**, we have $(q, w) \vdash_N^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`**By definition of $\delta'$** it follows that $(q_0', w) \vdash_N (q, w)$ (the $\varepsilon$-transitions) and $(q, w) \vdash_N^* (q_f, \varepsilon)$ (normal transitions).`,
          whyHere: 'Verifies that (q₀, u) ⊢*_D (q, ε) triggers q ∈ δ\'(q₀\', ε) and normal transitions copy (q, w) ⊢*_D (q_f, ε).',
        },
        {
          phase: 'glue',
          phaseLabel: '4. Glue in N & Conclude',
          machineContext: 'N',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$`,
          templateText: String.raw`**By properties of $\vdash^*$** (transitivity), we obtain $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$ with $q_f \in F$, so **by definition of $\mathcal{L}$**, $w \in \mathcal{L}(N)$.`,
          exampleText: String.raw`**Hence, $w \in \mathcal{L}(N)$ as demonstrated by the computation** $(q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon)$.`,
          whyHere: 'Chains the ε-step and normal steps into a complete accepting run in N.',
        },
      ],
      copyablePlainText: `Let L be a regular language. Pick a DFA D = (Q, Σ, δ, q₀, F) that accepts L.
We construct the NFA N = (Q ∪ {q₀'}, Σ, δ', q₀', F) where q₀' ∉ Q is fresh and δ' is defined by:
  δ'(q₀', ε) = { q ∈ Q | ∃u ∈ Σ* : (q₀, u) ⊢*_D (q, ε) }
  δ'(q₀', a) = ∅                for all a ∈ Σ
  δ'(q, a)   = {δ(q, a)}        for all q ∈ Q and a ∈ Σ
  δ'(q, ε)   = ∅                for all q ∈ Q

We show that L(N) = f(L) by two set inclusions.

⊆: Let w ∈ L(N). By definition of L there is q_f ∈ F with (q₀', w) ⊢*_N (q_f, ε). Since q₀' is not accepting in N, by the structure of N, there must be q ∈ Q such that (q₀', w) ⊢_N (q, w) ⊢*_N (q_f, ε). Then by definition of δ' there exists u ∈ Σ* such that (q₀, u) ⊢*_D (q, ε). Moreover, since N inherits the transitions from D, we have that (q, w) ⊢*_D (q_f, ε). By properties of ⊢* (independence of future input and transitivity) it follows that (q₀, uw) ⊢*_D (q, w) ⊢*_D (q_f, ε), so by definition of L, uw ∈ L(D) = L. Therefore, by definition of f, we have that w ∈ f(L).

⊇: Let w ∈ f(L). By definition of f, pick u ∈ Σ* such that uw ∈ L. Since L = L(D), by definition of L there exists q_f ∈ F such that (q₀, uw) ⊢*_D (q_f, ε). Expanding this computation yields some q ∈ Q with (q₀, uw) ⊢*_D (q, w) ⊢*_D (q_f, ε), so by properties of ⊢* (independence of future input) we have (q₀, u) ⊢*_D (q, ε). By definition of δ' it follows that q ∈ δ'(q₀', ε), hence (q₀', w) ⊢_N (q, w); moreover, since N inherits the transitions from D, we have (q, w) ⊢*_N (q_f, ε). By properties of ⊢* (transitivity), (q₀', w) ⊢_N (q, w) ⊢*_N (q_f, ε) with q_f ∈ F, so by definition of L we conclude w ∈ L(N).

Thus, there is an NFA that accepts f(L), so f(L) is regular.`,
      copyableLatex: String.raw`\text{Let } L \text{ be a regular language. Pick a DFA } D = (Q, \Sigma, \delta, q_0, F) \text{ that accepts } L.
\text{We construct the NFA } N = (Q \cup \{q_0'\}, \Sigma, \delta', q_0', F) \text{ where } q_0' \notin Q \text{ is fresh and:}
\begin{aligned}
  \delta'(q_0', \varepsilon) &= \{ q \in Q \mid \exists u \in \Sigma^* : (q_0, u) \vdash_D^* (q, \varepsilon) \} \\
  \delta'(q_0', a) &= \emptyset && \text{for all } a \in \Sigma \\
  \delta'(q, a) &= \{\delta(q, a)\} && \text{for all } q \in Q,\; a \in \Sigma \\
  \delta'(q, \varepsilon) &= \emptyset && \text{for all } q \in Q
\end{aligned}

\text{We show that } \mathcal{L}(N) = f(L) \text{ by two set inclusions.}

\subseteq:\; \text{Let } w \in \mathcal{L}(N). \text{ By definition of } \mathcal{L} \text{ there is } q_f \in F \text{ with } (q_0', w) \vdash_N^* (q_f, \varepsilon). \text{ Since } q_0' \notin F, \text{ by the structure of } N, \text{ there must be } q \in Q \text{ such that } (q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon). \text{ Then by definition of } \delta' \text{ there exists } u \in \Sigma^* \text{ such that } (q_0, u) \vdash_D^* (q, \varepsilon). \text{ Moreover, since } N \text{ inherits the transitions from } D, \text{ we have } (q, w) \vdash_D^* (q_f, \varepsilon). \text{ By properties of } \vdash^* \text{ it follows that } (q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon), \text{ so by definition of } \mathcal{L}, \; uw \in \mathcal{L}(D) = L. \text{ Therefore, by definition of } f, \text{ we have } w \in f(L).

\supseteq:\; \text{Let } w \in f(L). \text{ By definition of } f, \text{ pick } u \in \Sigma^* \text{ such that } uw \in L. \text{ Since } L = \mathcal{L}(D), \text{ by definition of } \mathcal{L} \text{ there exists } q_f \in F \text{ such that } (q_0, uw) \vdash_D^* (q_f, \varepsilon). \text{ Expanding this computation yields some } q \in Q \text{ with } (q_0, uw) \vdash_D^* (q, w) \vdash_D^* (q_f, \varepsilon), \text{ so by properties of } \vdash^* \text{ we have } (q_0, u) \vdash_D^* (q, \varepsilon). \text{ By definition of } \delta' \text{ we have } (q_0', w) \vdash_N (q, w), \text{ and since } N \text{ inherits the transitions from } D, \; (q, w) \vdash_N^* (q_f, \varepsilon). \text{ By properties of } \vdash^*, \; (q_0', w) \vdash_N (q, w) \vdash_N^* (q_f, \varepsilon) \text{ with } q_f \in F, \text{ so by definition of } \mathcal{L}, \; w \in \mathcal{L}(N).`,
    },
    {
      id: 'multi-copy',
      title: 'Pattern 2: Multi-Copy / Two-Stage NFA',
      subtitle: 'Q × {1, 2} — Used for DropOut, Noisy, Multidip, Skip_abc, TwoParts',
      flavor: 'multi-copy',
      exampleExerciseId: 'drop-out',
      exampleName: 'DropOut(L) — Official Handout 4 Slides 13–15',
      whenToUse: String.raw`Use when an operation performs a special action **exactly once** somewhere inside a word (e.g., deleting one symbol $x$, flipping $x \neq y$, or passing through an intermediate final state). Copy 1 is "before the edit"; Copy 2 is "after the edit".`,
      setupTemplate: {
        assumptions: String.raw`Let $L \subseteq \Sigma^*$ be a regular language. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
        tupleDefinition: String.raw`N = (Q \times \{1, 2\}, \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{2\})`,
        transitions: [
          {
            lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`,
            rhs: String.raw`\{\langle \delta(q, a), 1 \rangle\}`,
            condition: String.raw`\text{for all } q \in Q \text{ and } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon \text{ or } a)`,
            rhs: String.raw`\{ \langle q', 2 \rangle \mid \text{[STAGE\_SWITCH\_CONDITION]}(q, q') \}`,
            condition: String.raw`\text{for all } q \in Q`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`,
            rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`,
            condition: String.raw`\text{for all } q \in Q \text{ and } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } q \in Q`,
          },
        ],
        closingLine: String.raw`Since NFA $N$ accepts $f(L)$, it follows that $f(L)$ is regular.`,
      },
      setupExample: {
        assumptions: String.raw`Suppose DFA $D = (Q, \Sigma, \delta, q_0, F)$ accepts $L$.`,
        tupleDefinition: String.raw`N = (Q \times \{1, 2\}, \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{2\})`,
        transitions: [
          {
            lhs: String.raw`\delta'(\langle q, 1 \rangle, a)`,
            rhs: String.raw`\{\langle \delta(q, a), 1 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma \text{ and } q \in Q`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 1 \rangle, \varepsilon)`,
            rhs: String.raw`\{ \langle q', 2 \rangle \mid \exists x \in \Sigma : \delta(q, x) = q' \}`,
            condition: String.raw`\text{for all } q \in Q`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 2 \rangle, a)`,
            rhs: String.raw`\{\langle \delta(q, a), 2 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma \text{ and } q \in Q`,
          },
          {
            lhs: String.raw`\delta'(\langle q, 2 \rangle, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } q \in Q`,
          },
        ],
        closingLine: String.raw`Since NFA $N$ recognizes $\mathit{DropOut}(L)$, it follows that $\mathit{DropOut}(L)$ is regular.`,
      },
      subsetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack L(N)',
          machineContext: 'N',
          citationTrigger: String.raw`By definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there exists $q_f \in F$ such that $(\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Unpacks w ∈ L(N) into a run from initial state ⟨q₀, 1⟩ to an accepting state ⟨q_f, 2⟩ ∈ F × {2}.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split into Stage 1, Bridge, Stage 2',
          machineContext: 'N',
          citationTrigger: String.raw`By the structure of $N$`,
          templateText: String.raw`**By the structure of $N$**, this NFA computation must switch from stage 1 to stage 2 exactly once. More formally, there exist $u, v \in \Sigma^*$ (and $x \in \Sigma$ if consuming a letter) such that $w = uv$ and $q, q' \in Q$ with $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          exampleText: String.raw`**By the structure of $N$**, this NFA computation must switch from stage 1 to stage 2. More formally, there exist $u, v \in \Sigma^*$ such that $w = uv$ and there exist $q, q' \in Q$ such that $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Decomposes the run into Stage 1 (in Q × {1}), the single 1 → 2 bridge transition, and Stage 2 (in Q × {2}).',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch N → D (Bridge Step)',
          machineContext: 'N->D',
          citationTrigger: String.raw`By definition of $\delta'$ ... By definition of $\vdash_D$`,
          templateText: String.raw`From the bridge transition $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$, **by definition of $\delta'$**, there exists $x \in \Sigma$ such that $\delta(q, x) = q'$, so **by definition of $\vdash_D$**, $(q, x) \vdash_D (q', \varepsilon)$.`,
          exampleText: String.raw`From the $\varepsilon$-transition $(\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v)$ it follows **by definition of $\delta'$** that there is $x \in \Sigma$ such that $\delta(q, x) = q'$. Therefore $(q, x) \vdash_D (q', \varepsilon)$.`,
          whyHere: 'Translates the 1 → 2 stage jump in N into the skipped/modified step in D.',
        },
        {
          phase: 'switch',
          phaseLabel: '4. Switch N → D (Stage 1 & Stage 2)',
          machineContext: 'N->D',
          citationTrigger: String.raw`Since $N$ copies transitions from $D$ ... By properties of $\vdash^*$`,
          templateText: String.raw`**Since $N$ copies transitions from $D$ in its normal transitions**, by properties of $\vdash^*$ (independence of future input), from $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v)$ we get $(q_0, u) \vdash_D^* (q, \varepsilon)$, and from $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$ we get $(q', v) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`**Since $N$ copies transitions from $D$ in its normal transitions**, from $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v)$ it follows that $(q_0, u) \vdash_D^* (q, \varepsilon)$, and from $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$ it follows that $(q', v) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Converts both Stage 1 (on u) and Stage 2 (on v) from N back to D.',
        },
        {
          phase: 'glue',
          phaseLabel: '5. Glue in D & Conclude',
          machineContext: 'D',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$ ... By definition of $f$`,
          templateText: String.raw`**Putting these three together by properties of $\vdash^*$** (independence of future input and transitivity), it follows that $(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$, hence **by definition of $\mathcal{L}$**, $uxv \in \mathcal{L}(D) = L$. Therefore, **by definition of $f$**, $w = uv \in f(L)$ as needed.`,
          exampleText: String.raw`**Putting these three together** it follows that $(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$, hence $uxv \in \mathcal{L}(D) = L$. Hence, $w = uv \in \mathit{DropOut}(L)$ as needed.`,
          whyHere: 'Stitches the three D-segments into one accepting run of uxv in D.',
        },
      ],
      supersetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack f(L) & L(D)',
          machineContext: 'D',
          citationTrigger: String.raw`By definition of $f$ ... Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in f(L)$. **By definition of $f$**, there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uv$ and $uxv \in L$. **Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$**, there exists $q_f \in F$ with $(q_0, uxv) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathit{DropOut}(L)$. **By definition** there exist $u, v \in \Sigma^*$ and $x \in \Sigma$ such that $w = uv$ and $uxv \in L$. **Since $L = \mathcal{L}(D)$**, there exists $q_f \in F$ with $(q_0, uxv) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Unpacks w ∈ f(L) into witness parts u, x, v and an accepting run of uxv in D.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in D',
          machineContext: 'D',
          citationTrigger: String.raw`Expanding this computation`,
          templateText: String.raw`**Expanding this computation** yields states $q, q' \in Q$ such that $(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`**Expanding this computation** yields $(q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Splits D\'s run right before x (at state q) and right after x (at state q\').',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch D → N (Bridge & Normal Stages)',
          machineContext: 'D->N',
          citationTrigger: String.raw`By definition of $\vdash_D$ and $\delta'$ ... Since $N$ inherits the transitions from $D$`,
          templateText: String.raw`From $(q, xv) \vdash_D (q', v)$, **by definition of $\vdash_D$** we have $\delta(q, x) = q'$, so **by definition of $\delta'$**, $\langle q', 2 \rangle \in \delta'(\langle q, 1 \rangle, \varepsilon)$, hence $(\langle q, 1 \rangle, \varepsilon) \vdash_N (\langle q', 2 \rangle, \varepsilon)$. Moreover, **by properties of $\vdash_D^*$ (independence of future input)** and **since $N$ inherits the transitions from $D$**, we have $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          exampleText: String.raw`Since $\delta(q, x) = q'$ it follows **by definition of $\delta'$** that $\langle q', 2 \rangle \in \delta'(\langle q, 1 \rangle, \varepsilon)$, hence $(\langle q, 1 \rangle, \varepsilon) \vdash_N (\langle q', 2 \rangle, \varepsilon)$. Moreover **since $N$ inherits the transitions from $D$**, we have that $(\langle q_0, 1 \rangle, u) \vdash_N^* (\langle q, 1 \rangle, \varepsilon)$ and $(\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Lifts each of the three segments (u in Copy 1, x as the 1 → 2 jump, v in Copy 2) into N.',
        },
        {
          phase: 'glue',
          phaseLabel: '4. Glue in N & Conclude',
          machineContext: 'N',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$`,
          templateText: String.raw`**By properties of $\vdash^*$** (independence of future input and transitivity), $w = uv$ is accepted by $N$ via $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$ with $\langle q_f, 2 \rangle \in F \times \{2\}$, so **by definition of $\mathcal{L}$**, $w \in \mathcal{L}(N)$.`,
          exampleText: String.raw`**Therefore, $w = uv$ is accepted by $N$ as follows** $(\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Combines the three N-segments into a single accepting run in N.',
        },
      ],
      copyablePlainText: `Let L be a regular language and consider a DFA D = (Q, Σ, δ, q₀, F) that accepts L.
Define the NFA N = (Q × {1, 2}, Σ, δ', ⟨q₀, 1⟩, F × {2}) where δ' is defined as follows:
  δ'(⟨q, 1⟩, a) = {⟨δ(q, a), 1⟩}                          for all q ∈ Q, a ∈ Σ
  δ'(⟨q, 1⟩, ε) = { ⟨q', 2⟩ | ∃x ∈ Σ : δ(q, x) = q' }    for all q ∈ Q
  δ'(⟨q, 2⟩, a) = {⟨δ(q, a), 2⟩}                          for all q ∈ Q, a ∈ Σ
  δ'(⟨q, 2⟩, ε) = ∅                                       for all q ∈ Q

We show that L(N) = f(L) by showing two set inclusions.

⊆: Let w ∈ L(N). By definition of L, there exists q_f ∈ F such that (⟨q₀, 1⟩, w) ⊢*_N (⟨q_f, 2⟩, ε). By the structure of N, this NFA computation must switch from stage 1 to stage 2. More formally, there exist u, v ∈ Σ* such that w = uv and there exist q, q' ∈ Q such that:
  (⟨q₀, 1⟩, uv) ⊢*_N (⟨q, 1⟩, v) ⊢_N (⟨q', 2⟩, v) ⊢*_N (⟨q_f, 2⟩, ε).
• Since N copies transitions from D in its normal transitions, by properties of ⊢* (independence of future input), from (⟨q₀, 1⟩, uv) ⊢*_N (⟨q, 1⟩, v) it follows that (q₀, u) ⊢*_D (q, ε).
• From the transition (⟨q, 1⟩, v) ⊢_N (⟨q', 2⟩, v), by definition of δ', there is x ∈ Σ such that δ(q, x) = q', so by definition of ⊢_D, (q, x) ⊢_D (q', ε).
• Since N copies transitions from D in its normal transitions, from (⟨q', 2⟩, v) ⊢*_N (⟨q_f, 2⟩, ε) it follows that (q', v) ⊢*_D (q_f, ε).
Putting these three together by properties of ⊢* (independence of future input and transitivity), we obtain (q₀, uxv) ⊢*_D (q, xv) ⊢_D (q', v) ⊢*_D (q_f, ε), hence by definition of L, uxv ∈ L(D) = L. Therefore, by definition of f, w = uv ∈ f(L) as needed.

⊇: Let w ∈ f(L). By definition of f, there exist u, v ∈ Σ* and x ∈ Σ such that w = uv and uxv ∈ L. Since L = L(D), by definition of L there exists q_f ∈ F with (q₀, uxv) ⊢*_D (q_f, ε). Expanding this computation yields q, q' ∈ Q such that (q₀, uxv) ⊢*_D (q, xv) ⊢_D (q', v) ⊢*_D (q_f, ε). By definition of ⊢_D we know δ(q, x) = q'. Then by definition of δ' we have ⟨q', 2⟩ ∈ δ'(⟨q, 1⟩, ε), hence (⟨q, 1⟩, ε) ⊢_N (⟨q', 2⟩, ε). Moreover, by properties of ⊢* (independence of future input) and since N inherits the transitions from D, we have (⟨q₀, 1⟩, u) ⊢*_N (⟨q, 1⟩, ε) and (⟨q', 2⟩, v) ⊢*_N (⟨q_f, 2⟩, ε). By properties of ⊢* (independence of future input and transitivity), w = uv is accepted by N via:
  (⟨q₀, 1⟩, uv) ⊢*_N (⟨q, 1⟩, v) ⊢_N (⟨q', 2⟩, v) ⊢*_N (⟨q_f, 2⟩, ε)
with ⟨q_f, 2⟩ ∈ F × {2}, so by definition of L, w ∈ L(N) as required.

Since NFA N recognizes f(L), it follows that f(L) is regular.`,
      copyableLatex: String.raw`\text{Let } L \text{ be a regular language and consider a DFA } D = (Q, \Sigma, \delta, q_0, F) \text{ that accepts } L.
\text{Define NFA } N = (Q \times \{1, 2\}, \Sigma, \delta', \langle q_0, 1 \rangle, F \times \{2\}) \text{ where } \delta' \text{ is defined by:}
\begin{aligned}
  \delta'(\langle q, 1 \rangle, a) &= \{\langle \delta(q, a), 1 \rangle\} && \text{for all } q \in Q,\; a \in \Sigma \\
  \delta'(\langle q, 1 \rangle, \varepsilon) &= \{ \langle q', 2 \rangle \mid \exists x \in \Sigma : \delta(q, x) = q' \} && \text{for all } q \in Q \\
  \delta'(\langle q, 2 \rangle, a) &= \{\langle \delta(q, a), 2 \rangle\} && \text{for all } q \in Q,\; a \in \Sigma \\
  \delta'(\langle q, 2 \rangle, \varepsilon) &= \emptyset && \text{for all } q \in Q
\end{aligned}

\text{We show that } \mathcal{L}(N) = f(L) \text{ by showing two set inclusions.}

\subseteq:\; \text{Let } w \in \mathcal{L}(N). \text{ By definition of } \mathcal{L}, \text{ there exists } q_f \in F \text{ such that } (\langle q_0, 1 \rangle, w) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon). \text{ By the structure of } N, \text{ this computation must switch from stage 1 to stage 2. More formally, there exist } u, v \in \Sigma^* \text{ with } w = uv \text{ and } q, q' \in Q \text{ such that } (\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon). \text{ By definition of } \delta', \text{ there is } x \in \Sigma \text{ with } \delta(q, x) = q', \text{ so by definition of } \vdash_D, \; (q, x) \vdash_D (q', \varepsilon). \text{ Moreover, since } N \text{ copies transitions from } D, \text{ by properties of } \vdash^* \text{ we know } (q_0, u) \vdash_D^* (q, \varepsilon) \text{ and } (q', v) \vdash_D^* (q_f, \varepsilon). \text{ Putting these together by properties of } \vdash^* \text{ yields } (q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon), \text{ so by definition of } \mathcal{L}, \; uxv \in \mathcal{L}(D) = L, \text{ hence by definition of } f, \; w = uv \in f(L).

\supseteq:\; \text{Let } w \in f(L). \text{ By definition of } f, \text{ there exist } u, v \in \Sigma^* \text{ and } x \in \Sigma \text{ with } w = uv \text{ and } uxv \in L. \text{ Since } L = \mathcal{L}(D), \text{ by definition of } \mathcal{L} \text{ there exists } q_f \in F \text{ with } (q_0, uxv) \vdash_D^* (q_f, \varepsilon). \text{ Expanding this computation yields } q, q' \in Q \text{ with } (q_0, uxv) \vdash_D^* (q, xv) \vdash_D (q', v) \vdash_D^* (q_f, \varepsilon). \text{ By definition of } \vdash_D \text{ we have } \delta(q, x) = q', \text{ so by definition of } \delta' \text{ we have } (\langle q, 1 \rangle, \varepsilon) \vdash_N (\langle q', 2 \rangle, \varepsilon), \text{ and since } N \text{ inherits transitions from } D, \text{ by properties of } \vdash^* \text{ we obtain } (\langle q_0, 1 \rangle, uv) \vdash_N^* (\langle q, 1 \rangle, v) \vdash_N (\langle q', 2 \rangle, v) \vdash_N^* (\langle q_f, 2 \rangle, \varepsilon) \text{ with } \langle q_f, 2 \rangle \in F \times \{2\}, \text{ so by definition of } \mathcal{L}, \; w \in \mathcal{L}(N).`,
    },
    {
      id: 'shift-dfa',
      title: 'Pattern 3: Same-State DFA (Shifted Start or Final Set)',
      subtitle: 'D\' = (Q, Σ, δ, q₀\', F\') — Used for Deriv_a, Prefix, RightQuotient, Complement',
      flavor: 'quotient-shift',
      exampleExerciseId: 'right-quotient',
      exampleName: 'RightQuotient(A, B) — Official Bundle Exercise 25',
      whenToUse: String.raw`Use when $D'$ keeps the **exact same states $Q$ and transition function $\delta$** as $D$, and only changes the initial state $q_0'$ (e.g. $q_0' = \delta(q_0, a)$) or redefines the set of final states $F'$ (e.g. states from which some suffix $v \in B$ can reach $F$).`,
      setupTemplate: {
        assumptions: String.raw`Suppose that $L$ is regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = L$.`,
        tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in Q \mid \exists v \in \Sigma^* : \exists q_f \in F : \text{[SUFFIX\_CONDITION]} \}`,
        transitions: [],
        closingLine: String.raw`Thus, there is a DFA that accepts $f(L)$, so $f(L)$ is a regular language.`,
      },
      setupExample: {
        assumptions: String.raw`Suppose that $A$ is regular. Pick a DFA $D = (Q, \Sigma, \delta, q_0, F)$ such that $\mathcal{L}(D) = A$.`,
        tupleDefinition: String.raw`D' = (Q, \Sigma, \delta, q_0, F') \quad \text{where } F' = \{ q \in Q \mid \exists v \in B : \exists q_f \in F : (q, v) \vdash_D^* (q_f, \varepsilon) \}`,
        transitions: [],
        closingLine: String.raw`So, $\mathit{RightQuotient}(A, B)$ is regular, as required.`,
      },
      subsetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack L(D\')',
          machineContext: 'N',
          citationTrigger: String.raw`By definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathcal{L}(D')$. **By definition of $\mathcal{L}$**, there is $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathcal{L}(D')$. Then **by definition of $\mathcal{L}$** there is $q \in F'$ such that $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$.`,
          whyHere: 'Unpacks w ∈ L(D\') into a computation in D\' ending in some q ∈ F\'.',
        },
        {
          phase: 'switch',
          phaseLabel: '2. Unpack F\' (or q₀\') & Switch D\' → D',
          machineContext: 'N->D',
          citationTrigger: String.raw`By definition of $F'$ ... Since $D'$ has the same transitions as $D$`,
          templateText: String.raw`**By definition of $F'$**, there exists $v \in B$ and $q_f \in F$ such that $(q, v) \vdash_D^* (q_f, \varepsilon)$. **Since $D'$ has the same transitions as $D$**, we also have $(q_0, w) \vdash_D^* (q, \varepsilon)$.`,
          exampleText: String.raw`**By definition of $F'$** there exists $v \in B$ and $q_f \in F$ such that $(q, v) \vdash_D^* (q_f, \varepsilon)$. **Since $D'$ has the same transitions as $D$**, we have that $(q_0, w) \vdash_D^* (q, \varepsilon)$.`,
          whyHere: 'Uses the set comprehension of F\' to get the suffix run in D, and swaps ⊢*_{D\'} to ⊢*_D.',
        },
        {
          phase: 'glue',
          phaseLabel: '3. Glue in D & Conclude',
          machineContext: 'D',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$ ... By definition of $f$`,
          templateText: String.raw`**By properties of $\vdash^*$** (independence of future input and transitivity), it follows that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$, so **by definition of $\mathcal{L}$**, $wv \in \mathcal{L}(D) = A$. Therefore, **by definition of $f$**, $w \in f(A, B)$.`,
          exampleText: String.raw`**By properties of $\vdash^*$** it follows that $(q_0, wv) \vdash_D^* (q_f, \varepsilon)$. So, $wv \in \mathcal{L}(D)$, and therefore $w \in \mathit{RightQuotient}(A, B)$.`,
          whyHere: 'Glues (q₀, w) ⊢*_D (q, ε) and (q, v) ⊢*_D (q_f, ε) into an accepting run of wv in D.',
        },
      ],
      supersetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack f(L) & L(D)',
          machineContext: 'D',
          citationTrigger: String.raw`By definition of $f$ ... Since $\mathcal{L}(D) = A$, by definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in f(A, B)$. **By definition of $f$**, there is $v \in B$ such that $wv \in A$. **Since $\mathcal{L}(D) = A$, by definition of $\mathcal{L}$**, there exists $q_f \in F$ such that $(q_0, wv) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathit{RightQuotient}(A, B)$. Then there is $v \in B$ such that $wv \in A$. **Since $\mathcal{L}(D) = A$**, there exists $q_f \in F$ such that $(q_0, wv) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Unpacks w ∈ f(A, B) into wv ∈ A and an accepting run of wv in D.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in D',
          machineContext: 'D',
          citationTrigger: String.raw`Expanding this computation ... By properties of $\vdash^*$`,
          templateText: String.raw`**Expanding this computation** yields some $q \in Q$ such that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$, so **by properties of $\vdash^*$ (independence of future input)** we have $(q_0, w) \vdash_D^* (q, \varepsilon)$.`,
          exampleText: String.raw`**Expanding this computation** yields some $q \in Q$ such that $(q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Finds the intermediate state q reached in D after reading w.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Verify q ∈ F\' & Switch D → D\'',
          machineContext: 'D->N',
          citationTrigger: String.raw`By definition of $F'$ ... Since $D'$ has the same transitions as $D$ ... By definition of $\mathcal{L}$`,
          templateText: String.raw`Because $v \in B$, $q_f \in F$, and $(q, v) \vdash_D^* (q_f, \varepsilon)$, **by definition of $F'$** it follows that $q \in F'$. **Since $D'$ has the same transitions as $D$**, we have $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$, and therefore **by definition of $\mathcal{L}$**, $w \in \mathcal{L}(D')$.`,
          exampleText: String.raw`Because $v \in B$ and $q_f \in F$ it follows **by definition of $F'$** that $q \in F'$. Hence, $(q_0, w) \vdash_{D'}^* (q, \varepsilon)$ with $q \in F'$, and therefore $w \in \mathcal{L}(D')$.`,
          whyHere: 'Shows q qualifies as a final state in F\' and transfers (q₀, w) ⊢*_D (q, ε) to D\'.',
        },
      ],
      copyablePlainText: `Let L be a regular language. Pick a DFA D = (Q, Σ, δ, q₀, F) that accepts L.
We construct the DFA D' = (Q, Σ, δ, q₀, F') where
  F' = { q ∈ Q | ∃v ∈ Σ* : ∃q_f ∈ F : (q, v) ⊢*_D (q_f, ε) }.

We verify that L(D') = f(L) by two set inclusions.

⊆: Let w ∈ L(D'). By definition of L there is q ∈ F' such that (q₀, w) ⊢*_{D'} (q, ε). By definition of F' there exists v ∈ Σ* and q_f ∈ F such that (q, v) ⊢*_D (q_f, ε). Since D' has the same transitions as D, we have that (q₀, w) ⊢*_D (q, ε). By properties of ⊢* (independence of future input and transitivity) it follows that (q₀, wv) ⊢*_D (q, v) ⊢*_D (q_f, ε), so by definition of L, wv ∈ L(D) = L. Therefore, by definition of f, we have w ∈ f(L).

⊇: Let w ∈ f(L). By definition of f, there is v ∈ Σ* such that wv ∈ L. Since L = L(D), by definition of L there exists q_f ∈ F such that (q₀, wv) ⊢*_D (q_f, ε). Expanding this computation yields some q ∈ Q such that (q₀, wv) ⊢*_D (q, v) ⊢*_D (q_f, ε). Because (q, v) ⊢*_D (q_f, ε) with q_f ∈ F, by definition of F' it follows that q ∈ F'. By properties of ⊢* (independence of future input) we have (q₀, w) ⊢*_D (q, ε), and since D' has the same transitions as D, we obtain (q₀, w) ⊢*_{D'} (q, ε) with q ∈ F', so by definition of L we conclude w ∈ L(D').

Thus, there is a DFA that accepts f(L), so f(L) is a regular language.`,
      copyableLatex: String.raw`\text{Let } L \text{ be a regular language. Pick a DFA } D = (Q, \Sigma, \delta, q_0, F) \text{ that accepts } L.
\text{We construct the DFA } D' = (Q, \Sigma, \delta, q_0, F') \text{ where } F' = \{ q \in Q \mid \exists v \in \Sigma^* : \exists q_f \in F : (q, v) \vdash_D^* (q_f, \varepsilon) \}.

\text{We verify that } \mathcal{L}(D') = f(L) \text{ by two set inclusions.}

\subseteq:\; \text{Let } w \in \mathcal{L}(D'). \text{ By definition of } \mathcal{L} \text{ there is } q \in F' \text{ such that } (q_0, w) \vdash_{D'}^* (q, \varepsilon). \text{ By definition of } F' \text{ there exists } v \in \Sigma^* \text{ and } q_f \in F \text{ such that } (q, v) \vdash_D^* (q_f, \varepsilon). \text{ Since } D' \text{ has the same transitions as } D, \text{ we have } (q_0, w) \vdash_D^* (q, \varepsilon). \text{ By properties of } \vdash^* \text{ it follows that } (q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon), \text{ so by definition of } \mathcal{L}, \; wv \in \mathcal{L}(D) = L. \text{ Therefore, by definition of } f, \text{ we have } w \in f(L).

\supseteq:\; \text{Let } w \in f(L). \text{ By definition of } f \text{ there is } v \in \Sigma^* \text{ such that } wv \in L. \text{ Since } L = \mathcal{L}(D), \text{ by definition of } \mathcal{L} \text{ there exists } q_f \in F \text{ such that } (q_0, wv) \vdash_D^* (q_f, \varepsilon). \text{ Expanding this computation yields some } q \in Q \text{ such that } (q_0, wv) \vdash_D^* (q, v) \vdash_D^* (q_f, \varepsilon). \text{ By definition of } F' \text{ we have } q \in F'. \text{ By properties of } \vdash^* \text{ we have } (q_0, w) \vdash_D^* (q, \varepsilon), \text{ and since } D' \text{ has the same transitions as } D, \; (q_0, w) \vdash_{D'}^* (q, \varepsilon) \text{ with } q \in F', \text{ so by definition of } \mathcal{L}, \; w \in \mathcal{L}(D').`,
    },
    {
      id: 'product-staged',
      title: 'Pattern 4: Binary Staged Product NFA',
      subtitle: 'P × Q × {1, 2} — Used for CommonPrefix, CommonSuffix, CrossOver, Overlap',
      flavor: 'product',
      exampleExerciseId: 'common-prefix-2026',
      exampleName: 'CommonPrefix(A, B) — Official Handout 4 Slides 17–19',
      whenToUse: String.raw`Use when two regular languages $A, B$ must both process a shared part of the input in parallel (using product states $\langle p, q \rangle \in P \times Q$), and one machine starts or stops earlier via a stage switch $1 \to 2$.`,
      setupTemplate: {
        assumptions: String.raw`Suppose DFAs $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ and $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognize $A$ and $B$ respectively.`,
        tupleDefinition: String.raw`N = (P \times Q \times \{1, 2\}, \Sigma, \delta, \langle p_0, q_0, 1 \rangle, F_A \times F_B \times \{2\})`,
        transitions: [
          {
            lhs: String.raw`\delta(\langle p, q, 1 \rangle, a)`,
            rhs: String.raw`\{\langle \delta_A(p, a), \delta_B(q, a), 1 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma,\; p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 1 \rangle, \varepsilon)`,
            rhs: String.raw`\{\langle p, q, 2 \rangle\}`,
            condition: String.raw`\text{for all } p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 2 \rangle, a)`,
            rhs: String.raw`\{\langle \delta_A(p, a), q, 2 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma,\; p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 2 \rangle, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } p \in P,\; q \in Q`,
          },
        ],
        closingLine: String.raw`Since NFA $N$ recognizes $f(A, B)$, it follows that $f(A, B)$ is regular.`,
      },
      setupExample: {
        assumptions: String.raw`Suppose DFA $D_A = (P, \Sigma, \delta_A, p_0, F_A)$ recognizes $A$ and DFA $D_B = (Q, \Sigma, \delta_B, q_0, F_B)$ recognizes $B$.`,
        tupleDefinition: String.raw`N = (P \times Q \times \{1, 2\}, \Sigma, \delta, \langle p_0, q_0, 1 \rangle, F_A \times F_B \times \{2\})`,
        transitions: [
          {
            lhs: String.raw`\delta(\langle p, q, 1 \rangle, a)`,
            rhs: String.raw`\{\langle \delta_A(p, a), \delta_B(q, a), 1 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma,\; p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 1 \rangle, \varepsilon)`,
            rhs: String.raw`\{\langle p, q, 2 \rangle\}`,
            condition: String.raw`\text{for all } p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 2 \rangle, a)`,
            rhs: String.raw`\{\langle \delta_A(p, a), q, 2 \rangle\}`,
            condition: String.raw`\text{for all } a \in \Sigma,\; p \in P,\; q \in Q`,
          },
          {
            lhs: String.raw`\delta(\langle p, q, 2 \rangle, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } p \in P,\; q \in Q`,
          },
        ],
        closingLine: String.raw`So, $\mathit{CommonPrefix}(A, B)$ is regular.`,
      },
      subsetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack L(N)',
          machineContext: 'N',
          citationTrigger: String.raw`By definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there exist $p_f \in F_A, q_f \in F_B$ such that $(\langle p_0, q_0, 1 \rangle, w) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathcal{L}(N)$. Then there exists $p_f \in F_A, q_f \in F_B$ such that $(\langle p_0, q_0, 1 \rangle, w) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Unpacks w ∈ L(N) into a run ending in an accepting tuple ⟨p_f, q_f, 2⟩ ∈ F_A × F_B × {2}.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split into Stage 1 & Stage 2 in N',
          machineContext: 'N',
          citationTrigger: String.raw`By the structure of $N$`,
          templateText: String.raw`**By the structure of $N$**, this computation happens in two stages, and the stage change happens due to an $\varepsilon$-transition. Formally, there exist $u, v \in \Sigma^*$ with $w = uv$ and $p \in P, q \in Q$ such that $(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q, 1 \rangle, v) \vdash_N (\langle p, q, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$.`,
          exampleText: String.raw`**By the structure of $N$** this computation happens in two stages, and the stage change happens due to an $\varepsilon$-transition. Formally there exist $u, v \in \Sigma^*$ with $w = uv$ and there exist $p \in P, q \in Q$ such that $(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q, 1 \rangle, v) \vdash_N (\langle p, q, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$.`,
          whyHere: 'Splits the run at the unique ε-transition switching tag 1 to tag 2.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch N → D_A and D_B',
          machineContext: 'N->D',
          citationTrigger: String.raw`Since $N$ inherits the transitions from $D_A$ and $D_B$ ... By definition of $\delta$`,
          templateText: String.raw`**Since $N$ inherits the transitions from $D_A$ and $D_B$ in stage 1, and $N$ inherits the transitions from $D_A$ in stage 2**, we have $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, uv) \vdash_{D_B}^* (q, v)$. Since **by definition of $\delta$** the component from $D_B$ never changes in stage 2, it follows that $q = q_f$.`,
          exampleText: String.raw`**Since $N$ inherits the transitions from $D_A$ and $D_B$ in stage 1, and $N$ inherits the transitions from $D_A$ in stage 2**, we have that $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, uv) \vdash_{D_B}^* (q, v)$. Since in stage 2 the component from $D_B$ never changes, it follows that $q = q_f$.`,
          whyHere: 'Projects the product run onto D_A (across both stages) and onto D_B (during stage 1, frozen in stage 2).',
        },
        {
          phase: 'glue',
          phaseLabel: '4. Glue in D_A & D_B and Conclude',
          machineContext: 'D',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$ ... By definition of $f$`,
          templateText: String.raw`**By properties of $\vdash^*$** (transitivity and independence of future input), $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ is an accepting computation in $D_A$, and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$ is an accepting computation in $D_B$. **By definition of $\mathcal{L}$**, $uv \in \mathcal{L}(D_A) = A$ and $u \in \mathcal{L}(D_B) = B$, and therefore **by definition of $\mathit{CommonPrefix}$**, $w = uv \in \mathit{CommonPrefix}(A, B)$.`,
          exampleText: String.raw`**By properties of $\vdash^*$** we have that $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ is an accepting computation in $D_A$, and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$ is an accepting computation in $D_B$. So, $uv \in A$ and $u \in B$, and therefore $w = uv \in \mathit{CommonPrefix}(A, B)$.`,
          whyHere: 'Uses transitivity on D_A and independence of future input on D_B to conclude uv ∈ A and u ∈ B.',
        },
      ],
      supersetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack f(A, B), L(D_A), and L(D_B)',
          machineContext: 'D',
          citationTrigger: String.raw`By definition of $f$ ... Since $A = \mathcal{L}(D_A)$ and $B = \mathcal{L}(D_B)$, by definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathit{CommonPrefix}(A, B)$. **By definition of $\mathit{CommonPrefix}$**, there exist $u, v \in \Sigma^*$ such that $w = uv$, $uv \in A$, and $u \in B$. **Since $D_A$ and $D_B$ recognize $A$ and $B$ respectively, by definition of $\mathcal{L}$**, there exist $p_f \in F_A$ and $q_f \in F_B$ such that $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathit{CommonPrefix}(A, B)$. Then there exist $u, v \in \Sigma^*$ such that $uv \in A$ and $u \in B$. **Since $D_A$ and $D_B$ recognize $A$ and $B$ respectively**, we have that $(p_0, uv) \vdash_{D_A}^* (p_f, \varepsilon)$ for some $p_f \in F_A$ and $(q_0, u) \vdash_{D_B}^* (q_f, \varepsilon)$ for some $q_f \in F_B$.`,
          whyHere: 'Unpacks membership in CommonPrefix(A, B) into accepting runs in D_A and D_B.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in D_A',
          machineContext: 'D',
          citationTrigger: String.raw`Expanding the computation in $D_A$ ... By properties of $\vdash^*$`,
          templateText: String.raw`**Expanding the computation in $D_A$** yields some $p \in P$ such that $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$, so **by properties of $\vdash^*$ (independence of future input)** we have $(p_0, u) \vdash_{D_A}^* (p, \varepsilon)$.`,
          exampleText: String.raw`**Expanding the computation in $D_A$** yields some $p \in P$ such that $(p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon)$.`,
          whyHere: 'Splits D_A\'s run at the end of prefix u so we know D_A\'s state p when D_B reaches q_f.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch D_A, D_B → N & Conclude',
          machineContext: 'D->N',
          citationTrigger: String.raw`Since $N$ inherits transitions ... By definition of $\delta$ ... By properties of $\vdash^*$ ... By definition of $\mathcal{L}$`,
          templateText: String.raw`**Since $N$ inherits transitions from $D_A$ and $D_B$ in stage 1 and from $D_A$ in stage 2**, **by definition of $\delta$** (for the stage $1 \to 2$ $\varepsilon$-step), and **by properties of $\vdash^*$**, the following is an accepting computation of $uv$ in $N$: $(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q_f, 1 \rangle, v) \vdash_N (\langle p, q_f, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$ with $\langle p_f, q_f, 2 \rangle \in F_A \times F_B \times \{2\}$, and therefore **by definition of $\mathcal{L}$**, $w = uv \in \mathcal{L}(N)$.`,
          exampleText: String.raw`**Then by definition of $N$**, the following is an accepting computation of $uv$ in $N$: $(\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q_f, 1 \rangle, v) \vdash_N (\langle p, q_f, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon)$ and therefore $w = uv \in \mathcal{L}(N)$.`,
          whyHere: 'Combines the parallel run on u, the ε-switch at ⟨p, q_f⟩, and D_A\'s solo run on v into an accepting run in N.',
        },
      ],
      copyablePlainText: `Suppose DFA D_A = (P, Σ, δ_A, p₀, F_A) recognizes A and DFA D_B = (Q, Σ, δ_B, q₀, F_B) recognizes B.
We construct NFA N = (P × Q × {1, 2}, Σ, δ, ⟨p₀, q₀, 1⟩, F_A × F_B × {2}) where δ is defined by:
  δ(⟨p, q, 1⟩, a) = {⟨δ_A(p, a), δ_B(q, a), 1⟩}    for all a ∈ Σ, p ∈ P, q ∈ Q
  δ(⟨p, q, 1⟩, ε) = {⟨p, q, 2⟩}                    for all p ∈ P, q ∈ Q
  δ(⟨p, q, 2⟩, a) = {⟨δ_A(p, a), q, 2⟩}            for all a ∈ Σ, p ∈ P, q ∈ Q
  δ(⟨p, q, 2⟩, ε) = ∅                              for all p ∈ P, q ∈ Q

We show that L(N) = CommonPrefix(A, B) by two set inclusions.

⊆: Let w ∈ L(N). By definition of L, there exist p_f ∈ F_A, q_f ∈ F_B such that (⟨p₀, q₀, 1⟩, w) ⊢*_N (⟨p_f, q_f, 2⟩, ε). By the structure of N this computation happens in two stages, and the stage change happens due to an ε-transition. Formally there exist u, v ∈ Σ* with w = uv and there exist p ∈ P, q ∈ Q such that:
  (⟨p₀, q₀, 1⟩, uv) ⊢*_N (⟨p, q, 1⟩, v) ⊢_N (⟨p, q, 2⟩, v) ⊢*_N (⟨p_f, q_f, 2⟩, ε).
Since N inherits the transitions from D_A and D_B in stage 1, and N inherits the transitions from D_A in stage 2, we have that:
• (p₀, uv) ⊢*_{D_A} (p, v) ⊢*_{D_A} (p_f, ε)
• (q₀, uv) ⊢*_{D_B} (q, v)
Since by definition of δ the component from D_B never changes in stage 2, it follows that q = q_f. By properties of ⊢* (transitivity and independence of future input) we have that (p₀, uv) ⊢*_{D_A} (p_f, ε) is an accepting computation in D_A, and (q₀, u) ⊢*_{D_B} (q_f, ε) is an accepting computation in D_B. By definition of L, uv ∈ L(D_A) = A and u ∈ L(D_B) = B, and therefore by definition of CommonPrefix, w = uv ∈ CommonPrefix(A, B).

⊇: Let w ∈ CommonPrefix(A, B). By definition of CommonPrefix, there exist u, v ∈ Σ* such that w = uv, uv ∈ A and u ∈ B. Since D_A and D_B recognize A and B respectively, by definition of L there exist p_f ∈ F_A and q_f ∈ F_B with (p₀, uv) ⊢*_{D_A} (p_f, ε) and (q₀, u) ⊢*_{D_B} (q_f, ε). Expanding the computation in D_A yields some p ∈ P such that (p₀, uv) ⊢*_{D_A} (p, v) ⊢*_{D_A} (p_f, ε), so by properties of ⊢* (independence of future input), (p₀, u) ⊢*_{D_A} (p, ε). Since N inherits transitions from D_A and D_B in stage 1 and from D_A in stage 2, by definition of δ (for the ε-transition), and by properties of ⊢*, the following is an accepting computation of uv in N:
  (⟨p₀, q₀, 1⟩, uv) ⊢*_N (⟨p, q_f, 1⟩, v) ⊢_N (⟨p, q_f, 2⟩, v) ⊢*_N (⟨p_f, q_f, 2⟩, ε)
with ⟨p_f, q_f, 2⟩ ∈ F_A × F_B × {2}, and therefore by definition of L, w = uv ∈ L(N).

Since NFA N recognizes CommonPrefix(A, B), it follows that CommonPrefix(A, B) is regular.`,
      copyableLatex: String.raw`\text{Suppose DFA } D_A = (P, \Sigma, \delta_A, p_0, F_A) \text{ recognizes } A \text{ and DFA } D_B = (Q, \Sigma, \delta_B, q_0, F_B) \text{ recognizes } B.
\text{We construct NFA } N = (P \times Q \times \{1, 2\}, \Sigma, \delta, \langle p_0, q_0, 1 \rangle, F_A \times F_B \times \{2\}) \text{ where:}
\begin{aligned}
  \delta(\langle p, q, 1 \rangle, a) &= \{\langle \delta_A(p, a), \delta_B(q, a), 1 \rangle\} && \text{for all } a \in \Sigma,\; p \in P,\; q \in Q \\
  \delta(\langle p, q, 1 \rangle, \varepsilon) &= \{\langle p, q, 2 \rangle\} && \text{for all } p \in P,\; q \in Q \\
  \delta(\langle p, q, 2 \rangle, a) &= \{\langle \delta_A(p, a), q, 2 \rangle\} && \text{for all } a \in \Sigma,\; p \in P,\; q \in Q \\
  \delta(\langle p, q, 2 \rangle, \varepsilon) &= \emptyset && \text{for all } p \in P,\; q \in Q
\end{aligned}

\subseteq:\; \text{Let } w \in \mathcal{L}(N). \text{ By definition of } \mathcal{L}, \text{ there exist } p_f \in F_A,\; q_f \in F_B \text{ such that } (\langle p_0, q_0, 1 \rangle, w) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon). \text{ By the structure of } N, \text{ there exist } u, v \in \Sigma^* \text{ with } w = uv \text{ and } p \in P,\; q \in Q \text{ such that } (\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q, 1 \rangle, v) \vdash_N (\langle p, q, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon). \text{ Since } N \text{ inherits transitions from } D_A, D_B \text{ in stage 1 and } D_A \text{ in stage 2 (keeping } D_B \text{ fixed by definition of } \delta\text{), we have } (p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon) \text{ and } (q_0, uv) \vdash_{D_B}^* (q, v) \text{ with } q = q_f. \text{ By properties of } \vdash^* \text{ and definition of } \mathcal{L}, \text{ we get } uv \in A \text{ and } u \in B, \text{ so by definition of } \mathit{CommonPrefix}, \; w = uv \in \mathit{CommonPrefix}(A, B).

\supseteq:\; \text{Let } w \in \mathit{CommonPrefix}(A, B). \text{ By definition of } \mathit{CommonPrefix}, \text{ pick } u, v \in \Sigma^* \text{ with } w = uv,\; uv \in A,\; u \in B. \text{ Since } A = \mathcal{L}(D_A) \text{ and } B = \mathcal{L}(D_B), \text{ by definition of } \mathcal{L} \text{ and expanding the computation in } D_A, \text{ we obtain } (p_0, uv) \vdash_{D_A}^* (p, v) \vdash_{D_A}^* (p_f, \varepsilon) \text{ and } (q_0, u) \vdash_{D_B}^* (q_f, \varepsilon) \text{ for some } p \in P,\; p_f \in F_A,\; q_f \in F_B. \text{ Since } N \text{ inherits transitions from } D_A, D_B \text{ in stage 1 and } D_A \text{ in stage 2, by definition of } \delta \text{ and properties of } \vdash^*, \text{ we have } (\langle p_0, q_0, 1 \rangle, uv) \vdash_N^* (\langle p, q_f, 1 \rangle, v) \vdash_N (\langle p, q_f, 2 \rangle, v) \vdash_N^* (\langle p_f, q_f, 2 \rangle, \varepsilon), \text{ so by definition of } \mathcal{L}, \; w \in \mathcal{L}(N).`,
    },
    {
      id: 'symbol-memory',
      title: 'Pattern 5: Symbol-Memory / Tail-Loop NFA',
      subtitle: 'Q ∪ {f_x | x ∈ Σ} or Q × Σ — Used for Echo, Stutter, RotateLeft, DeleteSameEnds',
      flavor: 'symbol-memory',
      exampleExerciseId: 'echo',
      exampleName: 'Echo(L) — Official Bundle Exercise 27 (Exam 25–26)',
      whenToUse: String.raw`Use when the automaton must remember a specific letter $b \in \Sigma$ (to repeat it $n \geqslant 0$ times as in $\mathit{Echo}/\mathit{Stutter}$, or match it at the other end of the word as in $\mathit{RotateLeft}/\mathit{DeleteSameEnds}$).`,
      setupTemplate: {
        assumptions: String.raw`Let $L \subseteq \Sigma^*$ be a regular language and consider a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
        tupleDefinition: String.raw`N = (Q \cup \{f_a \mid a \in \Sigma\}, \Sigma, \delta', q_0, \{f_a \mid a \in \Sigma\}) \quad \text{where } \{f_a \mid a \in \Sigma\} \text{ are fresh}`,
        transitions: [
          {
            lhs: String.raw`\delta'(q, a)`,
            rhs: String.raw`\begin{cases} \{\delta(q, a)\} & \text{if } \delta(q, a) \notin F \\ \{\delta(q, a), f_a\} & \text{if } \delta(q, a) \in F \end{cases}`,
            condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(f_a, a)`,
            rhs: String.raw`\{f_a\}`,
            condition: String.raw`\text{for all } a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(f_a, b)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } a, b \in \Sigma \text{ with } a \neq b`,
          },
          {
            lhs: String.raw`\delta'(s, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } s \in Q \cup \{f_a \mid a \in \Sigma\}`,
          },
        ],
        closingLine: String.raw`Thus, NFA $N$ accepts $\mathit{Echo}(L)$. Therefore $\mathit{Echo}(L)$ is a regular language.`,
      },
      setupExample: {
        assumptions: String.raw`Let $L \subseteq \Sigma^*$ be a regular language and consider a DFA $D = (Q, \Sigma, \delta, q_0, F)$ that accepts $L$.`,
        tupleDefinition: String.raw`N = (Q \cup \{f_0, f_1\}, \Sigma, \delta', q_0, \{f_0, f_1\}) \quad \text{where } f_0, f_1 \text{ are fresh states}`,
        transitions: [
          {
            lhs: String.raw`\delta'(q, a)`,
            rhs: String.raw`\begin{cases} \{\delta(q, a)\} & \text{if } \delta(q, a) \notin F \\ \{\delta(q, a), f_a\} & \text{if } \delta(q, a) \in F \end{cases}`,
            condition: String.raw`\text{for all } q \in Q,\; a \in \Sigma`,
          },
          {
            lhs: String.raw`\delta'(f_0, 0) = \{f_0\},\quad \delta'(f_0, 1) = \emptyset`,
            rhs: String.raw`\delta'(f_1, 1) = \{f_1\},\quad \delta'(f_1, 0) = \emptyset`,
          },
          {
            lhs: String.raw`\delta'(q, \varepsilon)`,
            rhs: String.raw`\emptyset`,
            condition: String.raw`\text{for all } q \in Q \cup \{f_0, f_1\}`,
          },
        ],
        closingLine: String.raw`Thus, NFA $N$ accepts $\mathit{Echo}(L)$. Therefore $\mathit{Echo}(L)$ is a regular language.`,
      },
      subsetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack L(N)',
          machineContext: 'N',
          citationTrigger: String.raw`By definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathcal{L}(N)$. **By definition of $\mathcal{L}$**, there is an accepting computation $(q_0, w) \vdash_N^* (f_b, \varepsilon)$ for some $b \in \Sigma$.`,
          exampleText: String.raw`Let $w \in \mathcal{L}(N)$. Then there is an accepting computation $(q_0, w) \vdash_N^* (f_b, \varepsilon)$ with $b \in \Sigma$.`,
          whyHere: 'Unpacks w ∈ L(N) into a run ending in one of the symbol-tagged final states f_b.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in N by Structure',
          machineContext: 'N',
          citationTrigger: String.raw`By the structure of $N$ and definition of $\delta'$`,
          templateText: String.raw`**By the structure of $N$ and definition of $\delta'$**, observe that (1) $q_0$ is not accepting in $N$, (2) $f_b$ can only be reached by a $b$-transition from a state $q \in Q$ with $\delta(q, b) \in F$, and (3) from $f_b$ there are only $b$-transitions to $f_b$. Hence this NFA computation looks like $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$ for some $q \in Q, v \in \Sigma^*, n \geqslant 0$ with $w = vbb^n$.`,
          exampleText: String.raw`**Observe that** (1) $q_0$ is not accepting in $N$, (2) $f_b$ can only be reached by a $b$-transition from a state $q$ such that $\delta(q, b) \in F$ and (3) from $f_b$ there are only $b$-transitions to $f_b$. Hence, this NFA computation looks like $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$ for some $q \in Q$, $v \in \Sigma^*$ and $n \geqslant 0$ with $w = vbb^n$.`,
          whyHere: 'Decomposes w into prefix v (in Q), the jump-triggering symbol b (into f_b), and the echo b^n (looping on f_b).',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch N → D (Prefix & Trigger Step)',
          machineContext: 'N->D',
          citationTrigger: String.raw`Since $N$ inherits transitions from $D$ ... By definition of $\delta'$ and $\vdash_D$`,
          templateText: String.raw`From $(q_0, vbb^n) \vdash_N^* (q, bb^n)$, **since $N$ inherits $D$'s transitions on $Q$** and **by properties of $\vdash^*$ (independence of future input)**, it follows that $(q_0, v) \vdash_D^* (q, \varepsilon)$. From $(q, bb^n) \vdash_N (f_b, b^n)$, **by definition of $\delta'$** we have $\delta(q, b) \in F$, so there is $q_f \in F$ such that **by definition of $\vdash_D$**, $(q, b) \vdash_D (q_f, \varepsilon)$.`,
          exampleText: String.raw`From $(q_0, vbb^n) \vdash_N^* (q, bb^n)$ it follows **by definition of $\delta'$** that $(q_0, v) \vdash_D^* (q, \varepsilon)$. From $(q, bb^n) \vdash_N (f_b, b^n)$ it follows **by definition of $\delta'$** that $\delta(q, b) \in F$. Hence there is $q_f \in F$ such that $(q, b) \vdash_D (q_f, \varepsilon)$.`,
          whyHere: 'Translates the Q-run on v and the jump step on b back into D-transitions.',
        },
        {
          phase: 'glue',
          phaseLabel: '4. Glue in D & Conclude',
          machineContext: 'D',
          citationTrigger: String.raw`By properties of $\vdash^*$ ... By definition of $\mathcal{L}$ ... By definition of $\mathit{Echo}$`,
          templateText: String.raw`**Putting these together by properties of $\vdash^*$** (independence of future input and transitivity), we have $(q_0, vb) \vdash_D^* (q, b) \vdash_D (q_f, \varepsilon)$, hence **by definition of $\mathcal{L}$**, $vb \in \mathcal{L}(D) = L$. Therefore, **by definition of $\mathit{Echo}$**, $w = vbb^n \in \mathit{Echo}(L)$ as needed.`,
          exampleText: String.raw`**Putting these together** we have that $(q_0, vb) \vdash_D^* (q_f, \varepsilon)$, hence $vb \in \mathcal{L}(D) = L$. So, $w = vbb^n \in \mathit{Echo}(L)$ as needed.`,
          whyHere: 'Glues v and b in D to show vb ∈ L, proving vbb^n ∈ Echo(L).',
        },
      ],
      supersetSteps: [
        {
          phase: 'unpack',
          phaseLabel: '1. Unpack Echo(L) & L(D)',
          machineContext: 'D',
          citationTrigger: String.raw`By definition of $\mathit{Echo}$ ... Since $L = \mathcal{L}(D)$, by definition of $\mathcal{L}$`,
          templateText: String.raw`Let $w \in \mathit{Echo}(L)$. **By definition of $\mathit{Echo}$**, there are $v \in \Sigma^*, b \in \Sigma$, and $n \geqslant 0$ such that $w = vbb^n$ and $vb \in L$. **Since $vb \in L = \mathcal{L}(D)$, by definition of $\mathcal{L}$**, there is $q_f \in F$ with $(q_0, vb) \vdash_D^* (q_f, \varepsilon)$.`,
          exampleText: String.raw`Let $w \in \mathit{Echo}(L)$. Then there are $v \in \Sigma^*, b \in \Sigma$ and $n \geqslant 0$ such that $w = vbb^n$ and $vb \in L$. **Since $vb \in L = \mathcal{L}(D)$**, there is $q_f \in F$ with $(q_0, vb) \vdash_D^* (q_f, \varepsilon)$.`,
          whyHere: 'Unpacks w = vbb^n with vb ∈ L and obtains D\'s accepting run on vb.',
        },
        {
          phase: 'split',
          phaseLabel: '2. Split Run in D before Last Symbol b',
          machineContext: 'D',
          citationTrigger: String.raw`Expanding this computation`,
          templateText: String.raw`**Expanding this computation** yields some $q \in Q$ such that $(q_0, vb) \vdash_D^* (q, b) \vdash_D (q_f, \varepsilon)$.`,
          exampleText: String.raw`**Expanding this computation** yields some $q \in Q$ such that $(q_0, vb) \vdash_D^* (q, b) \vdash_D (q_f, \varepsilon)$.`,
          whyHere: 'Isolates the state q ∈ Q right before the last symbol b is read in D.',
        },
        {
          phase: 'switch',
          phaseLabel: '3. Switch D → N & Add b-Loop',
          machineContext: 'D->N',
          citationTrigger: String.raw`By definition of $\vdash_D$ and $\delta'$ ... Since $N$ inherits transitions ... By properties of $\vdash^*$ ... By definition of $\mathcal{L}$`,
          templateText: String.raw`**By definition of $\vdash_D$**, $\delta(q, b) = q_f \in F$, so **by definition of $\delta'$**, $f_b \in \delta'(q, b)$ and $f_b \in \delta'(f_b, b)$ (giving the $b$-loop $(f_b, b^n) \vdash_N^* (f_b, \varepsilon)$). Moreover, **by properties of $\vdash_D^*$ (independence of future input)** and **since $N$ inherits $D$'s transitions on $Q$**, we have $(q_0, v) \vdash_N^* (q, \varepsilon)$. **By properties of $\vdash_N^*$** (independence of future input and transitivity), $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$ with $f_b$ accepting, hence **by definition of $\mathcal{L}$**, $w = vbb^n \in \mathcal{L}(N)$ as required.`,
          exampleText: String.raw`**Then by construction of $N$**, since $q_f \in F$, we have that $(q_0, vb) \vdash_N^* (q, b) \vdash_N (f_b, \varepsilon)$. **By definition of $\delta'$** there is a $b$-loop on $f_b$, so $(q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon)$, hence $w = vbb^n \in \mathcal{L}(N)$ as required.`,
          whyHere: 'Lifts the run on v, takes the jump to f_b on b, and loops n times on b^n.',
        },
      ],
      copyablePlainText: `Let L ⊆ Σ* be a regular language and consider a DFA D = (Q, Σ, δ, q₀, F) that accepts L.
Define the NFA N = (Q ∪ {f_a | a ∈ Σ}, Σ, δ', q₀, {f_a | a ∈ Σ}) where {f_a | a ∈ Σ} are fresh states, and δ' is defined by:
  δ'(q, a)   = {δ(q, a)}         if δ(q, a) ∉ F, for all q ∈ Q, a ∈ Σ
  δ'(q, a)   = {δ(q, a), f_a}    if δ(q, a) ∈ F, for all q ∈ Q, a ∈ Σ
  δ'(f_a, a) = {f_a}             for all a ∈ Σ
  δ'(f_a, b) = ∅                 for all a, b ∈ Σ with a ≠ b
  δ'(s, ε)   = ∅                 for all s ∈ Q ∪ {f_a | a ∈ Σ}

We show that L(N) = Echo(L) by two set inclusions.

⊆: Let w ∈ L(N). By definition of L, there is an accepting computation (q₀, w) ⊢*_N (f_b, ε) with b ∈ Σ. By the structure of N and definition of δ', observe that (1) q₀ is not accepting in N, (2) f_b can only be reached by a b-transition from a state q ∈ Q such that δ(q, b) ∈ F, and (3) from f_b there are only b-transitions to f_b. Hence, this NFA computation looks like (q₀, vbb^n) ⊢*_N (q, bb^n) ⊢_N (f_b, b^n) ⊢*_N (f_b, ε) for some q ∈ Q, v ∈ Σ* and n ≥ 0 with w = vbb^n. Since N inherits D's transitions on Q and by properties of ⊢* (independence of future input), from (q₀, vbb^n) ⊢*_N (q, bb^n) it follows that (q₀, v) ⊢*_D (q, ε). From (q, bb^n) ⊢_N (f_b, b^n) it follows by definition of δ' that δ(q, b) ∈ F, so there is q_f ∈ F such that by definition of ⊢_D, (q, b) ⊢_D (q_f, ε). Putting these together by properties of ⊢* (independence of future input and transitivity), we have (q₀, vb) ⊢*_D (q, b) ⊢_D (q_f, ε), hence by definition of L, vb ∈ L(D) = L. Therefore, by definition of Echo, w = vbb^n ∈ Echo(L) as needed.

⊇: Let w ∈ Echo(L). By definition of Echo, there are v ∈ Σ*, b ∈ Σ and n ≥ 0 such that w = vbb^n and vb ∈ L. Since vb ∈ L = L(D), by definition of L there is q_f ∈ F with (q₀, vb) ⊢*_D (q_f, ε). Expanding this computation yields some q ∈ Q such that (q₀, vb) ⊢*_D (q, b) ⊢_D (q_f, ε). By definition of ⊢_D, δ(q, b) = q_f ∈ F, so by definition of δ' we have f_b ∈ δ'(q, b) and a b-loop f_b ∈ δ'(f_b, b) giving (f_b, b^n) ⊢*_N (f_b, ε). Moreover, by properties of ⊢* (independence of future input) and since N inherits D's transitions on Q, we have (q₀, v) ⊢*_N (q, ε). Chaining these by properties of ⊢* (independence of future input and transitivity) yields (q₀, vbb^n) ⊢*_N (q, bb^n) ⊢_N (f_b, b^n) ⊢*_N (f_b, ε), hence by definition of L, w = vbb^n ∈ L(N) as required.

Thus, NFA N accepts Echo(L). Therefore Echo(L) is a regular language.`,
      copyableLatex: String.raw`\text{Let } L \subseteq \Sigma^* \text{ be a regular language and consider a DFA } D = (Q, \Sigma, \delta, q_0, F) \text{ that accepts } L.
\text{Define the NFA } N = (Q \cup \{f_a \mid a \in \Sigma\}, \Sigma, \delta', q_0, \{f_a \mid a \in \Sigma\}) \text{ where } \{f_a \mid a \in \Sigma\} \text{ are fresh and:}
\begin{aligned}
  \delta'(q, a) &= \begin{cases} \{\delta(q, a)\} & \text{if } \delta(q, a) \notin F \\ \{\delta(q, a), f_a\} & \text{if } \delta(q, a) \in F \end{cases} && \text{for all } q \in Q,\; a \in \Sigma \\
  \delta'(f_a, a) &= \{f_a\} && \text{for all } a \in \Sigma \\
  \delta'(f_a, b) &= \emptyset && \text{for all } a, b \in \Sigma \text{ with } a \neq b \\
  \delta'(s, \varepsilon) &= \emptyset && \text{for all } s \in Q \cup \{f_a \mid a \in \Sigma\}
\end{aligned}

\subseteq:\; \text{Let } w \in \mathcal{L}(N). \text{ By definition of } \mathcal{L}, \text{ there is an accepting computation } (q_0, w) \vdash_N^* (f_b, \varepsilon) \text{ with } b \in \Sigma. \text{ By the structure of } N \text{ and definition of } \delta', \text{ this computation has the form } (q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon) \text{ for some } q \in Q,\; v \in \Sigma^*,\; n \geqslant 0 \text{ with } w = vbb^n. \text{ Since } N \text{ inherits } D\text{'s transitions on } Q \text{ and by properties of } \vdash^*, \text{ we have } (q_0, v) \vdash_D^* (q, \varepsilon); \text{ by definition of } \delta', \; \delta(q, b) \in F, \text{ so by definition of } \vdash_D, \; (q, b) \vdash_D (q_f, \varepsilon) \text{ for some } q_f \in F. \text{ Putting these together by properties of } \vdash^* \text{ gives } (q_0, vb) \vdash_D^* (q_f, \varepsilon), \text{ so by definition of } \mathcal{L}, \; vb \in \mathcal{L}(D) = L \text{ and by definition of } \mathit{Echo}, \; w = vbb^n \in \mathit{Echo}(L).

\supseteq:\; \text{Let } w \in \mathit{Echo}(L). \text{ By definition of } \mathit{Echo}, \; w = vbb^n \text{ for some } v \in \Sigma^*,\; b \in \Sigma,\; n \geqslant 0 \text{ with } vb \in L. \text{ Since } L = \mathcal{L}(D), \text{ by definition of } \mathcal{L} \text{ and expanding } (q_0, vb) \vdash_D^* (q_f, \varepsilon) \text{ we obtain } q \in Q \text{ with } (q_0, vb) \vdash_D^* (q, b) \vdash_D (q_f, \varepsilon). \text{ By definition of } \vdash_D \text{ and } \delta', \text{ since } N \text{ inherits } D\text{'s transitions on } Q, \text{ and by properties of } \vdash^*, \text{ we obtain } (q_0, vbb^n) \vdash_N^* (q, bb^n) \vdash_N (f_b, b^n) \vdash_N^* (f_b, \varepsilon), \text{ so by definition of } \mathcal{L}, \; w \in \mathcal{L}(N).`,
    },
  ],
};
