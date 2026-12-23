import { Exercise } from './types';

export const PUMPING_LEMMA_EXERCISES: Exercise[] = [
  // =========================================================================
  // LECTURES 7 & 8 + BENCHMARK CORE EXERCISES
  // =========================================================================
  {
    id: 'pl-aibi-regular',
    midterm: 'midterm2',
    title: 'Equal a’s and b’s (Regular Pumping Lemma)',
    aliases: ['a^i b^i', 'Non-Regular Benchmark'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 7 Handout (Slide 8)', file: 'handout7.pdf', year: '2026' },
    ],
    disambiguationNote: String.raw`This warm-up uses the **Pumping Lemma for regular languages** ($w = xyz$, $|xy| \leqslant p$, $|y| > 0$), whereas $\{a^i b^i \mid i \geqslant 0\}$ IS context-free ($S \to aSb \mid \varepsilon$). All other Midterm 2 exercises below target the Pumping Lemma for context-free languages.`,
    statementProse: String.raw`Prove that the language $L = \{ a^i b^i \mid i \geqslant 0 \}$ is **not regular** by using the pumping lemma for regular languages.`,
    formalDefinition: String.raw`L = \{ a^i b^i \mid i \geqslant 0 \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; ab,\; aabb \in L`,
      output: String.raw`a,\; aab,\; ba \notin L`,
      explanation: String.raw`A DFA has finitely many states, so reading $a^p$ forces a cycle of $a$'s within the first $p$ symbols.`,
    },
    pumpingSolution: {
      lemmaKind: 'regular',
      setupText: String.raw`Suppose that $L$ is regular. From the pumping lemma for regular languages, pick a pumping length $p > 0$ such that every $w \in L$ with $|w| \geqslant p$ admits a 3-split $w = xyz$ with $|xy| \leqslant p$, $|y| > 0$, and $xy^i z \in L$ for all $i \geqslant 0$.`,
      chosenWord: String.raw`s = a^p b^p`,
      wordJustification: String.raw`Clearly $s \in L$ and $|s| = 2p \geqslant p$.`,
      cases: [
        {
          label: String.raw`Single Case: $|xy| \leqslant p$ forces $y \in a^+$`,
          pumpedIndex: String.raw`i = 2 \quad (xy^2 z)`,
          argument: String.raw`Suppose $s = xyz$ satisfies $|xy| \leqslant p$ and $|y| > 0$. Because $|xy| \leqslant p$ and $s$ starts with $a^p$, we must have $y = a^k$ for some $k > 0$. Then $xy^2 z = a^{p+k} b^p$ has more $a$'s than $b$'s, so $xy^2 z \notin L$, contradicting that $xy^i z \in L$ for all $i \geqslant 0$.`,
        },
      ],
      conclusion: String.raw`Contradiction. Therefore, $L$ is not a regular language.`,
    },
  },
  {
    id: 'pl-aibici',
    midterm: 'midterm2',
    title: 'Equal a’s, b’s, and c’s in Order',
    aliases: ['a^i b^i c^i'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 7 Handout (Slide 20, 3-case)', file: 'handout7.pdf', year: '2026' },
      { label: 'Lecture 8 Handout (Slide 6, 2-case)', file: 'handout8.pdf', year: '2026' },
      { label: 'Final Exam Q2 (2 cases variant / sketch)', file: 'automatay3/midterm1/elab-final-2022.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L = \{ a^i b^i c^i \mid i \in \mathbb{N} \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ a^i b^i c^i \in \{a,b,c\}^* \mid i \in \mathbb{N} \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abc,\; aabbcc \in L`,
      output: String.raw`aabbc,\; acb,\; aabc \notin L`,
      explanation: String.raw`Every word has a block of $a$'s, then $b$'s, then $c$'s, all of equal length. A window $vxy$ of length at most $p$ in $a^p b^p c^p$ cannot touch both $a$'s and $c$'s.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p c^p$. Obviously $|s| \geqslant p$ and $s \in L$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that there is an $i$ such that $uv^i xy^i z \notin L$ in each of the following 3 cases (Lecture 7, Slide 20).`,
      chosenWord: String.raw`s = a^p b^p c^p`,
      wordJustification: String.raw`$|s| = 3p \geqslant p$ and taking $i = p \in \mathbb{N}$ gives $s \in L$.`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, it must be that $\#_c(vy) = 0$. Then for $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) = p + \#_a(vy) \neq p$, whereas $\#_c(s_2) = p$. So $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, it must be that $\#_a(vy) = 0$. Then for $s_2 = uv^2 xy^2 z$ we have $\#_c(s_2) = p + \#_c(vy) \neq p$, whereas $\#_a(s_2) = p$. So $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 3: $\#_a(vy) = \#_c(vy) = 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vy| > 0$, it must be that $\#_b(vy) > 0$. Then for $s_2 = uv^2 xy^2 z$ we have $\#_b(s_2) = p + \#_b(vy) \neq p$, whereas $\#_a(s_2) = p$. So $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $L$ is not context-free.`,
    },
    alternativePumpingSolutions: [
      {
        title: 'Lecture 8 Concise 2-Case Proof',
        source: 'handout8.pdf (Slide 6)',
        solution: {
          lemmaKind: 'cfl',
          setupText: String.raw`Let $p > 0$ be arbitrary. Consider the word $s = a^p b^p c^p$. Obviously $|s| \geqslant p$ and $s \in L$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that there is an $i$ such that $uv^i xy^i z \notin L$ in each of the following 2 cases.`,
          chosenWord: String.raw`s = a^p b^p c^p`,
          cases: [
            {
              label: String.raw`Case 1: $vy$ contains $a$'s`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Since $|vxy| \leqslant p$, $vy$ cannot contain any $c$'s. Hence $s_2 = uv^2 xy^2 z$ has more $a$'s than $c$'s, so $s_2 \notin L$.`,
            },
            {
              label: String.raw`Case 2: $vy$ contains no $a$'s`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Since $|vy| > 0$, $vy$ must contain $b$'s or $c$'s. Then $s_2 = uv^2 xy^2 z$ has more than $p$ occurrences of $b$ or $c$, while still having only $p$ occurrences of $a$. So $s_2 \notin L$.`,
            },
          ],
          conclusion: String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $L$ is not context-free.`,
        },
      },
    ],
  },
  {
    id: 'pl-twins',
    midterm: 'midterm2',
    title: 'Twins (Double Strings ww)',
    aliases: ['\\{ww\\}', 'Twins'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 7 Handout (Slides 22–23, 25)', file: 'handout7.pdf', year: '2026' },
      { label: 'Lecture 8 Handout (Slides 8–9, 13)', file: 'handout8.pdf', year: '2026' },
      { label: 'Resit Exam 2020 Q2 & Elab (2021-01-20)', file: 'automatay3/midterm1/exam-and-elab-2020-resit.pdf', year: '2020', isExam: true },
    ],
    disambiguationNote: String.raw`Lecture 7 (Slide 25) and Lecture 8 (Slide 13) explicitly warn why $s = a^p b a^p b$ FAILS: the split $u = a^{p-1}$, $v = a$, $x = b$, $y = a$, $z = a^{p-1}b$ satisfies $|vxy| = 3 \leqslant p$ (for $p \geqslant 3$) and $uv^i xy^i z = a^{p-1+i} b a^{p-1+i} b \in Twins$ for all $i$. Padding both $a$- and $b$-blocks to length $p$ prevents $vxy$ from spanning both $a$-blocks simultaneously.`,
    statementProse: String.raw`Prove that the language $\mathit{Twins} = \{ ww \mid w \in \{a,b\}^* \}$ is not context-free.`,
    formalDefinition: String.raw`\mathit{Twins} = \{ ww \mid w \in \{a,b\}^* \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abab,\; aabaab \in \mathit{Twins}`,
      output: String.raw`aba,\; abba,\; aabb \notin \mathit{Twins}`,
      explanation: String.raw`Using $s = a^p b^p a^p b^p$ gives enough distance ($p$ symbols) between matching blocks so $|vxy| \leqslant p$ cannot pump corresponding positions in both halves simultaneously.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p a^p b^p$. Obviously $|s| \geqslant p$ and $s \in \mathit{Twins}$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that there is an $i$ such that $uv^i xy^i z \notin \mathit{Twins}$ in each of the following four cases (Lecture 7, Slides 22–23).`,
      chosenWord: String.raw`s = a^p b^p a^p b^p`,
      wordJustification: String.raw`Setting $w = a^p b^p$ gives $s = ww \in \mathit{Twins}$ and $|s| = 4p \geqslant p$.`,
      cases: [
        {
          label: String.raw`Case 1: $vy$ contains at least one $a$ from the first block of $a$'s`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Because $|vxy| \leqslant p$, $vy$ lies inside $a^p b^p$ on the left, so $s_0 = uxz = a^{p-k} b^{p-\ell} a^p b^p$ where $k = \#_a(vy) > 0$ and $\ell = \#_b(vy) \geqslant 0$. Because $|s_0| = 4p - (k + \ell)$ with $0 < k + \ell \leqslant p$, the first half of $s_0$ has length $2p - \frac{k+\ell}{2} > p$, or wait—more simply, the left block of $a$'s has $p-k < p$ $a$'s followed by $p-\ell$ $b$'s, so its midpoint falls strictly inside the second block $a^p$, meaning the first half of $s_0$ ends in $a$ while the second half ends in $b$. Thus $s_0 \notin \mathit{Twins}$.`,
        },
        {
          label: String.raw`Case 2: $vy$ contains at least one $a$ from the second block of $a$'s`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Then $s_0 = uxz = a^p b^{p-m} a^{p-k} b^{p-n}$ where $k = \#_a(vy) > 0$ and $m + n = \#_b(vy)$. Since $|vxy| \leqslant p$, we have $m < p$. Hence the second half of $s_0$ starts with $b$, whereas the first half starts with $a$, so $s_0 \notin \mathit{Twins}$.`,
        },
        {
          label: String.raw`Case 3: $\#_a(vy) = 0$ and $vy$ lies in the first block of $b$'s`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Since $|vy| > 0$, $\#_b(vy) = k > 0$, giving $s_0 = uxz = a^p b^{p-k} a^p b^p$. As in Case 2, the first half of $s_0$ starts with $a$ while the second half starts with $b$, so $s_0 \notin \mathit{Twins}$.`,
        },
        {
          label: String.raw`Case 4: $\#_a(vy) = 0$ and $vy$ lies in the second block of $b$'s`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Here $s_0 = uxz = a^p b^p a^p b^{p-k}$ with $k = \#_b(vy) > 0$. The first half of $s_0$ ends in $a$ while the second half ends in $b$, so $s_0 \notin \mathit{Twins}$.`,
        },
      ],
      conclusion: String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $\mathit{Twins}$ is not context-free.`,
    },
    alternativePumpingSolutions: [
      {
        title: 'Lecture 8 Simplified 3-Case Proof',
        source: 'handout8.pdf (Slides 8–9)',
        solution: {
          lemmaKind: 'cfl',
          setupText: String.raw`Let $p > 0$ be arbitrary and consider $s = a^p b^p a^p b^p$. Obviously $|s| \geqslant p$ and $s \in \mathit{Twins}$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish three positional cases relative to the two halves $a^p b^p$ of $s$.`,
          chosenWord: String.raw`s = a^p b^p a^p b^p`,
          cases: [
            {
              label: String.raw`Case 1: $vy$ contains only symbols from the first half $a^p b^p$`,
              pumpedIndex: String.raw`s_0 = uxz`,
              argument: String.raw`Then $s_0 = uxz = a^{p-k} b^{p-\ell} a^p b^p$ where $k + \ell = |vy| > 0$. Since $k+\ell \leqslant p$, the first half of $s_0$ ends in $a$ while the second half ends in $b$. Therefore $s_0$ is not of the form $ww$, hence $s_0 \notin \mathit{Twins}$.`,
            },
            {
              label: String.raw`Case 2: $vy$ contains only symbols from the second half $a^p b^p$`,
              pumpedIndex: String.raw`s_0 = uxz`,
              argument: String.raw`Then $s_0 = uxz = a^p b^p a^{p-k} b^{p-\ell}$ where $k + \ell = |vy| > 0$. Since the first half of $s_0$ starts with $a$ and the second half starts with $b$, $s_0 \notin \mathit{Twins}$.`,
            },
            {
              label: String.raw`Case 3: $vy$ contains symbols from both halves $a^p b^p$`,
              pumpedIndex: String.raw`s_0 = uxz`,
              argument: String.raw`Since $|vxy| \leqslant p$, $vy$ must straddle the middle boundary: $vy = b^k a^\ell$ for some $k, \ell > 0$ (no symbols from the outer blocks $a^p$ or $b^p$ can appear). Wait—even more cleanly, $s_0 = uxz = a^p b^{p-k} a^{p-\ell} b^p$, which cannot have the form $ww$ because its first half has length $2p - \frac{k+\ell}{2}$ with the outer $a^p$ and $b^p$ mismatching in length relative to the shortened middle blocks.`,
            },
          ],
          conclusion: String.raw`So, by the pumping lemma, $\mathit{Twins}$ is not context-free.`,
        },
      },
      {
        title: 'Resit Exam 2020 Alternative (s_2)',
        source: 'automatay3/midterm1/exam-and-elab-2020-resit.pdf (Q2)',
        solution: {
          lemmaKind: 'cfl',
          setupText: String.raw`Let $p > 0$ be arbitrary. Consider $w = a^p b^p a^p b^p \in L$. Note $|w| \geqslant p$. Suppose $w = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$.`,
          chosenWord: String.raw`w = a^p b^p a^p b^p`,
          cases: [
            {
              label: String.raw`Case 1: $v$ or $y$ intersects the left block of $a$'s`,
              pumpedIndex: String.raw`uv^2 xy^2 z`,
              argument: String.raw`They do not intersect the right block of $a$'s because $|vxy| \leqslant p$. Since $|vy| > 0$, $uv^2 xy^2 z$ starts with at least $p+1$ $a$'s, but has only $p$ $a$'s between the blocks of $b$'s. Hence $uv^2 xy^2 z \notin L$.`,
            },
            {
              label: String.raw`Case 2: $v$ or $y$ intersects the right block of $a$'s`,
              pumpedIndex: String.raw`uv^2 xy^2 z`,
              argument: String.raw`Similarly, they do not intersect the left block of $a$'s because $|vxy| \leqslant p$. Thus $uv^2 xy^2 z$ has at least $p+1$ $a$'s between the blocks of $b$'s, but starts with only $p$ $a$'s. Hence $uv^2 xy^2 z \notin L$.`,
            },
            {
              label: String.raw`Case 3: $v$ and $y$ contain no $a$'s`,
              pumpedIndex: String.raw`uv^2 xy^2 z`,
              argument: String.raw`Then $vxy$ is contained either completely in the left block of $b$'s or completely in the right block of $b$'s, because $|vxy| \leqslant p$. Since $|vy| > 0$, $uv^2 xy^2 z$ has two blocks of $b$'s of different lengths, so $uv^2 xy^2 z \notin L$.`,
            },
          ],
          conclusion: String.raw`We conclude with appeal to the Pumping Lemma for Context-Free Languages that $L$ is not context-free.`,
        },
      },
    ],
  },
  {
    id: 'pl-palindromes-equal-ab',
    midterm: 'midterm2',
    title: 'Palindromes with Equally Many a’s and b’s',
    aliases: ['w = w^R \\land \\#_a(w) = \\#_b(w)'],
    category: 'pl-structural',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['palindrome-mirror', 'pumping-down', 'pumping-up'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 8 Handout (Slide 10)', file: 'handout8.pdf', year: '2026' },
      { label: 'Final Exam 2020 Q2', file: 'automatay2/exams/exam-2020-final.pdf', year: '2020', isExam: true },
      { label: 'Collected Exam Questions Q3 (Sipser 2.43)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    promptHint: String.raw`Final Exam 2020 Hint: Consider for $p > 0$ the string $w = a^p b^{2p} a^p \in L$.`,
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L = \{ w \in \{a, b\}^* \mid w = w^R \land \#_a(w) = \#_b(w) \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b\}^* \mid w = w^R \land \#_a(w) = \#_b(w) \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abba,\; baab \in L`,
      output: String.raw`abab\; (\text{not palindrome}),\; aba\; (\#_a \neq \#_b) \notin L`,
      explanation: String.raw`Both properties individually ($w = w^R$ and $\#_a = \#_b$) are context-free, yet their intersection is not!`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p b^p a^p$ (equivalently $a^p b^{2p} a^p$). It is clear that $|s| \geqslant p$ and $s \in L$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that there is an $i$ such that $uv^i xy^i z \notin L$ in each of the following 2 cases (Lecture 8, Slide 10).`,
      chosenWord: String.raw`s = a^p b^p b^p a^p = a^p b^{2p} a^p`,
      wordJustification: String.raw`$s$ reads identically backwards and forwards ($s = s^R$), has $\#_a(s) = 2p = \#_b(s)$, and $|s| = 4p \geqslant p$.`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $vy$ cannot reach both outer $a^p$ blocks simultaneously (separated by $2p$ $b$'s). Thus it must be that $s_0 = a^p b^p b^{p-k} a^{p-\ell}$ or $s_0 = a^{p-\ell} b^{p-k} b^p a^p$, with $k \geqslant 0$ and $\ell > 0$. In either case, the prefix and suffix $a$-blocks have unequal lengths ($p \neq p - \ell$), so $s_0 \neq s_0^R$, hence $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_a(vy) = 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vy| > 0$, we have $\#_b(vy) > 0$. Then $s_2 = uv^2 xy^2 z = a^p b^{2p+k} a^p$ for some $k > 0$, and therefore $\#_a(s_2) = 2p \neq 2p + k = \#_b(s_2)$. Thus $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-count-four-letters',
    midterm: 'midterm2',
    title: 'Counting Four Letters Simultaneously',
    aliases: ['\\#_a = \\#_b \\land \\#_c = \\#_d'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Lecture 8 Handout (Slide 11)', file: 'handout8.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that the language $L = \{ w \in \{a, b, c, d\}^* \mid \#_a(w) = \#_b(w) \land \#_c(w) = \#_d(w) \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c,d\}^* \mid \#_a(w) = \#_b(w) \land \#_c(w) = \#_d(w) \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abcd,\; acbd \in L`,
      output: String.raw`abc,\; aad \notin L`,
      explanation: String.raw`Interleaving the chosen string as $s = a^p c^p b^p d^p$ separates $(a,b)$ and $(c,d)$ by at least $p$ symbols.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$. Consider the word $s = a^p c^p b^p d^p$. Obviously $|s| \geqslant p$ and $s \in L$. Let $s = uvxyz$ be an arbitrary 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that there is an $i$ such that $uv^i xy^i z \notin L$ in each of the following 3 cases (Lecture 8, Slide 11).`,
      chosenWord: String.raw`s = a^p c^p b^p d^p`,
      wordJustification: String.raw`$|s| = 4p \geqslant p$ and $\#_a(s) = \#_b(s) = p = \#_c(s) = \#_d(s)$, so $s \in L$. Notice how interleaving $c^p$ between $a^p$ and $b^p$ forces distance $p$ between matching pairs.`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $vy$ does not contain any $b$'s (they are separated from $a^p$ by $c^p$). Therefore $uv^2 xy^2 z$ has more $a$'s than $b$'s, so $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_d(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $vy$ does not contain any $c$'s (separated from $d^p$ by $b^p$). Therefore $uv^2 xy^2 z$ has more $d$'s than $c$'s, so $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 3: $\#_a(vy) = 0$ and $\#_d(vy) = 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vy| > 0$, it must be that $\#_b(vy) > 0$ or $\#_c(vy) > 0$. Then for $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) = p$ and $\#_d(s_2) = p$, whereas $\#_b(s_2) > p$ or $\#_c(s_2) > p$, hence $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`In each case we found a suitable pumping, and the cases cover all possibilities. So, by the pumping lemma, $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-aibicidi',
    midterm: 'midterm2',
    title: 'Four Equal Blocks (a^i b^i c^i d^i)',
    aliases: ['a^i b^i c^i d^i', 'Sheet 4 Ex. 1'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 1 & Selected Solutions', file: 'exercises/Exercises/selectedsolutions4.pdf', year: '2026' },
      { label: 'Bundle 2, Ex. 1 & Selected Solutions (p. 1)', file: 'exercises/course_files_export/Exercises/bundleselectedsolutions2.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 1*', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`Prove that the language $L = \{ a^i b^i c^i d^i \mid i \geqslant 0 \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ a^i b^i c^i d^i \mid i \geqslant 0 \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abcd,\; aabbccdd \in L`,
      output: String.raw`aabbccd \notin L`,
      explanation: String.raw`As in $a^i b^i c^i$, choosing $s = a^p b^p c^p d^p$ lets us separate $a$'s and $d$'s by more than $p$ symbols.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p c^p d^p$. It is easy to see that $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split of $s$ such that $|vxy| \leqslant p$ and $|vy| > 0$. We find $i$ such that $s_i = uv^i xy^i z \notin L$. We distinguish two cases and find a suitable pumping in each case.`,
      chosenWord: String.raw`s = a^p b^p c^p d^p`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, we know that $vy$ has no $d$'s, i.e., $\#_d(vy) = 0$. Hence, for the pumping $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) = \#_a(s) + \#_a(vy) > p$ and $\#_d(s_2) = \#_d(s) + \#_d(vy) = p$. As $\#_a(s_2) > \#_d(s_2)$, the pumping $s_2$ has more $a$'s than $d$'s. So $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_a(vy) = 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vy| > 0$, we know that $vy$ must have at least one $b$, or at least one $c$, or at least one $d$. In any case, for $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) = \#_a(s) + \#_a(vy) = p$, whereas we also have $\#_b(s_2) = \#_b(s) + \#_b(vy) > p$ or, similarly, $\#_c(s_2) > p$ or $\#_d(s_2) > p$. So $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case, some $i \geqslant 0$ exists such that $uv^i xy^i z \notin L$. Therefore, by the pumping lemma, the language $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-aibjck-ordered',
    midterm: 'midterm2',
    title: 'Non-Decreasing Exponents (a^i b^j c^k, i <= j <= k)',
    aliases: ['a^i b^j c^k', 'i \\leqslant j \\leqslant k', 'Sheet 4 Ex. 2'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 2 & Selected Solutions', file: 'exercises/Exercises/selectedsolutions4.pdf', year: '2026' },
      { label: 'Bundle 2, Ex. 2 & Selected Solutions (p. 2)', file: 'exercises/course_files_export/Exercises/bundleselectedsolutions2.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 3*', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`Prove that the language $L = \{ a^i b^j c^k \mid i \leqslant j \leqslant k \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ a^i b^j c^k \mid i \leqslant j \leqslant k \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abc,\; abcc,\; abbccc \in L`,
      output: String.raw`aabcc,\; abbc \notin L`,
      explanation: String.raw`Choosing $s = a^p b^p c^p$ sits tightly on the boundary $i = j = k$, so any imbalance breaks either $i \leqslant j$ or $j \leqslant k$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p c^p$. It is easy to see that $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split of $s$ such that $|vxy| \leqslant p$ and $|vy| > 0$. We find $i$ such that $s_i = uv^i xy^i z \notin L$. We distinguish three cases and find a suitable pumping $s_i$ in each case (Selected Solutions 4).`,
      chosenWord: String.raw`s = a^p b^p c^p`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, it must be that $\#_c(vy) = 0$. Thus for $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) = \#_a(s) + \#_a(vy) > p$, whereas $\#_c(s_2) = \#_c(s) + \#_c(vy) = p$. However, words in $L$ cannot have more $a$'s than $c$'s. Thus $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Since $|vxy| \leqslant p$, it must be that $\#_a(vy) = 0$. Thus for $s_0 = uxz$ we have $\#_a(s_0) = \#_a(s) - \#_a(vy) = p$, whereas $\#_c(s_0) = \#_c(s) - \#_c(vy) < p$. However, words in $L$ cannot have more $a$'s than $c$'s. Thus $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case 3: $\#_a(vy) = 0$ and $\#_c(vy) = 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vy| > 0$, it must be that $\#_b(vy) > 0$. Thus for $s_0 = uv^0 xy^0 z$ we have $\#_b(s_0) = \#_b(s) - \#_b(vy) < p$, while $\#_a(s_0) = \#_a(s) - \#_a(vy) = p$. However, words in $L$ cannot have more $a$'s than $b$'s. So $s_0 \notin L$.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case, some $i \geqslant 0$ exists such that $uv^i xy^i z \notin L$. Therefore, by the pumping lemma, the language $L$ is not context-free.`,
    },
    alternativePumpingSolutions: [
      {
        title: '2024 Week 4 Compact 2-Case Proof',
        source: 'automatay2/2IRR90_exercises_week4_solutions.pdf (Ex. 3*)',
        solution: {
          lemmaKind: 'cfl',
          setupText: String.raw`Let $p > 0$ be arbitrary and consider $s = a^p b^p c^p$. Let $s = uvxyz$ be a 5-split with $|vxy| \leqslant p$ and $|vy| > 0$. Notice Cases 2 and 3 merge if we pump down whenever $\#_a(vy) = 0$!`,
          chosenWord: String.raw`s = a^p b^p c^p`,
          cases: [
            {
              label: String.raw`Case 1: $\#_a(vy) > 0$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Since $|vxy| \leqslant p$, $\#_c(vy) = 0$. Then $\#_a(s_2) > p = \#_c(s_2)$, violating $i \leqslant k$. Thus $s_2 \notin L$.`,
            },
            {
              label: String.raw`Case 2: $\#_a(vy) = 0$`,
              pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
              argument: String.raw`Since $|vy| > 0$, either $\#_b(vy) > 0$ or $\#_c(vy) > 0$. Then for $s_0 = uv^0 xy^0 z$ we have $\#_b(s_0) < p$ or $\#_c(s_0) < p$, whereas $\#_a(s_0) = p$. Since words in $L$ cannot have more $a$'s than $b$'s or more $a$'s than $c$'s, $s_0 \notin L$.`,
            },
          ],
          conclusion: String.raw`In each case we found $i$ such that $uv^i xy^i z \notin L$ and the cases are covering, so by the pumping lemma, $L$ is not context-free.`,
        },
      },
    ],
  },
  {
    id: 'pl-good-sandwich',
    midterm: 'midterm2',
    title: 'GoodSandwich (b^k f^l b^k, 1 <= k <= l)',
    aliases: ['GoodSandwich', 'Sheet 4 Ex. 3', 'Exam 2024-2025 Q2'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 3 & Bundle 2, Ex. 3', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
      { label: 'Exam 2024–2025 Q2 Model Answer', file: 'automatay3/failed_exams/Screenshot 2025-04-01 180958.png', year: '2025', isExam: true },
    ],
    statementProse: String.raw`A good sandwich consists of two equally sized pieces of bread $b$ and at least as much filling $f$ as each of the bread pieces. Consider the language of good sandwiches defined as follows:
$$\mathit{GoodSandwich} = \{ b^k f^\ell b^k \mid 1 \leqslant k \leqslant \ell \}$$
Prove that $\mathit{GoodSandwich}$ is not context-free by using the pumping lemma for context-free languages.`,
    formalDefinition: String.raw`\mathit{GoodSandwich} = \{ b^k f^\ell b^k \mid 1 \leqslant k \leqslant \ell \}`,
    workedExample: {
      input: String.raw`bfb,\; bff b,\; bbfffbb \in \mathit{GoodSandwich}`,
      output: String.raw`bfbb,\; bbffb \notin \mathit{GoodSandwich}`,
      explanation: String.raw`Both bread slices $b^k$ must match in size ($k \geqslant 1$), and filling $f^\ell$ must satisfy $\ell \geqslant k$. Choosing $s = b^p f^p b^p$ sits at the minimum filling threshold while keeping the two bread slices separated by $p$ filling symbols.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = b^p f^p b^p$. Obviously $s \in \mathit{GoodSandwich}$ (since $p \geqslant 1$) and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that it does not hold that $s_i = uv^i xy^i z \in \mathit{GoodSandwich}$ for all $i \geqslant 0$. We distinguish two cases (2024–2025 Exam Model Answer).`,
      chosenWord: String.raw`s = b^p f^p b^p`,
      cases: [
        {
          label: String.raw`Case 1: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $vy$ cannot touch both outer $b^p$ blocks simultaneously, so we have $s_0 = b^{p-k} f^{p-\ell} b^p$ or $s_0 = b^p f^{p-\ell} b^{p-k}$ with $k > 0$ and $\ell \geqslant 0$. In each case, since $k > 0$, the two slices of bread are not of equal size (or one slice may vanish if $k = p$), so $s_0$ is not a good sandwich ($s_0 \notin \mathit{GoodSandwich}$).`,
        },
        {
          label: String.raw`Case 2: $\#_b(vy) = 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vy| > 0$, there is only filling in $vy$. Let $k = |vy| > 0$. Then $s_0 = uv^0 xy^0 z = b^p f^{p-k} b^p$ does not have enough filling since $p - k < p$, so $s_0$ is not a good sandwich ($s_0 \notin \mathit{GoodSandwich}$).`,
        },
      ],
      conclusion: String.raw`This covers all possible 5-splits of $s$. For each case there exists $i \geqslant 0$ such that $uv^i xy^i z \notin \mathit{GoodSandwich}$. So, by the pumping lemma, $\mathit{GoodSandwich}$ is not context-free.`,
    },
  },
  {
    id: 'pl-an-squared',
    midterm: 'midterm2',
    title: 'Square Unary Strings (a^{n^2})',
    aliases: ['a^{n^2}', 'Sheet 4 Ex. 4', '2023 Final Exam Q2'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['inequality-bound', 'pumping-up'],
    hasSolution: true,
    sources: [
      { label: '2023 Final Exam Q2 Model Answer', file: 'automatay2/exams/Automata 2023 Final Exam.pdf', year: '2023', isExam: true },
      { label: 'Exercise Sheet 4, Ex. 4 & Bundle 2, Ex. 4', file: 'exercises/Exercises/exercises4.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 2*', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
      { label: 'Collected Exam Questions Q8 (Linz 8.1.6)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L = \{ a^{n^2} \mid n \in \mathbb{N} \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ a^{n^2} \mid n \in \mathbb{N} \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; a,\; a^4,\; a^9 \in L`,
      output: String.raw`a^2,\; a^3,\; a^5 \notin L`,
      explanation: String.raw`Consecutive squares grow faster than $p$: between $p^2$ and $(p+1)^2 = p^2 + 2p + 1$, adding $1 \leqslant |vy| \leqslant p$ lands strictly in the gap.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^{p^2}$. Obviously $|s| = p^2 \geqslant p$ and $s \in L$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. Notice no case distinction is needed here (2023 Final Exam & 2024 Week 4 Ex. 2*).`,
      chosenWord: String.raw`s = a^{p^2}`,
      cases: [
        {
          label: String.raw`Single Case: Adding $k = |vy|$ lands between $p^2$ and $(p+1)^2$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Consider $s_2 = uv^2 xy^2 z$ and let $k = |vy|$. By assumption, $0 < k \leqslant |vxy| \leqslant p$, and $\#_a(s_2) = p^2 + k$. Therefore:
$$p^2 < p^2 + k \leqslant p^2 + p < p^2 + 2p + 1 = (p+1)^2.$$
Observe that there is no word $w \in L$ with length strictly between $p^2$ and $(p+1)^2$, since $(p+1)^2$ is the very next perfect square after $p^2$. Thus $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`We found $i = 2$ such that $uv^i xy^i z \notin L$ for every valid split, so by the pumping lemma, $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-0n1m2n',
    midterm: 'midterm2',
    title: 'Three-Block Sandwiched Inequality (0^n 1^m 2^n)',
    aliases: ['0^n 1^m 2^n', 'Sheet 4 Ex. 5', 'Resit 2025-2026'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 5 (Resit 2025–2026)', file: 'exercises/Exercises/exercises4.pdf', year: '2026', isExam: true },
      { label: 'Bundle 2, Ex. 5', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that the language $L = \{ 0^n 1^m 2^n \mid 0 \leqslant n < m \leqslant 2n \}$ is not context-free by application of the pumping lemma for context-free languages.`,
    formalDefinition: String.raw`L = \{ 0^n 1^m 2^n \mid 0 \leqslant n < m \leqslant 2n \}`,
  },
  {
    id: 'pl-w1-w2-w1rev',
    midterm: 'midterm2',
    title: 'Separated Reversed Copy with Equal-Length Middle',
    aliases: ['w_1 \\# w_2 \\# w_1^R', 'Sheet 4 Ex. 6', 'Interim 2025-2026'],
    category: 'pl-structural',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['palindrome-mirror', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 6 & Selected Solutions', file: 'exercises/Exercises/selectedsolutions4.pdf', year: '2026', isExam: true },
      { label: 'Bundle 2, Ex. 6 & Selected Solutions (p. 6, Interim 2025–2026)', file: 'exercises/course_files_export/Exercises/bundleselectedsolutions2.pdf', year: '2026', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L \subseteq \{0, 1, \#\}^*$ given by
$$L = \{ w_1 \# w_2 \# w_1^R \mid w_1, w_2 \in \{0,1\}^* \land |w_1| = |w_2| \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ w_1 \# w_2 \# w_1^R \mid w_1, w_2 \in \{0,1\}^* \land |w_1| = |w_2| \}`,
    workedExample: {
      input: String.raw`\# \#,\; 01 \# 11 \# 10 \in L`,
      output: String.raw`01 \# 1 \# 10\; (|w_2| \neq |w_1|),\; 01 \# 11 \# 01\; (\text{not } w_1^R) \notin L`,
      explanation: String.raw`A PDA can match $w_1$ against $w_1^R$ if it ignores $w_2$, OR match $|w_1| = |w_2|$ if it forgets $w_1$'s symbols—it cannot enforce both across the middle.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = 0^p \# 1^p \# 0^p$. It is easy to see that $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split of $s$ such that $|vxy| \leqslant p$ and $|vy| > 0$. We find $i$ such that $s_i = uv^i xy^i z \notin L$ (Selected Solutions 4, Ex. 6).`,
      chosenWord: String.raw`s = 0^p \# 1^p \# 0^p`,
      cases: [
        {
          label: String.raw`Preliminary Case: $vy$ contains $\#$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`If $vy$ contains $\#$, then $s_2 = uv^2 xy^2 z$ contains the symbol $\#$ more than twice, so $s_2 \notin L$. Otherwise, $vy$ does not contain $\#$, giving three remaining cases below.`,
        },
        {
          label: String.raw`Case 1: $vy$ does not contain $\#$ and intersects the left substring $0^p$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Because $|vxy| \leqslant p$, $vy$ and the right substring $0^p$ do not intersect (separated by $\# 1^p \#$). Since $vy$ has no $\#$, we have $vy = 0^q 1^r$ for some $q > 0$ and $r \geqslant 0$. Let $s_2 = uv^2 xy^2 z = 0^{p+q} \# 1^{p+r} \# 0^p$. Because $p + q > p$ (so $w_1 \neq (w_1')^R$), $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $vy$ does not contain $\#$ and intersects the right substring $0^p$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Because $|vxy| \leqslant p$, $vy$ and the left substring $0^p$ do not intersect. Since $vy$ has no $\#$, we have $vy = 1^q 0^r$ for some $q \geqslant 0$ and $r > 0$. Let $s_2 = uv^2 xy^2 z = 0^p \# 1^{p+q} \# 0^{p+r}$. Because $p < p + r$, $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case 3: $vy$ consists entirely of $1$'s from the middle block`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Because $|vy| > 0$, we have $vy = 1^q$ for some $q > 0$. Let $s_2 = uv^2 xy^2 z = 0^p \# 1^{p+q} \# 0^p$. Because $|w_1| = p \neq p + q = |w_2|$, it follows that $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case, some $i \geqslant 0$ exists such that $uv^i xy^i z \notin L$. Therefore, by the pumping lemma, the language $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-aibj-i-ge-j2',
    midterm: 'midterm2',
    title: 'Quadratic Lower Bound on a’s (a^i b^j, i >= j^2)',
    aliases: ['a^i b^j \\mid i \\geqslant j^2', 'Bundle 2 Ex. 7'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-down', 'pumping-up', 'inequality-bound'],
    hasSolution: true,
    sources: [
      { label: 'Bundle 2, Ex. 7', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
      { label: 'Bundle Selected Solutions 2, Ex. 7 (p. 7 — Official 2026)', file: 'exercises/course_files_export/Exercises/bundleselectedsolutions2.pdf', year: '2026' },
    ],
    disambiguationNote: String.raw`Fixes three minor print typos in ` + '`bundleselectedsolutions2.pdf`' + String.raw` p. 7: Case 1 wrote $\#_a(s_2) \not\geqslant \#_b(s_2)^2$ instead of $s_0$; Case 2 wrote $\leqslant$ instead of $<$ in its intro line; and its aligned chain swapped $k$ with $\ell$ and $<$ with $=$ on the first two lines.`,
    statementProse: String.raw`Prove that the language $L = \{ a^i b^j \mid i \geqslant j^2 \}$ is not context-free.`,
    formalDefinition: String.raw`L = \{ a^i b^j \mid i \geqslant j^2 \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; a,\; ab,\; a^4 b^2 \in L`,
      output: String.raw`b,\; ab^2,\; a^3 b^2 \notin L`,
      explanation: String.raw`Setting $s = a^{p^2} b^p$ sits right on the quadratic boundary $i = j^2$: removing any $a$'s drops $i$ below $p^2$, while adding even one $b$ increases $j^2$ by at least $2p + 1$, which outruns the at most $p$ added $a$'s.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^{p^2} b^p$. It is easy to see that $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split of $s$ such that $|vxy| \leqslant p$ and $|vy| > 0$. We find $i$ such that $s_i = uv^i x y^i z \notin L$. We distinguish 2 cases and find a suitable pumping in each case (Bundle Selected Solutions 2, p. 7).`,
      chosenWord: String.raw`s = a^{p^2} b^p`,
      wordJustification: String.raw`Taking $i = p^2$ and $j = p$ satisfies $i = p^2 \geqslant j^2$ (so $s \in L$) and $|s| = p^2 + p \geqslant p$.`,
      cases: [
        {
          label: String.raw`Case 1: $\#_b(vy) = 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vy| > 0$ and $\#_b(vy) = 0$, it must be that $\#_a(vy) > 0$. Consider $s_0 = uv^0 xy^0 z$. Then $\#_a(s_0) = p^2 - \#_a(vy) < p^2$ and $\#_b(s_0) = p$, so it is clear that $\#_a(s_0) \not\geqslant (\#_b(s_0))^2$, hence $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Let $k = \#_a(vy)$ and $\ell = \#_b(vy)$ (so $\ell > 0$). Consider $s_2 = uv^2 xy^2 z$. Since $|vxy| \leqslant p$, we have $k \leqslant p < 2p + 1$, and since $\ell > 0$, we have $(p + 1)^2 \leqslant (p + \ell)^2$. Therefore:
$$\#_a(s_2) = p^2 + k < p^2 + 2p + 1 = (p + 1)^2 \leqslant (p + \ell)^2 = (\#_b(s_2))^2.$$
Since $\#_a(s_2) < (\#_b(s_2))^2$, it follows that $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case, some $i \geqslant 0$ exists such that $uv^i xy^i z \notin L$. Therefore, by the pumping lemma, the language $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-sorted-triple',
    midterm: 'midterm2',
    title: 'SortedTriple (1^k 0 1^l 0 1^m, k <= l <= m)',
    aliases: ['SortedTriple', '1^k 0 1^\\ell 0 1^m', 'Bundle 2 Ex. 8'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'official-2026',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-down', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Bundle Selected Solutions 2, Ex. 8 (p. 8 — Official 2026)', file: 'exercises/course_files_export/Exercises/bundleselectedsolutions2.pdf', year: '2026' },
      { label: 'Bundle 2, Ex. 8', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
      { label: 'Past Exam Q2 Model Answer (Solution 2)', file: 'automatay3/failed_exams/Screenshot 2025-06-14 111430.png', year: '2025', isExam: true },
    ],
    statementProse: String.raw`Consider the language $\mathit{SortedTriple}$ (also written $ST$) defined by
$$\mathit{SortedTriple} = \{ 1^k 0 1^\ell 0 1^m \mid 0 \leqslant k \leqslant \ell \leqslant m \}$$
Examples of words in $\mathit{SortedTriple}$ are $11011101111$ and $1101101111$. Prove that $\mathit{SortedTriple}$ is not context-free by application of the pumping lemma for context-free languages.`,
    formalDefinition: String.raw`\mathit{SortedTriple} = \{ 1^k 0 1^\ell 0 1^m \mid 0 \leqslant k \leqslant \ell \leqslant m \}`,
    workedExample: {
      input: String.raw`00,\; 11011101111,\; 1101101111 \in \mathit{SortedTriple}`,
      output: String.raw`11101101111\; (k > \ell),\; 101101\; (\ell > m) \notin \mathit{SortedTriple}`,
      explanation: String.raw`Separators are $0$'s while all three counts compare blocks of $1$'s. Pumping out a $0$ breaks the two-separator structure; otherwise $|vxy| \leqslant p$ isolates either the third block or the first two blocks.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider the word $s = 1^p 0 1^p 0 1^p$. Obviously $s \in ST$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. Note that every word $w \in ST$ has two $0$'s separating three blocks of $1$'s (first, second, and third block). We distinguish three cases (Bundle Selected Solutions 2, p. 8 & Resit Exam Model Answer).`,
      chosenWord: String.raw`s = 1^p 0 1^p 0 1^p`,
      cases: [
        {
          label: String.raw`Case (i): $\#_0(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`For $s_0 = uv^0 xy^0 z$ we have $\#_0(s_0) = \#_0(s) - \#_0(vy) < 2$. Therefore $s_0$ cannot consist of three blocks of $1$'s separated by two $0$'s, hence $s_0 \notin ST$.`,
        },
        {
          label: String.raw`Case (ii): $\#_0(vy) = 0$ and $vy$ has some $1$'s from the third block of $1$'s`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
          argument: String.raw`Since $|vxy| \leqslant p$ there cannot be $1$'s from the first block of $1$'s in $vy$ (they are separated by $0 1^p 0$). Therefore $s_0 = uv^0 xy^0 z$ is of the form $1^p 0 1^{p-k} 0 1^{p-\ell}$ with $k \geqslant 0$ and $\ell > 0$. This means that in $s_0$, the third block of $1$'s is shorter than the first block of $1$'s ($p - \ell < p$), hence $s_0 \notin ST$.`,
        },
        {
          label: String.raw`Case (iii): $\#_0(vy) = 0$ and $vy$ has no $1$'s from the third block of $1$'s`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vy| > 0$, there must be $1$'s from the first or second block of $1$'s in $vy$. Therefore $s_2 = uv^2 xy^2 z$ is of the form $1^{p+k} 0 1^{p+\ell} 0 1^p$ with $k > 0$ or $\ell > 0$. In either case, the first or second block of $1$'s in $s_2$ is longer than the third block of $1$'s, hence $s_2 \notin ST$.`,
        },
      ],
      conclusion: String.raw`This covers all possible 5-splits of $s$. For each case we have shown that $i \geqslant 0$ exists such that $uv^i xy^i z \notin ST$. So, by the pumping lemma, $ST$ is not context-free.`,
    },
  },
  {
    id: 'pl-count-ac-b-sum',
    midterm: 'midterm2',
    title: 'Unordered Letter Sum Inequality (#_a = #_c, #_b > #_a + #_c)',
    aliases: ['\\#_a = \\#_c \\land \\#_b > \\#_a + \\#_c', 'Bundle 2 Ex. 9'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Bundle 2, Ex. 9', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Prove that the language $L \subseteq \{a, b, c\}^*$ given by
$$L = \{ w \in \{a,b,c\}^* \mid \#_a(w) = \#_c(w) \land \#_b(w) > \#_a(w) + \#_c(w) \}$$
is not context-free.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c\}^* \mid \#_a(w) = \#_c(w) \land \#_b(w) > \#_a(w) + \#_c(w) \}`,
  },
  {
    id: 'pl-thicc-sandwich',
    midterm: 'midterm2',
    title: 'ThiccSandwich (b^i f^{2^{i+j}} b^j)',
    aliases: ['ThiccSandwich', 'b^i f^{2^{(i+j)}} b^j', 'Sheet 4 Ex. 7'],
    category: 'pl-counting',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 7 (Extra exam 2024–2025)', file: 'exercises/Exercises/exercises4.pdf', year: '2025', isExam: true },
      { label: 'Bundle 2, Ex. 10', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026', isExam: true },
    ],
    statementProse: String.raw`A thicc sandwich consists of some bread, possibly on both sides, and exponentially more filling than bread. Formally, the language $\mathit{ThiccSandwich}$ is defined by
$$\mathit{ThiccSandwich} = \{ b^i f^{2^{(i+j)}} b^j \mid 0 \leqslant i \land 0 \leqslant j \land 1 \leqslant i + j \}$$
Prove that the language $\mathit{ThiccSandwich}$ is not context-free by application of the pumping lemma for context-free languages.`,
    formalDefinition: String.raw`\mathit{ThiccSandwich} = \{ b^i f^{2^{(i+j)}} b^j \mid 0 \leqslant i \land 0 \leqslant j \land 1 \leqslant i+j \}`,
  },
  {
    id: 'pl-linz-six-suite',
    midterm: 'midterm2',
    title: 'Linz Classification Suite (6 Languages: CFG/PDA vs. Pumping Lemma)',
    aliases: ['Sheet 4 Ex. 8', 'Bundle 2 Ex. 11', 'Week 4 Ex. 4*'],
    category: 'pl-variants',
    difficulty: 'extended',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['classification-cfg', 'case-counting', 'pumping-up', 'pumping-down'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 8 & Bundle 2, Ex. 11', file: 'exercises/Exercises/exercises4.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 4* (a–d, f; part e blank)', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
    ],
    disambiguationNote: String.raw`In the 2024 Week 4 solutions PDF (` + '`2IRR90_exercises_week4_solutions.pdf`' + ` p. 3), **part (e)** ($\{a^i b^j a^k b^\ell \mid i \leqslant k \land j \leqslant \ell\}$) only states $s = a^p b^p a^p b^p$ and leaves the case analysis blank, so part (e)'s proof body is left empty below while parts (a), (b), (c), (d), and (f) include their full solutions from Week 4.`,
    statementProse: String.raw`For each of the following six languages, determine whether it is context-free or not. If a language is context-free, give a CFG that generates it or a PDA that accepts it. If a language is not context-free, prove that it is not by using the pumping lemma:
- **(a)** $\{ a^i w w^R a^i \mid i \geqslant 0 \land w \in \{a,b\}^* \}$
- **(b)** $\{ a^i b^j a^i b^j \mid i, j \geqslant 0 \}$
- **(c)** $\{ a^i b^j a^j b^i \mid i, j \geqslant 0 \}$
- **(d)** $\{ a^i b^j a^k b^\ell \mid i, j, k, \ell \geqslant 0 \land i + j = k + \ell \}$
- **(e)** $\{ a^i b^j a^k b^\ell \mid i, j, k, \ell \geqslant 0 \land i \leqslant k \land j \leqslant \ell \}$
- **(f)** $\{ a^i b^i c^j \mid i, j \geqslant 0 \land i \leqslant j \}$`,
    formalDefinition: String.raw`\text{Six Linz Exercise 8.1 languages (a)--(f)}`,
    pumpingSolution: {
      lemmaKind: 'mixed',
      setupText: String.raw`Three of the six languages (a, c, d) are nested/balanced and therefore context-free via CFGs; the other three (b, e, f) cross dependencies or compare three independent counts and are non-context-free.`,
      subParts: [
        {
          partLabel: '(a)',
          definition: String.raw`\{ a^i w w^R a^i \mid i \geqslant 0 \land w \in \{a,b\}^* \}`,
          verdict: 'cfl',
          solutionText: String.raw`This language is **context-free**; it is generated by the context-free grammar:
$$S \to aSa \mid W, \qquad W \to aWa \mid bWb \mid \varepsilon.$$`,
        },
        {
          partLabel: '(b)',
          definition: String.raw`\{ a^i b^j a^i b^j \mid i, j \geqslant 0 \}`,
          verdict: 'non-cfl',
          chosenWord: String.raw`s = a^p b^p a^p b^p`,
          solutionText: String.raw`Let $p > 0$ be arbitrary and consider $s = a^p b^p a^p b^p \in L$ with $|s| \geqslant p$. Let $s = uvxyz$ with $|vxy| \leqslant p$ and $|vy| > 0$. Notice this is closely related to $\mathit{Twins}$.`,
          cases: [
            {
              label: String.raw`Case 1: Either $v$ has both $a$'s and $b$'s, or $y$ has both $a$'s and $b$'s`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Then $uv^2 xy^2 z \notin \mathcal{L}(a^* b^* a^* b^*)$, and therefore $uv^2 xy^2 z \notin L$.`,
            },
            {
              label: String.raw`Case 2a: Otherwise let $m = \#_a(vy) > 0$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`By the structure of $s$ and $|vxy| \leqslant p$, for some $k \geqslant 0$ we get $s_2 = a^{p+m} b^{p+k} a^p b^p$, or $a^p b^{p+k} a^{p+m} b^p$, or $a^p b^p a^{p+m} b^{p+k}$. In each of these cases $m > 0$ makes the two $a$-blocks differ in length, so $s_2 \notin L$.`,
            },
            {
              label: String.raw`Case 2b: Otherwise $m = \#_a(vy) = 0$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Let $n = \#_b(vy)$. Since $|vy| > 0$, we have $n > 0$. Then $s_2 = a^p b^{p+n} a^p b^p$ or $s_2 = a^p b^p a^p b^{p+n}$, neither of which is in $L$.`,
            },
          ],
          conclusion: String.raw`In each case $uv^i xy^i z \notin L$ and the cases are covering, so $L$ is not context-free.`,
        },
        {
          partLabel: '(c)',
          definition: String.raw`\{ a^i b^j a^j b^i \mid i, j \geqslant 0 \}`,
          verdict: 'cfl',
          solutionText: String.raw`This language is **context-free**; the dependencies are nested ($i$ outside $j$), generated by:
$$S \to aSb \mid W, \qquad W \to bWa \mid \varepsilon.$$`,
        },
        {
          partLabel: '(d)',
          definition: String.raw`\{ a^i b^j a^k b^\ell \mid i, j, k, \ell \geqslant 0 \land i + j = k + \ell \}`,
          verdict: 'cfl',
          solutionText: String.raw`This language is **context-free**; total symbols on the left ($i+j$) equal total symbols on the right ($k+\ell$), generated by:
$$M \to aMb \mid N \mid K, \quad N \to bNb \mid L, \quad K \to aKa \mid L, \quad L \to bLa \mid \varepsilon.$$`,
        },
        {
          partLabel: '(e)',
          definition: String.raw`\{ a^i b^j a^k b^\ell \mid i, j, k, \ell \geqslant 0 \land i \leqslant k \land j \leqslant \ell \}`,
          verdict: 'unsolved',
          chosenWord: String.raw`s = a^p b^p a^p b^p`,
          solutionText: String.raw`Solution left empty: ` + '`2IRR90_exercises_week4_solutions.pdf`' + ` p. 3 introduces $s = a^p b^p a^p b^p$ for part (e), then leaves the case breakdown blank. (For the related 4-letter alphabet variant $\{a^i b^j c^k d^\ell \mid i \leqslant k \land j \leqslant \ell\}$, see the 2024 Homework ` + '`latex-pumping-lemma.tex`' + ` exercise!)`,
        },
        {
          partLabel: '(f)',
          definition: String.raw`\{ a^i b^i c^j \mid i, j \geqslant 0 \land i \leqslant j \}`,
          verdict: 'non-cfl',
          chosenWord: String.raw`s = a^p b^p c^p`,
          solutionText: String.raw`Let $p > 0$ be arbitrary and consider $s = a^p b^p c^p \in L$ with $|s| \geqslant p$. Let $s = uvxyz$ with $|vxy| \leqslant p$ and $|vy| > 0$.`,
          cases: [
            {
              label: String.raw`Case 1: $\#_c(vy) = 0$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Since $|vy| > 0$ and $\#_c(vy) = 0$, pumping up gives $\#_a(s_2) > \#_c(s_2)$ or $\#_b(s_2) > \#_c(s_2)$ (and $\#_a(s_2) \neq \#_b(s_2)$ unless $\#_a(vy)=\#_b(vy)$). In fact either $\#_a(s_2) > \#_c(s_2)$ or $\#_b(s_2) > \#_c(s_2)$, so $s_2 \notin L$.`,
            },
            {
              label: String.raw`Case 2: $\#_c(vy) > 0$`,
              pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
              argument: String.raw`Since $|vxy| \leqslant p$, it follows that $\#_a(vy) = 0$. Therefore for $s_0 = uv^0 xy^0 z$ we have $\#_c(s_0) < p = \#_a(s_0)$, violating $i \leqslant j$, hence $s_0 \notin L$.`,
            },
          ],
          conclusion: String.raw`In each case we found $i$ such that $uv^i xy^i z \notin L$ and the cases are covering, so by the pumping lemma, $L$ is not context-free.`,
        },
      ],
      conclusion: String.raw`Languages (a), (c), and (d) are context-free (with CFGs above); (b) and (f) are proved non-context-free via Week 4 solutions; part (e)'s case analysis is blank in the source PDF.`,
    },
  },
  {
    id: 'pl-hash-sequence-ab',
    midterm: 'midterm2',
    title: 'Matching Pair in #-Separated List (Reversed vs. Direct)',
    aliases: ['Bundle 2 Ex. 12', 'Week 4 Ex. 5**'],
    category: 'pl-variants',
    difficulty: 'challenge',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['classification-cfg', 'palindrome-mirror', 'pumping-down', 'pumping-up'],
    hasSolution: true,
    sources: [
      { label: 'Bundle 2, Ex. 12', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 5**', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
    ],
    statementProse: String.raw`Consider the following two languages:
- $A = \{ x_1 \# x_2 \# \dots \# x_\ell \mid \ell \geqslant 2 \land x_1, \dots, x_\ell \in \{a,b\}^* \land \exists j, k : 1 \leqslant j < k \leqslant \ell \land x_j = x_k^R \}$
- $B = \{ x_1 \# x_2 \# \dots \# x_\ell \mid \ell \geqslant 2 \land x_1, \dots, x_\ell \in \{a,b\}^* \land \exists j, k : 1 \leqslant j < k \leqslant \ell \land x_j = x_k \}$

Determine which one of the two languages is context-free and provide a context-free grammar for it. Use the pumping lemma to show that the other language is not context-free.`,
    formalDefinition: String.raw`A = \{ \dots x_j = x_k^R \dots \} \quad \text{vs.} \quad B = \{ \dots x_j = x_k \dots \}`,
    pumpingSolution: {
      lemmaKind: 'mixed',
      setupText: String.raw`Language $A$ is **context-free** (matching $x_j$ against $x_k^R$ is a palindrome across the intervening blocks), while language $B$ is **not context-free**.`,
      subParts: [
        {
          partLabel: 'Language A (Context-Free)',
          definition: String.raw`x_j = x_k^R`,
          verdict: 'cfl',
          solutionText: String.raw`Language $A$ is context-free, as witnessed by the following CFG (skipping irrelevant prefix/suffix segments via $O$, matching $x_j$ and $x_k^R$ outward-in via $R$):
$$S \to R \mid O\# R \mid R\# O \mid O\# R\# O$$
$$R \to aRa \mid bRb \mid \# \mid \# O \#$$
$$O \to O\# O \mid aO \mid bO \mid \varepsilon$$`,
        },
        {
          partLabel: 'Language B (Not Context-Free)',
          definition: String.raw`x_j = x_k`,
          verdict: 'non-cfl',
          chosenWord: String.raw`s = a^p b^p \# a^p b^p`,
          solutionText: String.raw`Let $p > 0$ and consider the word $s = a^p b^p \# a^p b^p \in B$ with $|s| > p$. Consider an arbitrary 5-split $s = uvxyz$ such that $|vxy| \leqslant p$ and $|vy| > 0$. Observe that $s$ has one occurrence of $\#$, so $\ell = 2$ and we distinguish four cases based on where $\#$ is located (Week 4 Ex. 5**).`,
          cases: [
            {
              label: String.raw`Case 1: $\#$ is in $v$ or in $y$`,
              pumpedIndex: String.raw`s_0 = uv^0 xy^0 z`,
              argument: String.raw`Then $s_0 = uv^0 xy^0 z$ has no occurrence of $\#$, violating $\ell \geqslant 2$, so $s_0 \notin B$.`,
            },
            {
              label: String.raw`Case 2: $\#$ is in $x$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Since $|vxy| \leqslant p$, $s_2 = uv^2 xy^2 z = a^p b^{p+k} \# a^{p+\ell} b^p$ with $k > 0$ or $\ell > 0$. In either case, since $a^p b^{p+k} \neq a^{p+\ell} b^p$, we have $s_2 \notin B$.`,
            },
            {
              label: String.raw`Case 3: $\#$ is in $u$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Then $s_2 = uv^2 xy^2 z = a^p b^p \# w$ with $|w| = 2p + |vy| > 2p$, so $w \neq a^p b^p$, hence $s_2 \notin B$.`,
            },
            {
              label: String.raw`Case 4: $\#$ is in $z$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Then $s_2 = uv^2 xy^2 z = w \# a^p b^p$ with $|w| = 2p + |vy| > 2p$, so $w \neq a^p b^p$, hence $s_2 \notin B$.`,
            },
          ],
          conclusion: String.raw`In every case we can find $i$ such that $uv^i xy^i z \notin B$, hence $B$ is not context-free.`,
        },
      ],
      conclusion: String.raw`Language $A$ is context-free via the CFG above; language $B$ is not context-free by the Pumping Lemma.`,
    },
  },
  {
    id: 'pl-pumpable-non-cfl',
    midterm: 'midterm2',
    title: 'Pumpable Non-CFL (Conditional #^m a^i b^j c^k)',
    aliases: ['Pumpable Non-CFL', 'Sheet 4 Ex. 9', 'Bundle 2 Ex. 13'],
    category: 'pl-variants',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 9 (Sipser)', file: 'exercises/Exercises/exercises4.pdf', year: '2026' },
      { label: 'Bundle 2, Ex. 13', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    promptHint: String.raw`Sheet 4 Hint for (b): use one of the closure properties from Lecture 8.`,
    statementProse: String.raw`Consider $L \subseteq \{\#, a, b, c\}^*$ defined by
$$L = \{ \#^m a^i b^j c^k \mid 0 \leqslant m, i, j, k \land (m = 1 \Rightarrow i = j = k) \}$$
This language is not context-free, even though every sufficiently long word can be pumped.
- **(a)** Show that $L$ can be pumped (meets the pumping property).
- **(b)** Show that $L$ is not context-free.`,
    formalDefinition: String.raw`L = \{ \#^m a^i b^j c^k \mid 0 \leqslant m,i,j,k \land (m = 1 \Rightarrow i = j = k) \}`,
  },
  {
    id: 'pl-binary-successor',
    midterm: 'midterm2',
    title: 'Binary Successor Pairs (bin(n)#bin(n+1)^R vs. Direct)',
    aliases: ['bin(n)\\#bin(n+1)', 'Sheet 4 Ex. 10', 'Bundle 2 Ex. 14'],
    category: 'pl-variants',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 10 (Murlak, Niwiński & Rytter)', file: 'exercises/Exercises/exercises4.pdf', year: '2026' },
      { label: 'Bundle 2, Ex. 14', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\mathrm{bin} : \mathbb{N}^+ \to \{0,1\}^*$ be defined by $\mathrm{bin}(n) =$ "the binary representation of $n$ without leading zeroes". Consider the following two languages over alphabet $\{0, 1, \#\}$:
- $A = \{ \mathrm{bin}(n) \# \mathrm{bin}(n+1)^R \mid n \in \mathbb{N}^+ \}$
- $B = \{ \mathrm{bin}(n) \# \mathrm{bin}(n+1) \mid n \in \mathbb{N}^+ \}$

Give a push-down automaton that accepts $A$. Use the pumping lemma to show that $B$ is not context-free.`,
    formalDefinition: String.raw`A = \{ \mathrm{bin}(n) \# \mathrm{bin}(n+1)^R \mid n \in \mathbb{N}^+ \}, \quad B = \{ \mathrm{bin}(n) \# \mathrm{bin}(n+1) \mid n \in \mathbb{N}^+ \}`,
  },
  {
    id: 'pl-distinct-sequence',
    midterm: 'midterm2',
    title: 'DistinctSequence (Pairwise Distinct Unary Blocks)',
    aliases: ['DistinctSequence', 'Bundle 2 Ex. 15'],
    category: 'pl-structural',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Bundle 2, Ex. 15 (Sipser)', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Consider the language $\mathit{DistinctSequence} \subseteq \{\#, a\}^*$ defined by
$$\mathit{DistinctSequence} = \{ \# w_1 \# w_2 \# \dots \# w_n \# \mid n \geqslant 0 \land \forall i: w_i \in \{a\}^* \land \forall j \neq i: w_i \neq w_j \}$$
Prove that $\mathit{DistinctSequence}$ is not context-free.`,
    formalDefinition: String.raw`\mathit{DistinctSequence} = \{ \# w_1 \# w_2 \# \dots \# w_n \# \mid n \geqslant 0 \land \forall i: w_i \in \{a\}^* \land \forall j \neq i: w_i \neq w_j \}`,
  },
  {
    id: 'pl-palindrome-sandwich',
    midterm: 'midterm2',
    title: 'PalindromeSandwich (w u w^R with |u| = |w|)',
    aliases: ['PalindromeSandwich', 'w u w^R', 'Bundle 2 Ex. 16'],
    category: 'pl-structural',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Bundle 2, Ex. 16', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`Let $\Sigma = \{a, b\}$ and consider the language
$$\mathit{PalindromeSandwich} = \{ wuw^R \mid u, w \in \Sigma^* \land |u| = |w| \}$$
- **(a)** Find the flaw in the flawed closure reasoning: "$\mathit{PalindromeSandwich} = \{wuw^R \mid u, w \in \Sigma^*\} \cap \{w \in \Sigma^* \mid |w| \text{ is a multiple of } 3\}$, intersection of CFL and regular, hence CFL."
- **(b)** Show why $s = a^p b^p a^p$ is NOT suitable to prove non-context-freeness via the pumping lemma.
- **(c)** Is $\mathit{PalindromeSandwich}$ context-free? If so, prove it. If not, prove by application of the pumping lemma that it is not.`,
    formalDefinition: String.raw`\mathit{PalindromeSandwich} = \{ wuw^R \mid u, w \in \Sigma^* \land |u| = |w| \}`,
  },
  {
    id: 'pl-diamond-product',
    midterm: 'midterm2',
    title: 'Equal-Length Concatenation (A ⋄ B)',
    aliases: ['A \\diamond B', 'Sheet 4 Ex. 11', 'Bundle 2 Ex. 17', 'Week 4 Ex. 6**'],
    category: 'pl-variants',
    difficulty: 'challenge',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['closure-variant'],
    hasSolution: true,
    sources: [
      { label: 'Exercise Sheet 4, Ex. 11 & Bundle 2, Ex. 17 (Sipser)', file: 'exercises/Exercises/exercises4.pdf', year: '2026' },
      { label: '2024 Week 4 Solutions, Ex. 6**', file: 'automatay2/2IRR90_exercises_week4_solutions.pdf', year: '2024' },
    ],
    disambiguationNote: String.raw`In the 2024 Week 4 solutions PDF (2IRR90_exercises_week4_solutions.pdf p. 5), part **(b)** provides the PDA idea and state/stack signature, leaving $\delta$ marked "(TODO)". The remaining parts (a), (c), and (d) are complete counterexamples.`,
    statementProse: String.raw`Given languages $A$ and $B$, define the language $A \diamond B$ as follows:
$$A \diamond B = \{ uv \mid u \in A \land v \in B \land |u| = |v| \}$$
- **(a)** Prove that if $A$ and $B$ are both context-free, then $A \diamond B$ is not necessarily context-free. *(Hint: build a known non-CFL using $\diamond$ and two CFLs.)*
- **(b)** Prove that if $A$ and $B$ are both regular, then $A \diamond B$ is context-free. *(Hint: create a PDA from two DFAs.)*
- **(c)** Prove or disprove: if $A$ is regular and $B$ is context-free, then $A \diamond B$ is context-free.
- **(d)** Prove or disprove: if $A$ is context-free and $B$ is regular, then $A \diamond B$ is context-free.`,
    formalDefinition: String.raw`A \diamond B = \{ uv \mid u \in A \land v \in B \land |u| = |v| \}`,
    pumpingSolution: {
      lemmaKind: 'mixed',
      setupText: String.raw`Using known non-context-free languages such as $\{a^i b^i c^i d^i\}$ and $\{a^{2i} b^i c^i\}$ gives immediate disproofs for (a), (c), and (d), whereas two DFAs combine into a single PDA counting $|u| - |v|$ on its stack for (b).`,
      subParts: [
        {
          partLabel: '(a) CFL ⋄ CFL',
          definition: String.raw`A \text{ CFL},\; B \text{ CFL} \implies A \diamond B \text{ not necessarily CFL}`,
          verdict: 'non-cfl',
          solutionText: String.raw`Let $A = \{a^i b^i \mid i \geqslant 0\}$ and $B = \{c^i d^i \mid i \geqslant 0\}$. Both languages are easily context-free. However, $|a^i b^i| = 2i$ and $|c^j d^j| = 2j$, so $|u| = |v|$ forces $i = j$:
$$A \diamond B = \{ a^i b^i c^i d^i \mid i \geqslant 0 \},$$
which is not context-free by Exercise 1.`,
        },
        {
          partLabel: '(b) Reg ⋄ Reg',
          definition: String.raw`A \text{ regular},\; B \text{ regular} \implies A \diamond B \text{ is CFL}`,
          verdict: 'cfl',
          solutionText: String.raw`**Idea:** While running the DFA for $A$ on the word $u$, push an $X$ onto the stack for each symbol read. Non-deterministically $\varepsilon$-switch from each final state of $D_A$ to the initial state of $D_B$. While running $D_B$ on $v$, pop an $X$ from the stack after each symbol. Accept only if the stack is empty and a final state of $D_B$ is reached.

Formally, pick DFAs $D_A = (Q_A, \Sigma, \delta_A, q_A, F_A)$ and $D_B = (Q_B, \Sigma, \delta_B, q_B, F_B)$ with $Q_A \cap Q_B = \emptyset$. Construct PDA $P = (Q_A \cup Q_B \cup \{q_0, q_f\}, \Sigma, \{X, \$\}, \delta, q_0, \{q_f\})$ where $q_0, q_f$ are fresh *(Note: Week 4 Solutions PDF marks the explicit $\delta$ rules "(TODO)".)*`,
        },
        {
          partLabel: '(c) Reg ⋄ CFL',
          definition: String.raw`A \text{ regular},\; B \text{ CFL} \implies A \diamond B \text{ not necessarily CFL}`,
          verdict: 'false',
          solutionText: String.raw`**False.** Let $A = \mathcal{L}(a^*)$ and $B = \{b^i c^i \mid i \geqslant 0\}$. Obviously $A$ is regular and $B$ is context-free. Since $|a^k| = k$ must equal $|b^i c^i| = 2i$, we get:
$$A \diamond B = \{ a^{2i} b^i c^i \mid i \geqslant 0 \},$$
which is not context-free (a standard pumping lemma proof gives contradiction with $s = a^{2p} b^p c^p$).`,
        },
        {
          partLabel: '(d) CFL ⋄ Reg',
          definition: String.raw`A \text{ CFL},\; B \text{ regular} \implies A \diamond B \text{ not necessarily CFL}`,
          verdict: 'false',
          solutionText: String.raw`**False.** Let $A = \{a^i b^i \mid i \geqslant 0\}$ and $B = \mathcal{L}(c^*)$. Obviously $A$ is context-free and $B$ is regular. Requiring $|a^i b^i| = |c^k|$ forces $k = 2i$, so:
$$A \diamond B = \{ a^i b^i c^{2i} \mid i \geqslant 0 \},$$
which is not context-free.`,
        },
      ],
      conclusion: String.raw`Thus $A \diamond B$ preserves context-freeness only when BOTH $A$ and $B$ are regular.`,
    },
  },
  {
    id: 'pl-linear-cfl-lemma',
    midterm: 'midterm2',
    title: 'Linear CFG Pumping Lemma & Two-Pair Equality',
    aliases: ['a^i b^i c^j d^j', 'Linear CFG', 'Bundle 2 Ex. 18'],
    category: 'pl-variants',
    difficulty: 'challenge',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Bundle 2, Ex. 18 (Murlak, Niwiński & Rytter)', file: 'exercises/Exercises/bundleexercises2.pdf', year: '2026' },
    ],
    statementProse: String.raw`A CFG is called *linear* if the right-hand side of each rule contains at most one non-terminal. A language is *linear context-free* if a linear CFG generates it. The pumping lemma for linear context-free languages states: if $L$ is linear context-free, then $\exists p > 0$ such that for all $w \in L$ with $|w| \geqslant p$ there exists a 5-split $w = uvxyz$ such that $vy \neq \varepsilon$, $|uv| \leqslant p$, $|yz| \leqslant p$, and $uv^i xy^i z \in L$ for all $i \in \mathbb{N}$.
- **(a)** Prove that the pumping lemma for linear context-free languages is true.
- **(b)** Prove that $\{ a^i b^i c^j d^j \mid i, j \geqslant 0 \}$ is a context-free language, but not a linear context-free language.`,
    formalDefinition: String.raw`L = \{ a^i b^i c^j d^j \mid i, j \geqslant 0 \} \quad (\text{Linear CFG Pumping Lemma})`,
  },

  // =========================================================================
  // HOMEWORK 2024, PAST EXAMS (2019–2024), & COLLECTED EXAM QUESTIONS
  // =========================================================================
  {
    id: 'pl-abcd-pairwise',
    midterm: 'midterm2',
    title: 'Pairwise Bounded Blocks (a^i b^j c^k d^l, i <= k, j <= l)',
    aliases: ['i \\leqslant k \\land j \\leqslant \\ell', 'Homework 2024 LaTeX'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: '2024 Homework LaTeX Solution', file: 'automatay3/homewor_folder/Homework/latex-pumping-lemma.tex', year: '2024' },
    ],
    statementProse: String.raw`Prove that the language $L \subseteq \{a, b, c, d\}^*$ given by
$$L = \{ a^i b^j c^k d^\ell \mid i, j, k, \ell \geqslant 0 \land i \leqslant k \land j \leqslant \ell \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ a^i b^j c^k d^\ell \mid i, j, k, \ell \geqslant 0 \land i \leqslant k \land j \leqslant \ell \}`,
    workedExample: {
      input: String.raw`abcd,\; a b c d d,\; a b b c d d \in L`,
      output: String.raw`a a b c d\; (i > k),\; a b b c c d\; (j > \ell) \notin L`,
      explanation: String.raw`Crossing constraints $i \leqslant k$ and $j \leqslant \ell$ mirror $a^n b^m c^n d^m$, with $s = a^p b^p c^p d^p$ pinning all four exponents on the boundary.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = a^p b^p c^p d^p$. Obviously, $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that it does not hold that $s_i = uv^i xy^i z \in L$ for all $i \geqslant 0$. We distinguish four cases (` + '`latex-pumping-lemma.tex`' + `).`,
      chosenWord: String.raw`s = a^p b^p c^p d^p`,
      cases: [
        {
          label: String.raw`Case I: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, it holds that $\#_c(vy) = 0$. So, for $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) > p$ and $\#_c(s_2) = p$. Hence $s_2 \notin L$ in this case.`,
        },
        {
          label: String.raw`Case II: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Similar to Case I, $\#_d(vy) = 0$ because $|vxy| \leqslant p$. So, for $s_2 = uv^2 xy^2 z$ we have $\#_b(s_2) > p$ and $\#_d(s_2) = p$. Hence $s_2 \notin L$ in this case.`,
        },
        {
          label: String.raw`Case III: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z = uxz`,
          argument: String.raw`Since $|vxy| \leqslant p$, it holds that $\#_a(vy) = 0$. So, for $s_0 = uv^0 xy^0 z = uxz$ we have $\#_a(s_0) = p$ and $\#_c(s_0) < p$. Hence $s_0 \notin L$ in this case.`,
        },
        {
          label: String.raw`Case IV: $\#_d(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z = uxz`,
          argument: String.raw`Similar to Case III, $\#_b(vy) = 0$ because $|vxy| \leqslant p$. So, for $s_0 = uv^0 xy^0 z = uxz$ we have $\#_b(s_0) = p$ and $\#_d(s_0) < p$. Hence $s_0 \notin L$ in this case.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case exists $i \geqslant 0$ such that $s_i = uv^i xy^i z \notin L$. So, by the pumping lemma, $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-uw-substring',
    midterm: 'midterm2',
    title: 'Substring Across Separator (u#w, u substring of w)',
    aliases: ['u \\# w', 'x \\# y', 'Sipser 2.42c', 'Exam 2021 Resit Q2'],
    category: 'pl-structural',
    difficulty: 'extended',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['substring-window', 'pumping-up', 'pumping-down', 'palindrome-mirror'],
    hasSolution: true,
    sources: [
      { label: '2024 HW Elaboration (5-case, {0,1,#})', file: 'automatay2/exams/pumping/elab-pumping-lemma.pdf', year: '2024' },
      { label: 'Resit Exam 2021 Q2 & Elab (4-case, {a,b,#})', file: 'automatay3/midterm1/elab-resit-2021.pdf', year: '2021', isExam: true },
      { label: 'Extra Exam 2020 Q2', file: 'automatay3/midterm1/exam-2020-extra.pdf', year: '2020', isExam: true },
      { label: 'Examplary Exam 2022 Q2 (<=5 cases)', file: 'automatay3/midterm1/exam-2022-examplary.pdf', year: '2022', isExam: true },
      { label: 'Collected Exam Questions Q10 (Sipser 2.42c)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    disambiguationNote: String.raw`The 2024 Homework (elab-pumping-lemma.pdf) uses alphabet $\{0, 1, \#\}$ and gives a **5-case** elaboration; the 2020–2022 exams (exam-2020-extra, exam-2021-resit, exam-2022-examplary) use $\{a, b, \#\}$ and elab-resit-2021.pdf gives a **4-case** proof (shown in Alternative). Note: the similar reversed version $u^R$ substring of $w$ IS context-free.`,
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, considering no more than five cases, that the language
$$L = \{ u \# w \mid u, w \in \{0,1\}^* \text{ and } u \text{ is a substring of } w \}$$
(equivalently $\{x \# y \mid x, y \in \{a,b\}^* \text{ with } x \text{ a substring of } y\}$) is not a context-free language.`,
    formalDefinition: String.raw`L = \{ u \# w \mid u, w \in \{0,1\}^* \text{ and } u \text{ is a substring of } w \}`,
    workedExample: {
      input: String.raw`01 \# 0010,\; ab \# bbaab \in L`,
      output: String.raw`011 \# 0101\; (\text{not contiguous substring}) \notin L`,
      explanation: String.raw`Choosing $s = 0^p 1^p \# 0^p 1^p$ forces any substring match to span at least $p$ $0$'s followed by $p$ $1$'s.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary and consider the word $s = 0^p 1^p \# 0^p 1^p$. Obviously $s \in L$ and $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We show that it does not hold that $s_i = uv^i xy^i z \in L$ for all $i \geqslant 0$ (` + '`elab-pumping-lemma.pdf`' + `).`,
      chosenWord: String.raw`s = 0^p 1^p \# 0^p 1^p`,
      cases: [
        {
          label: String.raw`Case I: $\#$ is in $v$ or in $y$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Then the string $s_2 = uv^2 xy^2 z$ contains twice the symbol $\#$. Hence $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case II: $\#$ is in $z$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Then $s_2 = uv^2 xy^2 z$ has more symbols left of $\#$, because $|vy| > 0$ and consequently at least one symbol is added on the left of $\#$ in $s_2$ compared to $s$ while none is added on the right. So $|u'| > |w'|$, the part left of $\#$ in $s_2$ is not a substring of the part right of $\#$, and $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case III: $\#$ is in $u$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z = uxz`,
          argument: String.raw`Then $s_0 = uxz$ has fewer symbols right of $\#$, because $|vy| > 0$ removes at least one symbol on the right of $\#$ compared to $s$ and none on the left. So $|u'| > |w'|$, the part left of $\#$ is longer than the part right of $\#$, and $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case IV: $\#$ is in $x$ and $v$ is non-empty`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Say $v = 1^q$ and $y = 0^r$ for some $q > 0$ and $r \geqslant 0$ (since $|vxy| \leqslant p$, $v$ cannot reach $0^p$ on the left and $y$ cannot reach $1^p$ on the right). Note $0 < q + r \leqslant p$. Consider $s_2 = uv^2 xy^2 z = 0^p 1^{p+q} \# 0^{p+r} 1^p$. Because the number of $1$'s left of $\#$ ($p+q > p$) exceeds the number of $1$'s right of $\#$ ($p$), $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case V: $\#$ is in $x$ and $v = \varepsilon$`,
          pumpedIndex: String.raw`s_0 = uv^0 xy^0 z = uxz`,
          argument: String.raw`Say $y = 0^r$ for some $r > 0$ (since $|vy| > 0$ and $|vxy| \leqslant p$, $y$ lies in the right $0^p$ block). Consider $s_0 = uv^0 xy^0 z = 0^p 1^p \# 0^{p-r} 1^p$. Because the contiguous $0$-block on the left has length $p > p - r$, it cannot occur as a substring right of $\#$, so $s_0 \notin L$.`,
        },
      ],
      conclusion: String.raw`The cases above cover all possible 5-splits of the string $s$. For each case exists $i \geqslant 0$ such that $uv^i xy^i z \notin L$. So, by the pumping lemma, $L$ is not context-free.`,
    },
    alternativePumpingSolutions: [
      {
        title: 'Resit Exam 2021 (4-Case Proof over {a,b,#})',
        source: 'automatay3/midterm1/elab-resit-2021.pdf (Q2)',
        solution: {
          lemmaKind: 'cfl',
          setupText: String.raw`Let $p > 0$ be arbitrary. Consider $s = a^p b^p \# a^p b^p \in L$. Note $|s| \geqslant p$. Suppose $s = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish four cases.`,
          chosenWord: String.raw`s = a^p b^p \# a^p b^p`,
          cases: [
            {
              label: String.raw`Case I: $\#$ occurs in $vy$`,
              pumpedIndex: String.raw`s_0 = uxz`,
              argument: String.raw`Then $s_0 = uxz$ has no $\#$. Hence $s_0 \notin L$.`,
            },
            {
              label: String.raw`Case II: $v$ and $y$ both left of $\#$ (or empty on the right)`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`Then $s_2 = uv^2 xy^2 z$ has more $a$'s and/or $b$'s in its left part than in its right part since $vy \neq \varepsilon$. So $s_2 \notin L$.`,
            },
            {
              label: String.raw`Case III: $v$ and $y$ both right of $\#$`,
              pumpedIndex: String.raw`s_0 = uxz`,
              argument: String.raw`Then $s_0 = uxz$ has more $a$'s and/or $b$'s in its left part than in its right part since $vy \neq \varepsilon$. So $s_0 \notin L$.`,
            },
            {
              label: String.raw`Case IV: $v$ and $y$ are both non-empty and on opposite sides of $\#$`,
              pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
              argument: String.raw`We have $v = b^q$, $y = a^r$ for some $0 < q, r \leqslant p$ since $|vxy| \leqslant p$. Then $s_2 = uv^2 xy^2 z$ has more $b$'s left of $\#$ ($p+q$) than right of $\#$ ($p$). So $s_2 \notin L$.`,
            },
          ],
          conclusion: String.raw`Since the four cases cover all possibilities for $vy$, it follows by the Pumping Lemma for Context-Free Languages that $L$ is not context-free.`,
        },
      },
    ],
  },
  {
    id: 'pl-anbm-n-sq-le-m',
    midterm: 'midterm2',
    title: 'Quadratic Inequality n^2 <= m (a^n b^m)',
    aliases: ['a^n b^m \\mid 0 \\leqslant n^2 \\leqslant m', '2023/24 Resit Exam Q2'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['inequality-bound', 'case-counting', 'pumping-up', 'pumping-down'],
    hasSolution: true,
    sources: [
      { label: 'Automata 2023/24 Resit Exam Q2 Model Answer', file: 'automatay2/exams/Automata 2024 Resit Exam.pdf', year: '2024', isExam: true },
      { label: '2023 Resit Exam & Elaboration 2', file: 'automatay3/midterm1/exam-2023-resit.pdf', year: '2023', isExam: true },
    ],
    statementProse: String.raw`The language $L \subseteq \{a, b\}^*$ is given by
$$L = \{ a^n b^m \mid 0 \leqslant n^2 \leqslant m \}$$
For example, $\varepsilon, ab, abb, aabbbb \in L$ and $a, aab \notin L$. Prove, by application of the Pumping Lemma for context-free languages, that $L$ is not context-free. Distinguish at most three cases in your analysis.`,
    formalDefinition: String.raw`L = \{ a^n b^m \mid 0 \leqslant n^2 \leqslant m \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; ab,\; abb,\; aabbbb \in L`,
      output: String.raw`a,\; aab \notin L`,
      explanation: String.raw`Using $s = a^p b^{p^2}$ gives $(p+q)^2 \geqslant p^2 + 2p + 1 > p^2 + p \geqslant p^2 + r$ whenever $q \geqslant 1$ and $q+r \leqslant p$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider the string $s = a^p b^{p^2} \in L$. Note $|s| \geqslant p$. Suppose $s = uvxyz$ with $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish two cases (Automata 2023/24 Resit Exam Model Answer).`,
      chosenWord: String.raw`s = a^p b^{p^2}`,
      cases: [
        {
          label: String.raw`Case I: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Then $vy = a^q b^r$ for $q$ and $r$ such that $q > 0$ and $0 < q + r \leqslant p$, so $r < p$. Consider the string $s_2 = uv^2 xy^2 z$. Then $\#_a(s_2) = p + q$ and $\#_b(s_2) = p^2 + r$. However:
$$(\#_a(s_2))^2 = (p+q)^2 \geqslant (p+1)^2 = p^2 + 2p + 1 > p^2 + p > p^2 + r = \#_b(s_2),$$
so $s_2$ is not in $L$.`,
        },
        {
          label: String.raw`Case II: $\#_a(vy) = 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Then $vy = b^q$ where $0 < q \leqslant p$. Consider the string $s_0 = uxz$. Then $\#_a(s_0) = p$ and $\#_b(s_0) = p^2 - q$. However, $p^2 > p^2 - q$, so $(\#_a(s_0))^2 > \#_b(s_0)$, hence $s_0$ is not in $L$.`,
        },
      ],
      conclusion: String.raw`We conclude that for every $p$, every split-up of $s$ has a pumping outside of $L$. Hence, by the Pumping Lemma for Context-Free Languages, $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-anbm-n-le-m-sq',
    midterm: 'midterm2',
    title: 'Quadratic Inequality n <= m^2 (a^n b^m)',
    aliases: ['a^n b^m \\mid 0 \\leqslant n \\leqslant m^2', 'Resit 2022 Q2', 'Linz 8.1.7a'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['inequality-bound', 'case-counting', 'pumping-down', 'pumping-up'],
    hasSolution: true,
    sources: [
      { label: 'Resit Exam 2022 Q2 & Handwritten Elab (Jan 25, 2023)', file: 'automatay3/midterm1/elab-resit-2022.pdf', year: '2023', isExam: true },
      { label: 'Resit Exam 2022 Q2 Prompt', file: 'automatay3/midterm1/exam-2022-resit.pdf', year: '2023', isExam: true },
      { label: 'Collected Exam Questions Q9 (Linz 8.1.7a)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L \subseteq \{a, b\}^*$ given by
$$L = \{ a^n b^m \mid 0 \leqslant n \leqslant m^2 \}$$
is not context-free.`,
    formalDefinition: String.raw`L = \{ a^n b^m \mid 0 \leqslant n \leqslant m^2 \}`,
    workedExample: {
      input: String.raw`a b,\; a^4 b^2,\; a^9 b^3 \in L`,
      output: String.raw`a^5 b^2,\; a^{10} b^3 \notin L`,
      explanation: String.raw`Choosing $s = a^{p^2} b^p$ puts $n = m^2$: dropping even one $b$ lowers $m^2$ to $(p-1)^2 = p^2 - 2p + 1$, whereas $a$'s drop by less than $p$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider the string $s = a^{p^2} b^p \in L$ with $|s| \geqslant p$. Let $s = uvxyz$ be a 5-split such that $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish the cases $\#_b(vy) > 0$ and $\#_b(vy) = 0$ (` + '`elab-resit-2022.pdf`' + ` p. 2).`,
      chosenWord: String.raw`s = a^{p^2} b^p`,
      cases: [
        {
          label: String.raw`Case 1: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`Say $vy = a^q b^r$ with $r > 0$. Because $|vxy| \leqslant p$ and $r > 0$, we have $q < p$. For $s_0 = uxz$ it holds that
$$\#_a(s_0) = p^2 - q > p^2 - p \geqslant p^2 - 2p + 1 = (p-1)^2,$$
while $\#_b(s_0) = p - r \leqslant p - 1$, so $(\#_b(s_0))^2 \leqslant (p-1)^2$. (Wait: if $p=1$, then $q=0$ since $q < 1$, giving $\#_a(s_0) = 1 > 0 = (1-1)^2$ as well.) Therefore $\#_a(s_0) \leqslant (\#_b(s_0))^2$ does not hold and $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_b(vy) = 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Say $vy = a^q$ for some $q$ such that $0 < q \leqslant p$. For $s_2 = uv^2 xy^2 z$ it holds that $\#_a(s_2) = p^2 + q > p^2$ and $\#_b(s_2) = p$. Therefore $\#_a(s_2) \leqslant (\#_b(s_2))^2$ does not hold and $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`In both cases there exists $i \geqslant 0$ with $uv^i xy^i z \notin L$. Hence, by the Pumping Lemma for context-free languages, $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-exam24-exemplary',
    midterm: 'midterm2',
    title: 'Equal a’s & b’s with >= 2a Many c’s (Any Order)',
    aliases: ['\\#_a(w) = \\#_b(w) \\land \\#_c(w) \\geqslant 2 \\cdot \\#_a(w)', 'Exemplary Exam 2024 Q2'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Exemplary Exam (Jan 22, 2025) Q2', file: 'automatay2/exams/exam-2024-exemplary.pdf', year: '2025', isExam: true },
    ],
    statementProse: String.raw`Consider the language $L$ defined as follows:
$$L = \{ w \in \{a, b, c\}^* \mid \#_a(w) = \#_b(w) \land \#_c(w) \geqslant 2 \cdot \#_a(w) \}$$
Examples of words in $L$ are $abcc$ and $cbcccac$. Prove that $L$ is not context-free by using the pumping lemma for context-free languages.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c\}^* \mid \#_a(w) = \#_b(w) \land \#_c(w) \geqslant 2 \cdot \#_a(w) \}`,
  },
  {
    id: 'pl-aqbrcsdt',
    midterm: 'midterm2',
    title: 'Strict Interlocking Counts (a^q b^r c^s d^t, q < s, r < t)',
    aliases: ['a^q b^r c^s d^t', 'Extra Exam 2021 Q2'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Extra Exam 2021 Q2 & Elaboration', file: 'automatay3/midterm1/elab-2021-extra.pdf', year: '2021', isExam: true },
      { label: 'Extra Exam 2021 Q2 Prompt', file: 'automatay3/midterm1/exam-2021-extra.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L \subseteq \{a, b, c, d\}^*$ given by
$$L = \{ a^q b^r c^s d^t \mid 0 \leqslant q < s,\; 0 \leqslant r < t \}$$
is not context-free. Distinguish at most four cases.`,
    formalDefinition: String.raw`L = \{ a^q b^r c^s d^t \mid 0 \leqslant q < s,\; 0 \leqslant r < t \}`,
    workedExample: {
      input: String.raw`cd,\; acdd,\; abccdd \in L`,
      output: String.raw`a b c d\; (q = s) \notin L`,
      explanation: String.raw`Because strict inequality $q < s$ and $r < t$ is required, $s = a^p b^p c^{p+1} d^{p+1}$ lies right on the minimal valid step.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider $s = a^p b^p c^{p+1} d^{p+1} \in L$. Note $|s| = 4p + 2 \geqslant p$. Suppose $s = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish four cases (` + '`elab-2021-extra.pdf`' + `).`,
      chosenWord: String.raw`s = a^p b^p c^{p+1} d^{p+1}`,
      cases: [
        {
          label: String.raw`Case I: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`We have that $vxy$ is a substring of $a^p b^p$, because $|vxy| \leqslant p$. Hence $\#_c(vy) = 0$. So, for $s_2 = uv^2 xy^2 z$ it holds that $\#_a(s_2) > p$, while $\#_c(s_2) = p + 1$. Therefore we do not have $\#_a(s_2) < \#_c(s_2)$ and $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case II: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`We have that $vxy$ is a substring of $a^p b^p c^{p+1}$, because $|vxy| \leqslant p$. Hence $\#_d(vy) = 0$. So, for $s_2 = uv^2 xy^2 z$ it holds that $\#_b(s_2) > p$, while $\#_d(s_2) = p + 1$. Therefore we do not have $\#_b(s_2) < \#_d(s_2)$ and $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case III: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`We have that $vxy$ is a substring of $b^p c^{p+1} d^{p+1}$, because $|vxy| \leqslant p$. Hence $\#_a(vy) = 0$. So, for $s_0 = uxz$ it holds that $\#_a(s_0) = p$, while $\#_c(s_0) \leqslant p < p + 1$ (count of $c$'s drops by at least $1$). Therefore $\#_a(s_0) < \#_c(s_0)$ fails and $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case IV: $\#_d(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`We have that $vxy$ is a substring of $c^{p+1} d^{p+1}$, because $|vxy| \leqslant p$. Hence $\#_b(vy) = 0$. So, for $s_0 = uxz$ it holds that $\#_b(s_0) = p$, while $\#_d(s_0) \leqslant p < p + 1$. Therefore $\#_b(s_0) < \#_d(s_0)$ fails and $s_0 \notin L$.`,
        },
      ],
      conclusion: String.raw`Since $|vy| > 0$, the above four cases cover all possible splits of $vy$. Hence $L$ is not context-free.`,
    },
  },
  {
    id: 'pl-count-abc-le-2-4',
    midterm: 'midterm2',
    title: 'Chain of Scaled Counts (#_a <= 2#_b <= 4#_c)',
    aliases: ['\\#_a(w) \\leqslant 2\\#_b(w) \\leqslant 4\\#_c(w)', 'Final Exam 2021 Q2'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Final Exam 2021 Q2 & Handwritten Elab (Nov 3, 2021)', file: 'automatay3/midterm1/elab-final-2021.pdf', year: '2021', isExam: true },
      { label: 'Final Exam 2021 Q2 Prompt', file: 'automatay3/midterm1/exam-2021-final.pdf', year: '2021', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for Context-Free Languages, that the language $L \subseteq \{a, b, c\}^*$ given by
$$L = \{ w \in \{a, b, c\}^* \mid \#_a(w) \leqslant 2\#_b(w) \leqslant 4\#_c(w) \}$$
is not context-free.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c\}^* \mid \#_a(w) \leqslant 2\#_b(w) \leqslant 4\#_c(w) \}`,
    workedExample: {
      input: String.raw`c,\; bbc,\; aaaabbc \in L`,
      output: String.raw`aaaaabc \notin L`,
      explanation: String.raw`Choosing $s = a^{4p} b^{2p} c^p$ sets all three quantities equal: $4p = 2(2p) = 4p$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider $s = a^{4p} b^{2p} c^p \in L$. Note $|s| \geqslant p$. Suppose $s = uvxyz$ such that $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish three cases (` + '`elab-final-2021.pdf`' + ` p. 2).`,
      chosenWord: String.raw`s = a^{4p} b^{2p} c^p`,
      cases: [
        {
          label: String.raw`Case I: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`We have $\#_c(vy) = 0$ because $|vxy| \leqslant p$ (and $b^{2p}$ lies between $a^{4p}$ and $c^p$). For $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) > 4p$ and $\#_c(s_2) = p$. Thus $\#_a(s_2) > 4\#_c(s_2)$ and $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case II: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`We have $\#_a(vy) = 0$ because $|vxy| \leqslant p$. For $s_0 = uxz$ we have $\#_a(s_0) = 4p$ and $\#_c(s_0) < p$. Thus $\#_a(s_0) > 4\#_c(s_0)$ and $s_0 \notin L$.`,
        },
        {
          label: String.raw`Case III: $vy \in b^*$`,
          pumpedIndex: String.raw`s_0 = uxz`,
          argument: String.raw`We have $\#_b(vy) > 0$ since $|vy| > 0$. Hence, for $s_0 = uxz$ we have $\#_a(s_0) = 4p$ and $\#_b(s_0) < 2p$. Thus $\#_a(s_0) > 2\#_b(s_0)$ and $s_0 \notin L$.`,
        },
      ],
      conclusion: String.raw`Since the case distinction is covering and in each case exists a pumping of $s$ outside $L$, we conclude by the Pumping Lemma for Context-Free Languages that $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-exam22-extra-bin-pal',
    midterm: 'midterm2',
    title: 'Binary Palindromes with #_0 <= 2#_1',
    aliases: ['w = w^R \\land \\#_0(w) \\leqslant 2\\#_1(w)', 'Extra Exam 2022 Q2'],
    category: 'pl-structural',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Extra Exam 2022 (Aug 16, 2023) Q2', file: 'automatay3/midterm1/exam-2022-extra.pdf', year: '2023', isExam: true },
    ],
    statementProse: String.raw`The language $L \subseteq \{0, 1\}^*$ is given by
$$L = \{ w \in \{0, 1\}^* \mid w = w^R \land \#_0(w) \leqslant 2\#_1(w) \}$$
i.e., $L$ is the language of palindromes over $\{0, 1\}$ with at most twice as many $0$'s as $1$'s.
- **(a)** Define a string $s$ that will work for given $p > 0$ for applying the Pumping Lemma for context-free languages.
- **(b)** Show by case distinction that all split-ups of $s$ have a "pumping" outside of $L$.
- **(c)** Argue that $L$ is not a context-free language.`,
    formalDefinition: String.raw`L = \{ w \in \{0,1\}^* \mid w = w^R \land \#_0(w) \leqslant 2\#_1(w) \}`,
  },
  {
    id: 'pl-count-abc-equal',
    midterm: 'midterm2',
    title: 'Equal Three-Letter Counts in Any Order (#_a = #_b = #_c)',
    aliases: ['\\#_a(w) = \\#_b(w) = \\#_c(w)', 'Final Exam 2022 Q2'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Final Exam 2022 Q2 & Handwritten Elab (Nov 2, 2022)', file: 'automatay3/midterm1/elab-final-2022.pdf', year: '2022', isExam: true },
      { label: 'Final Exam 2022 Q2 Prompt', file: 'automatay3/midterm1/exam-2022-final.pdf', year: '2022', isExam: true },
    ],
    statementProse: String.raw`The language $L \subseteq \{a, b, c\}^*$ is given by
$$L = \{ w \in \{a, b, c\}^* \mid \#_a(w) = \#_b(w) = \#_c(w) \}$$
Prove, by application of the Pumping Lemma for context-free languages, that $L$ is not context-free. Distinguish at most three cases in your analysis.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c\}^* \mid \#_a(w) = \#_b(w) = \#_c(w) \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abc,\; cbabac \in L`,
      output: String.raw`abca,\; aabc \notin L`,
      explanation: String.raw`Because any order is permitted, $s = a^p b^p c^p \in L$ is still valid to choose in the Pumping Lemma and behaves just like $\{a^i b^i c^i\}$!`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary, and consider $s = a^p b^p c^p \in L$ with $|s| \geqslant p$. Let $s = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish three cases (` + '`elab-final-2022.pdf`' + ` pp. 2–3).`,
      chosenWord: String.raw`s = a^p b^p c^p`,
      cases: [
        {
          label: String.raw`Case (I): $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, we have $\#_c(vy) = 0$. For $s_2 = uv^2 xy^2 z$ we have $\#_a(s_2) > \#_a(s) = p$ and $\#_c(s_2) = \#_c(s) = p$. Thus $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case (II): $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Similar to Case (I): $|vxy| \leqslant p$ forces $\#_a(vy) = 0$, so $\#_c(s_2) > \#_c(s) = p$ while $\#_a(s_2) = \#_a(s) = p$. Thus $s_2 \notin L$.`,
        },
        {
          label: String.raw`Case (III): $vy \in b^*$`,
          pumpedIndex: String.raw`s_2 = uv^2 xy^2 z`,
          argument: String.raw`Here $vy \neq \varepsilon$ by assumption, so $\#_b(vy) > 0$. For $s_2 = uv^2 xy^2 z$ we have $\#_b(s_2) > \#_b(s) = p$ and $\#_a(s_2) = \#_a(s) = p$. Thus $s_2 \notin L$.`,
        },
      ],
      conclusion: String.raw`The case distinction is covering: $vy \in \{a,b,c\}^* \iff \text{(I)} \lor \text{(II)} \lor \text{(III)}$. Therefore, $L$ is not a CFL by the Pumping Lemma.`,
    },
  },
  {
    id: 'pl-anbmcl-m-min',
    midterm: 'midterm2',
    title: 'Middle-Bounded Triple (a^n b^m c^l, n >= m and m <= l)',
    aliases: ['a^n b^m c^\\ell \\mid n \\geqslant m \\land m \\leqslant \\ell', 'Resit 2019 Q2', 'Collected Q1'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'pumping-down', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Collected Exam Questions Q1 (Resit 2019, Q2) & Elab', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ a^n b^m c^\ell \mid n \geqslant m \land m \leqslant \ell \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ a^n b^m c^\ell \mid n \geqslant m \land m \leqslant \ell \}`,
    workedExample: {
      input: String.raw`ac,\; abc,\; aabcc \in L`,
      output: String.raw`ab,\; abbc \notin L`,
      explanation: String.raw`Note that $m \leqslant n$ and $m \leqslant \ell$, meaning $m$ is bounded above by BOTH $n$ and $\ell$! Wait: why isn't the naive grammar sufficient? Because $a$ cannot stay synchronized with $c$ when $b$ hits $p$: pumping $b$ up makes $m > \min(n, \ell)$, while pumping $a$ or $c$ down makes $n < m$ or $\ell < m$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider $w = a^p b^p c^p \in L$. Note $|w| \geqslant p$. Suppose $w = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish two cases (` + '`collected-exam-level-questions.pdf`' + ` Elaboration of Question 1).`,
      chosenWord: String.raw`w = a^p b^p c^p`,
      cases: [
        {
          label: String.raw`Case I: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, we have $\#_a(vy) = 0$ or $\#_c(vy) = 0$. Hence $\#_a(uv^2 xy^2 z) < \#_b(uv^2 xy^2 z)$ or $\#_c(uv^2 xy^2 z) < \#_b(uv^2 xy^2 z)$. Thus $uv^2 xy^2 z \notin L$.`,
        },
        {
          label: String.raw`Case II: $\#_b(vy) = 0$`,
          pumpedIndex: String.raw`uxz`,
          argument: String.raw`Since $|vy| > 0$, we have $\#_a(vy) > 0$ or $\#_c(vy) > 0$. Therefore $\#_a(uxz) < \#_b(uxz)$ or $\#_c(uxz) < \#_b(uxz)$. From this it follows that $uxz \notin L$.`,
        },
      ],
      conclusion: String.raw`It follows that every split of $w$ with the conditions above yields a pumping of $w$ outside of $L$. Therefore, by the Pumping Lemma for context-free languages we conclude that $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-collected-q2-mul',
    midterm: 'midterm2',
    title: 'Product Relation (a^n b^m c^l, n m = l)',
    aliases: ['a^n b^m c^\\ell \\mid nm = \\ell', 'Collected Q2', 'Linz 8.1.7c'],
    category: 'pl-counting',
    difficulty: 'extended',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q2 (Linz Exercise 8.1.7c)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ a^n b^m c^\ell \mid nm = \ell \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ a^n b^m c^\ell \mid nm = \ell \}`,
  },
  {
    id: 'pl-collected-q4-dollar',
    midterm: 'midterm2',
    title: 'Equal Parikh Vectors Across $ (w_1 $ w_2)',
    aliases: ['w_1 \\$ w_2', 'Extra Exam 2019 Q2', 'Collected Q4'],
    category: 'pl-structural',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q4 (Extra exam 2019, Q2)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ w_1 \$ w_2 \mid w_1, w_2 \in \{a, b\}^*,\; \#_a(w_1) = \#_a(w_2) \land \#_b(w_1) = \#_b(w_2) \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ w_1 \$ w_2 \mid w_1, w_2 \in \{a,b\}^*,\; \#_a(w_1) = \#_a(w_2) \land \#_b(w_1) = \#_b(w_2) \}`,
  },
  {
    id: 'pl-anbmcndm',
    midterm: 'midterm2',
    title: 'Crossing Block Equalities (a^n b^m c^n d^m)',
    aliases: ['a^n b^m c^n d^m', 'Prep Exam 2019 Q2', 'Collected Q5'],
    category: 'pl-core',
    difficulty: 'standard',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['case-counting', 'pumping-up', 'substring-window'],
    hasSolution: true,
    sources: [
      { label: 'Collected Exam Questions Q5 (Prep exam 2019, Q2) & Elab', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2019', isExam: true },
    ],
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ a^n b^m c^n d^m \mid n, m \geqslant 0 \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ a^n b^m c^n d^m \mid n, m \geqslant 0 \}`,
    workedExample: {
      input: String.raw`\varepsilon,\; abcd,\; aabccdd\; (n=2,m=1) \in L`,
      output: String.raw`abccd \notin L`,
      explanation: String.raw`All four cases can use $s_2 = uv^2 xy^2 z$ since equality fails whether an inner or outer count increases!`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider $w = a^p b^p c^p d^p \in L$. Note $|w| \geqslant p$. Suppose $w = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish four cases (` + '`collected-exam-level-questions.pdf`' + ` Elaboration of Question 5).`,
      chosenWord: String.raw`w = a^p b^p c^p d^p`,
      cases: [
        {
          label: String.raw`Case 1: $\#_a(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, we have $\#_c(vy) = 0$. Hence $\#_a(uv^2 xy^2 z) > \#_c(uv^2 xy^2 z)$. Thus $uv^2 xy^2 z \notin L$.`,
        },
        {
          label: String.raw`Case 2: $\#_b(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $\#_d(vy) = 0$. Therefore $\#_b(uv^2 xy^2 z) > \#_d(uv^2 xy^2 z)$. Thus $uv^2 xy^2 z \notin L$.`,
        },
        {
          label: String.raw`Case 3: $\#_c(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $\#_a(vy) = 0$. Hence $\#_a(uv^2 xy^2 z) < \#_c(uv^2 xy^2 z)$. Thus $uv^2 xy^2 z \notin L$.`,
        },
        {
          label: String.raw`Case 4: $\#_d(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Since $|vxy| \leqslant p$, $\#_b(vy) = 0$. Hence $\#_b(uv^2 xy^2 z) < \#_d(uv^2 xy^2 z)$. Thus $uv^2 xy^2 z \notin L$.`,
        },
      ],
      conclusion: String.raw`Since $|vy| > 0$, these four cases cover all splits of $w$ and yield a pumping outside of $L$. Therefore, by the Pumping Lemma for context-free languages, $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-anb2n',
    midterm: 'midterm2',
    title: 'Exponential B-Block (a^n b^{2^n})',
    aliases: ['a^n b^{2^n}', 'Linz 8.1.5', 'Collected Q6'],
    category: 'pl-counting',
    difficulty: 'extended',
    provenance: 'model-archive',
    flavors: [],
    pumpingTechniques: ['inequality-bound', 'case-counting', 'pumping-up'],
    hasSolution: true,
    sources: [
      { label: 'Collected Exam Questions Q6 (Linz Exercise 8.1.5) & Elab', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    promptHint: String.raw`Printed Hint: It holds that $p < 2^p$ for $p \geqslant 0$.`,
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ a^n b^{2^n} \mid n \geqslant 0 \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ a^n b^{2^n} \mid n \geqslant 0 \}`,
    workedExample: {
      input: String.raw`b,\; a b^2,\; a^2 b^4,\; a^3 b^8 \in L`,
      output: String.raw`a^2 b^3,\; a^3 b^6 \notin L`,
      explanation: String.raw`Even if $a$'s increase by only $q \geqslant 1$, $2^{p+q} \geqslant 2 \cdot 2^p = 2^p + 2^p > 2^p + p > 2^p + r$.`,
    },
    pumpingSolution: {
      lemmaKind: 'cfl',
      setupText: String.raw`Let $p > 0$ be arbitrary. Consider $w = a^p b^{2^p} \in L$. Note $|w| \geqslant p$. Suppose $w = uvxyz$ where $|vxy| \leqslant p$ and $|vy| > 0$. We distinguish two cases (` + '`collected-exam-level-questions.pdf`' + ` Elaboration of Question 6).`,
      chosenWord: String.raw`w = a^p b^{2^p}`,
      cases: [
        {
          label: String.raw`Case 1: $q = \#_a(vy) > 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Let $r = \#_b(vy)$. Note $r < p$ since $q + r = |vy| \leqslant p$ and $q > 0$. Using the inequality $p < 2^p$, we obtain
$$2^p + r < 2^p + p < 2^p + 2^p = 2^{p+1} \leqslant 2^{p+q}.$$
It follows that $uv^2 xy^2 z \notin L$ because $2^{\#_a(uv^2 xy^2 z)} = 2^{p+q} \neq 2^p + r = \#_b(uv^2 xy^2 z)$.`,
        },
        {
          label: String.raw`Case 2: $\#_a(vy) = 0$`,
          pumpedIndex: String.raw`uv^2 xy^2 z`,
          argument: String.raw`Let $r = \#_b(vy)$. Note $r > 0$ since $vy \neq \varepsilon$. Therefore
$$2^{\#_a(uv^2 xy^2 z)} = 2^{p+0} \neq 2^p + r = \#_b(uv^2 xy^2 z),$$
and thus $uv^2 xy^2 z \notin L$.`,
        },
      ],
      conclusion: String.raw`It follows that every split of $w$ with the conditions above yields a pumping of $w$ outside of $L$. Therefore, by the Pumping Lemma for context-free languages we conclude that $L$ is not a context-free language.`,
    },
  },
  {
    id: 'pl-collected-q7-eq-ratios',
    midterm: 'midterm2',
    title: 'Exact Scaled Equality (#_a = 2#_b and #_a = 4#_c)',
    aliases: ['\\#_a(w) = 2\\#_b(w) \\land \\#_a(w) = 4\\#_c(w)', 'Collected Q7', 'Linz 8.1.7h variant'],
    category: 'pl-counting',
    difficulty: 'standard',
    provenance: 'missing-solution',
    flavors: [],
    hasSolution: false,
    sources: [
      { label: 'Collected Exam Questions Q7 (Linz Exercise 8.1.7h variant)', file: 'automatay2/exams/pumping/collected-exam-level-questions.pdf', year: '2020' },
    ],
    disambiguationNote: String.raw`In collected-exam-level-questions.pdf, the set comprehension prints $w \in \{a,b\}^*$ despite referencing $\#_c(w)$; clearly the intended alphabet is $\{a,b,c\}^*$.`,
    statementProse: String.raw`Prove, by application of the Pumping Lemma for context-free languages, that the language $L$ given by
$$L = \{ w \in \{a, b, c\}^* \mid \#_a(w) = 2\#_b(w) \land \#_a(w) = 4\#_c(w) \}$$
is not a context-free language.`,
    formalDefinition: String.raw`L = \{ w \in \{a,b,c\}^* \mid \#_a(w) = 2\#_b(w) \land \#_a(w) = 4\#_c(w) \}`,
  },
];
