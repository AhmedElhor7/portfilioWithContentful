/**
 * @description Fixed, non-interactive backdrop: slowly drifting cyan and violet
 * glows over a faint perspective grid. Pure CSS (see `styles.css`), animated
 * with transforms only, and static for reduced motion.
 * @returns The decorative background layer.
 */
export function AuroraBackground() {
  return (
    <div aria-hidden className="aurora">
      <span className="aurora-blob aurora-blob-a" />
      <span className="aurora-blob aurora-blob-b" />
      <span className="aurora-blob aurora-blob-c" />
      <span className="aurora-grid" />
    </div>
  );
}
