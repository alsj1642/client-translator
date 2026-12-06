// AI 답변에 섞인 간단한 마크다운(글머리 -, 번호 1., **굵게**)을 글자로 그려줘요.
// HTML로 끼워 넣지 않고 글자로만 만들어서, 답변에 이상한 코드가 섞여 와도 화면에서 실행되지 않아요.
import { Fragment } from "react";

// **굵게** 표시만 처리 (나머지는 그대로 글자)
function inline(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") && part.endsWith("**") && part.length > 4 ? (
      <strong key={i}>{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

type Block = { kind: "ul" | "ol"; items: string[] } | { kind: "p"; lines: string[] };

export default function SimpleMarkdown({ text }: { text: string }) {
  const blocks: Block[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const bullet = line.match(/^[-*•]\s+(.*)$/);
    const number = line.match(/^\d+[.)]\s+(.*)$/);
    const last = blocks[blocks.length - 1];
    if (!line) {
      blocks.push({ kind: "p", lines: [] }); // 빈 줄 = 문단 나눔
    } else if (bullet || number) {
      const kind = bullet ? "ul" : "ol";
      const item = (bullet ?? number)![1];
      if (last?.kind === kind) last.items.push(item);
      else blocks.push({ kind, items: [item] });
    } else if (last?.kind === "p") {
      last.lines.push(line);
    } else {
      blocks.push({ kind: "p", lines: [line] });
    }
  }
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === "p") {
          if (!b.lines.length) return null;
          return (
            <p key={i}>
              {b.lines.map((l, j) => (
                <Fragment key={j}>
                  {j > 0 && <br />}
                  {inline(l)}
                </Fragment>
              ))}
            </p>
          );
        }
        const List = b.kind;
        return (
          <List key={i}>
            {b.items.map((item, j) => (
              <li key={j}>{inline(item)}</li>
            ))}
          </List>
        );
      })}
    </>
  );
}
