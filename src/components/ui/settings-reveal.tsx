import { useEffect, useState, type ReactNode } from "react";

/** Keep outgoing content painted until the reversible CSS collapse has finished. */
export function SettingsReveal({ open, children, id, as: Tag = "div", keepMounted = false }: { open: boolean; children: ReactNode; id?: string; as?: "div" | "span"; keepMounted?: boolean }) {
  const [retained, setRetained] = useState<ReactNode>(open ? children : null);
  useEffect(() => {
    if (open) { setRetained(children); return; }
    // Lazy-mount data-bearing panels once, without restarting work on disclosure.
    if (keepMounted) return;
    const instant = document.documentElement.dataset.keyboard === "true"
      || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (instant) { setRetained(null); return; }
    const timer = window.setTimeout(() => setRetained(null), 200);
    return () => window.clearTimeout(timer);
  }, [open, children, keepMounted]);
  return <Tag id={id} className="settings-reveal" data-open={open} inert={!open} aria-hidden={!open}>
    <Tag className="settings-reveal-clip">{open || (keepMounted && retained !== null) ? children : retained}</Tag>
  </Tag>;
}
