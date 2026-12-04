"use client";

import { Stack, Monitor, TerminalWindow } from "phosphor-react";

const icons = [Stack, Monitor, TerminalWindow];

export default function FocusIcon({ index }) {
  const Icon = icons[index];

  return (
    Icon && <Icon size={20} weight="regular" className="text-neutral-200" />
  );
}
