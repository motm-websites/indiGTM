"use client";

import { FocusEvent, KeyboardEvent, MouseEvent, useId, useState } from "react";

/** Hover, click and keyboard behaviour shared by the desktop navbar dropdowns. */
export function useDropdown() {
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return {
    open,
    wrapperProps: {
      onMouseEnter: () => setOpen(true),
      onMouseLeave: () => setOpen(false),
      onBlur: (e: FocusEvent<HTMLDivElement>) => {
        // No relatedTarget means a click on empty space, not a move to another element.
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      },
      onKeyDown: (e: KeyboardEvent<HTMLDivElement>) => {
        if (e.key !== "Escape" || !open) return;
        setOpen(false);
        e.currentTarget.querySelector("button")?.focus();
      },
    },
    buttonProps: {
      type: "button" as const,
      "aria-expanded": open,
      "aria-controls": panelId,
      // detail is 0 for Enter/Space. A mouse click must not toggle: hover has already opened the panel.
      onClick: (e: MouseEvent) => setOpen(e.detail === 0 ? !open : true),
    },
    panelProps: {
      id: panelId,
      // Following a link by keyboard has no mouseleave to close the panel.
      onClick: (e: MouseEvent) => {
        if (e.detail === 0) setOpen(false);
      },
    },
  };
}
