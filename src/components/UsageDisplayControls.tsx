import { accountWindowLabel } from "../accountPrefs";
import { Fragment } from "react";
import { compactLimitLabel, limitGroups } from "../accountLimitGroups";
import { SelectableBadge } from "./ui/badge";
import { ToggleGroup } from "./ui/toggle-group";
import codexMark from "../../src-tauri/icons/provider-codex.png";
import claudeMark from "../../src-tauri/icons/provider-claude.png";
import antigravityMark from "../../src-tauri/icons/provider-antigravity.png";

export const PROVIDER_MARKS = { codex: codexMark, claude: claudeMark, antigravity: antigravityMark };

/** Keep named model variants; generic Gemini needs only its period visually. */
export function LimitBadgeLabel({ model, period }: { model: string; period: string }) {
  return <>{model && model !== "Gemini" ? <span className="limit-badge-model">{model}</span> : null}<span className="limit-badge-period">{period}</span></>;
}

/** Shared labels and layout for usage limit choices. */
export function UsageLimitChoices({ provider, windows, selected, disabled, accessibleName, optionName, onCheckedChange }: {
  provider: string; windows: string[]; selected: readonly string[]; disabled: boolean;
  accessibleName: string; optionName: (label: string) => string;
  onCheckedChange: (key: string, checked: boolean) => void;
}) {
  const choices = limitGroups(provider, windows).flatMap(({ model, options }) => options.map(({ key, label }) => ({
    key, model, period: compactLimitLabel(label),
  })));
  return <ToggleGroup type="multiple" className="menubar-limit-options" aria-label={accessibleName} value={[...selected]} disabled={disabled}
    onValueChange={values => {
      if (disabled) return;
      const changed = choices.find(({ key }) => values.includes(key) !== selected.includes(key));
      if (changed) onCheckedChange(changed.key, values.includes(changed.key));
    }}>
    {choices.map(({ key, model, period }, index) => <Fragment key={key}>
      {model === "Claude & GPT" && index > 0 && choices[index - 1].model !== model ? <span className="limit-row-break" aria-hidden="true" /> : null}
      <SelectableBadge value={key} aria-label={optionName(accountWindowLabel(key))}><LimitBadgeLabel model={model} period={period} /></SelectableBadge>
    </Fragment>)}
  </ToggleGroup>;
}
