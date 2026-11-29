import type { ComponentProps } from "react";
import { cn } from "../../lib/utils";

function Skeleton({ className, shimmer = false, ...props }: ComponentProps<"span"> & { shimmer?: boolean }) {
  return (
    <span
      data-slot="skeleton"
      className={cn("ui-skeleton", shimmer && "ui-skeleton-shimmer", className)}
      aria-hidden="true"
      {...props}
    />
  );
}

function SkeletonText({ width }: { width: string }) {
  return <Skeleton className="ui-skeleton-text" style={{ width }} />;
}

export { Skeleton, SkeletonText };
