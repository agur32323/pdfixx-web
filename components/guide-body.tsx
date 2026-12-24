import Link from "next/link";
import type { ReactNode } from "react";

/** **bold** (which may hold a link) and [text](/href) inside a line. */
function inline(text: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1] != null) out.push(<strong key={m.index}>{inline(m[1])}</strong>);
    else
      out.push(
        <Link key={m.index} href={m[3]}>
          {m[2]}
        </Link>,
      );
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

type Item = { text: string; sub: string[] };

/**
 * Renders the small Markdown subset the guides are written in: `## ` and `### `
 * headings, paragraphs, `- ` and `1. ` lists (with one level of indented `- `
 * sub-items), **bold** and [links](/path).
 */
export function GuideBody({ source }: { source: string }) {
  const nodes: ReactNode[] = [];
  const lines = source.split("\n");
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      nodes.push(<h3 key={i}>{inline(line.slice(4))}</h3>);
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      nodes.push(<h2 key={i}>{inline(line.slice(3))}</h2>);
      i++;
      continue;
    }
    const bullet = /^- /;
    const numbered = /^\d+\. /;
    if (bullet.test(line) || numbered.test(line)) {
      const ordered = numbered.test(line);
      const marker = ordered ? numbered : bullet;
      const items: Item[] = [];
      const start = i;
      while (i < lines.length && (marker.test(lines[i]) || /^\s+- /.test(lines[i]))) {
        if (/^\s+- /.test(lines[i])) items.at(-1)?.sub.push(lines[i].trim().slice(2));
        else items.push({ text: lines[i].replace(marker, ""), sub: [] });
        i++;
      }
      const children = items.map((it, n) => (
        <li key={n}>
          {inline(it.text)}
          {it.sub.length > 0 && (
            <ul>
              {it.sub.map((s, k) => (
                <li key={k}>{inline(s)}</li>
              ))}
            </ul>
          )}
        </li>
      ));
      nodes.push(ordered ? <ol key={start}>{children}</ol> : <ul key={start}>{children}</ul>);
      continue;
    }
    const start = i;
    const para: string[] = [];
    while (i < lines.length && lines[i].trim() && !/^(#{2,3} |- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
    nodes.push(<p key={start}>{inline(para.join(" "))}</p>);
  }
  return <>{nodes}</>;
}
