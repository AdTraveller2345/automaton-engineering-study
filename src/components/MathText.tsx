import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  math: string;
  displayMode?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  math,
  displayMode = true,
  className = '',
}) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode,
        throwOnError: false,
        strict: 'ignore',
      });
    } catch {
      return '';
    }
  }, [math, displayMode]);

  if (!html) {
    return <code className={`font-mono-code text-sm ${className}`}>{math}</code>;
  }

  if (displayMode) {
    return (
      <div
        className={`math-scroll-container my-2 ${className}`}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};

function isEscaped(str: string, index: number): boolean {
  let backslashes = 0;
  let i = index - 1;
  while (i >= 0 && str[i] === '\\') {
    backslashes += 1;
    i -= 1;
  }
  return backslashes % 2 === 1;
}

type TopSegment =
  | { type: 'display-math'; content: string }
  | { type: 'text'; content: string };

/**
 * Splits a string into top-level display math blocks ($$...$$) and prose text,
 * respecting escaped \$ sequences.
 */
function splitDisplayMath(input: string): TopSegment[] {
  const segments: TopSegment[] = [];
  let cursor = 0;
  let i = 0;

  while (i < input.length) {
    if (
      input[i] === '$' &&
      input[i + 1] === '$' &&
      !isEscaped(input, i)
    ) {
      // Find matching closing $$
      let j = i + 2;
      let foundClose = -1;
      while (j < input.length - 1) {
        if (input[j] === '$' && input[j + 1] === '$' && !isEscaped(input, j)) {
          foundClose = j;
          break;
        }
        j += 1;
      }

      if (foundClose !== -1) {
        if (i > cursor) {
          segments.push({ type: 'text', content: input.slice(cursor, i) });
        }
        segments.push({
          type: 'display-math',
          content: input.slice(i + 2, foundClose).trim(),
        });
        cursor = foundClose + 2;
        i = cursor;
        continue;
      }
    }
    i += 1;
  }

  if (cursor < input.length) {
    segments.push({ type: 'text', content: input.slice(cursor) });
  }

  return segments;
}

type InlineSegment =
  | { type: 'inline-math'; content: string }
  | { type: 'text'; content: string };

/**
 * Tokenizes inline $...$ math spans within a single line/text run.
 * Unescaped \$ in prose becomes literal $.
 */
function splitInlineMath(line: string): InlineSegment[] {
  const result: InlineSegment[] = [];
  let textBuf = '';
  let i = 0;

  while (i < line.length) {
    if (line[i] === '\\' && line[i + 1] === '$') {
      textBuf += '$';
      i += 2;
      continue;
    }

    if (line[i] === '$') {
      // Look for closing unescaped $
      let j = i + 1;
      let foundClose = -1;
      while (j < line.length) {
        if (line[j] === '$' && !isEscaped(line, j)) {
          foundClose = j;
          break;
        }
        j += 1;
      }

      if (foundClose !== -1 && foundClose > i + 1) {
        if (textBuf.length > 0) {
          result.push({ type: 'text', content: textBuf });
          textBuf = '';
        }
        result.push({
          type: 'inline-math',
          content: line.slice(i + 1, foundClose),
        });
        i = foundClose + 1;
        continue;
      }

      // Unmatched $ -> treat as literal
      textBuf += '$';
      i += 1;
      continue;
    }

    textBuf += line[i];
    i += 1;
  }

  if (textBuf.length > 0) {
    result.push({ type: 'text', content: textBuf });
  }

  return result;
}

/**
 * Expands sentinel math placeholders (\uE000idx\uE001) inside a text chunk into MathBlock nodes.
 */
function expandMathPlaceholders(
  chunk: string,
  mathSpans: string[],
  keyPrefix: string
): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const placeholderRegex = /\uE000(\d+)\uE001/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let k = 0;
  while ((m = placeholderRegex.exec(chunk)) !== null) {
    if (m.index > last) {
      parts.push(chunk.slice(last, m.index));
    }
    const spanIdx = Number(m[1]);
    const expr = mathSpans[spanIdx] ?? '';
    parts.push(<MathBlock key={`${keyPrefix}-m-${k}`} math={expr} displayMode={false} />);
    last = placeholderRegex.lastIndex;
    k += 1;
  }
  if (last < chunk.length) {
    parts.push(chunk.slice(last));
  }
  return parts;
}

/**
 * Renders **bold**, *italic*, and `code` across prose containing math placeholders,
 * while ignoring trailing Kleene/closure asterisks like Σ* or ⊢*.
 */
