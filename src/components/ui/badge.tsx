import type { ComponentProps } from "react";
import { ToggleGroupItem } from "./toggle-group";
import { cn } from "../../lib/utils";

/** Neutral, non-interactive metadata using the shared inset palette. */
export function Badge({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("ui-badge", className)} {...props} />;
}

/** Multi-select badge owned by the shared Radix ToggleGroup. */
export function SelectableBadge({ className, children, ...props }: ComponentProps<typeof ToggleGroupItem>) {
  return <ToggleGroupItem className={cn("ui-selectable-badge", className)} {...props}><Badge className="ui-selectable-badge-face">{children}</Badge></ToggleGroupItem>;
}
