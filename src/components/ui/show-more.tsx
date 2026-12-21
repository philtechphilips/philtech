"use client";

import { Children, isValidElement, useId, useState, type ReactNode } from "react";
import { ActionButton } from "./button";

/**
 * A grid that shows its first `initial` items and the rest on request. Every
 * item stays in the HTML (hidden with CSS), so search engines still see them.
 */
export function ShowMore({
  initial,
  moreLabel,
  className,
  children,
}: {
  initial: number;
  moreLabel: string;
  className?: string;
  children: ReactNode;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  const canToggle = items.length > initial;

  return (
    <>
      <div id={id} className={className}>
        {items.map((item, i) => (
          <div key={isValidElement(item) ? item.key : i} hidden={!open && i >= initial}>
            {item}
          </div>
        ))}
      </div>
      {canToggle && (
        <div className="mt-14 flex justify-center">
          <ActionButton kind="dark" aria-controls={id} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? "Show fewer" : moreLabel}
          </ActionButton>
        </div>
      )}
    </>
  );
}
