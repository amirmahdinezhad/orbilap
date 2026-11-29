import { useId, useState, type ReactNode } from "react";
import { Button } from "./button";
import { SettingsReveal } from "./settings-reveal";
import { NextIcon } from "../../icons";

/** Shared settings disclosure with reversible entry and exit. */
export function SettingsDisclosure({ title, value, summary, icon, description, descriptionLabel, defaultOpen = false, open: controlledOpen, onOpenChange, disabled = false, variant = "default", keepMounted = false, children }: {
  title: string; value?: string; summary?: ReactNode; icon?: ReactNode; description?: ReactNode; descriptionLabel?: string;
  defaultOpen?: boolean; open?: boolean; onOpenChange?: (open: boolean) => void; disabled?: boolean; variant?: "default" | "provider" | "provider-card"; keepMounted?: boolean; children: ReactNode;
}) {
  const isProvider = variant !== "default";
  const valueId = useId(), contentId = useId();
  const [localOpen, setLocalOpen] = useState(defaultOpen);
  const open = controlledOpen ?? localOpen;
  const toggle = () => {
    if (controlledOpen === undefined) setLocalOpen(!open);
    onOpenChange?.(!open);
  };
  return <div className={`settings-disclosure${isProvider ? ` settings-disclosure-provider${variant === "provider-card" ? " settings-disclosure-card" : ""}` : ""}`} data-open={open}>
    <Button variant="ghost" className="settings-disclosure-trigger" aria-label={title}
      disabled={disabled} aria-expanded={open} aria-controls={contentId} aria-describedby={value ? valueId : undefined}
      onClick={toggle}>
      {icon}
      {variant === "default" ? <NextIcon className="summary-chevron" size={14} /> : null}
      <span className="settings-disclosure-identity"><span className="setting-name">{title}</span>
        {description ? <span className="menubar-source-account" aria-label={descriptionLabel}>{description}</span> : null}
        {summary ? <>
          <span className="sr-only" id={valueId}>{value}</span>
          <SettingsReveal as="span" open={variant !== "provider-card" || !open}>
            <span className="settings-disclosure-summary" aria-hidden="true">{summary}</span>
          </SettingsReveal>
        </> : null}
      </span>
      {!summary && value ? <span className="settings-disclosure-value" id={valueId}>{value}</span> : null}
      {isProvider ? <NextIcon className="summary-chevron" size={14} /> : null}
    </Button>
    <SettingsReveal id={contentId} open={open} keepMounted={keepMounted}><div className="settings-disclosure-body">{children}</div></SettingsReveal>
  </div>;
}

/** Accordion headers share arrow-key focus without changing the expanded item. */
export function SettingsAccordion({ children, className, label }: { children: ReactNode; className?: string; label: string }) {
  return <div className={className} role="group" aria-label={label} onKeyDown={event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
    const buttons = [...event.currentTarget.querySelectorAll<HTMLButtonElement>(".settings-disclosure-trigger:not(:disabled)")];
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    if (index < 0) return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? buttons.length - 1
      : (index + (event.key === "ArrowDown" ? 1 : -1) + buttons.length) % buttons.length;
    buttons[next]?.focus();
  }}>{children}</div>;
}