function renderInlineLine(line: string, keyPrefix: string): React.ReactNode[] {
  const segments = splitInlineMath(line);
  const mathSpans: string[] = [];
  let encoded = '';
  for (const seg of segments) {
    if (seg.type === 'inline-math') {
      const idx = mathSpans.length;
      mathSpans.push(seg.content);
      encoded += `\uE000${idx}\uE001`;
    } else {
      encoded += seg.content;
    }
  }

  const nodes: React.ReactNode[] = [];
  const tokenRegex =
    /(\*\*[^*\n]+?\*\*|(?<![A-Za-z0-9Σ⊢\uE001])\*(?!\s)[^*\n]+?(?<!\s)\*|`[^`\n]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(encoded)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(
        ...expandMathPlaceholders(
          encoded.slice(lastIndex, match.index),
          mathSpans,
          `${keyPrefix}-pre-${idx}`
        )
      );
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      nodes.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-[var(--text-primary)]">
          {expandMathPlaceholders(token.slice(2, -2), mathSpans, `${keyPrefix}-bi-${idx}`)}
        </strong>
      );
    } else if (token.startsWith('*') && token.endsWith('*')) {
      nodes.push(
        <em key={`${keyPrefix}-i-${idx}`} className="italic">
          {expandMathPlaceholders(token.slice(1, -1), mathSpans, `${keyPrefix}-ii-${idx}`)}
        </em>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="font-mono-code text-[0.9em] px-1.5 py-0.5 rounded bg-[var(--bg-subtle)] border border-[var(--border-subtle)]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
    idx += 1;
  }

  if (lastIndex < encoded.length) {
    nodes.push(
      ...expandMathPlaceholders(encoded.slice(lastIndex), mathSpans, `${keyPrefix}-tail`)
    );
  }

  return nodes;
}

interface MathTextProps {
  text: string;
  className?: string;
  inline?: boolean;
}

export const MathText: React.FC<MathTextProps> = ({
  text,
  className = '',
  inline = false,
}) => {
  const rendered = useMemo(() => {
    if (!text) return null;

    if (inline) {
      return renderInlineLine(text, 'inline');
    }

    const topSegments = splitDisplayMath(text);
    const elements: React.ReactNode[] = [];

    topSegments.forEach((seg, segIdx) => {
      if (seg.type === 'display-math') {
        elements.push(
          <MathBlock
            key={`dm-${segIdx}`}
            math={seg.content}
            displayMode={true}
            className="my-3"
          />
        );
        return;
      }

      const paragraphs = seg.content.split(/\n{2,}/);
      paragraphs.forEach((para, pIdx) => {
        const trimmed = para.trim();
        if (!trimmed) return;

        const lines = trimmed.split('\n');
        // Group consecutive bullet lines vs normal lines
        const blocks: Array<{ kind: 'list' | 'lines'; items: string[] }> = [];

        for (const rawLine of lines) {
          const bulletMatch = rawLine.match(/^\s*(?:[-•])\s+(.*)$/);
          if (bulletMatch) {
            const last = blocks[blocks.length - 1];
            if (last && last.kind === 'list') {
              last.items.push(bulletMatch[1] ?? '');
            } else {
              blocks.push({ kind: 'list', items: [bulletMatch[1] ?? ''] });
            }
          } else {
            const last = blocks[blocks.length - 1];
            if (last && last.kind === 'lines') {
              last.items.push(rawLine);
            } else {
              blocks.push({ kind: 'lines', items: [rawLine] });
            }
          }
        }

        blocks.forEach((block, bIdx) => {
          const keyBase = `s-${segIdx}-p-${pIdx}-b-${bIdx}`;
          if (block.kind === 'list') {
            elements.push(
              <ul
                key={keyBase}
                className="list-disc pl-5 space-y-1.5 my-2 leading-relaxed"
              >
                {block.items.map((item, itemIdx) => (
                  <li key={`${keyBase}-li-${itemIdx}`}>
                    {renderInlineLine(item, `${keyBase}-li-${itemIdx}`)}
                  </li>
                ))}
              </ul>
            );
          } else {
            elements.push(
              <p key={keyBase} className="leading-relaxed my-2 first:mt-0 last:mb-0">
                {block.items.map((line, lIdx) => (
                  <React.Fragment key={`${keyBase}-l-${lIdx}`}>
                    {lIdx > 0 && <br />}
                    {renderInlineLine(line, `${keyBase}-l-${lIdx}`)}
                  </React.Fragment>
                ))}
              </p>
            );
          }
        });
      });
    });

    return elements;
  }, [text, inline]);

  if (inline) {
    return <span className={className}>{rendered}</span>;
  }

  return <div className={className}>{rendered}</div>;
};
