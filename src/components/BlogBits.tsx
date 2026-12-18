// Blog text with bare web addresses as links, and a section's optional buttons (D-55 in flaux-surface).
// Still plain React text, never HTML. Trailing punctuation stays outside the link.
const URLS = /(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)\]'])/;

export const Linked = ({ text }: { text: string }) => (
  <>
    {text.split(URLS).map((t, i) =>
      i % 2 ? (
        <a key={i} href={t} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline", textUnderlineOffset: "0.2em", overflowWrap: "anywhere" }}>
          {t}
        </a>
      ) : (
        t
      ),
    )}
  </>
);

// Side by side. https only: the address goes straight into href.
export const BlogButtons = ({ buttons = [] }: { buttons?: { label: string; url: string }[] }) => {
  const ok = buttons.filter((b) => b.url?.startsWith("https://"));
  if (!ok.length) return null;
  return (
    <p style={{ marginTop: "1.5rem", display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
      {ok.map((b, i) => (
        <a key={i} href={b.url} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-full bg-[#80664d] px-7 py-3.5 font-medium text-white hover:bg-[#735c45] transition-transform duration-150 ease-out active:scale-[0.97]">
          {b.label}
        </a>
      ))}
    </p>
  );
};
