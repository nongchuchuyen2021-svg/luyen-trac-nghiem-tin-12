// Hiện phần chữ đặt trong dấu `…` thành ô mã, ví dụ `SELECT` hay `<p>`.
export default function Ma({ text }: { text: string }) {
  if (!text.includes("`")) return <>{text}</>;
  return (
    <>
      {text.split(/(`[^`\n]+`)/g).map((p, i) =>
        p.length > 2 && p.startsWith("`") && p.endsWith("`") ? (
          <code key={i} className="rounded bg-ink/10 px-1 [overflow-wrap:anywhere] py-0.5 font-mono text-[0.92em] text-ink">
            {p.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}
