import type { ReactNode } from "react";

/** Static settings group using the shared inset material and compact icon rail. */
export function SettingsCard({ label, icon, children }: { label: string; icon?: ReactNode; children: ReactNode }) {
  return <div className="ui-settings-card" role="group" aria-label={label}>
    {icon ? <div className="ui-settings-card-icon">{icon}</div> : null}
    <div className="ui-settings-card-body">{children}</div>
  </div>;
}
