/** Visible review banner for unpublished / client-review pages (also set noindex on the route). */
export default function DraftNotice({ children }) {
  return (
    <div role="note" className="border-y border-bronze/30 bg-stone-50">
      <div className="site-container flex flex-col gap-1 py-4 text-[0.875rem] sm:flex-row sm:items-baseline sm:gap-4">
        <span className="eyebrow shrink-0 text-bronze">For client review</span>
        <span className="text-ink-soft">{children}</span>
      </div>
    </div>
  );
}
