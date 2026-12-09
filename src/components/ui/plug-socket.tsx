"use client";

import type { ComponentProps, CSSProperties } from "react";
import * as Hairline from "@lucasmarkes/hairline/react";

/**
 * The Plug figure from Hairline, with its palette mapped to shadcn theme tokens.
 * A caller-provided style overrides the mapped tokens.
 */
const tokens = {
  "--hairline-plate": "var(--background)",
  "--hairline-hi": "var(--foreground)",
  "--hairline-edge": "var(--muted-foreground)",
  "--hairline-mid":
    "color-mix(in oklab, var(--muted-foreground) 55%, var(--background))",
  "--hairline-lo": "var(--border)",
} as CSSProperties;

export default function PlugSocket({
  style,
  ...props
}: ComponentProps<typeof Hairline.Plug>) {
  return <Hairline.Plug style={{ ...tokens, ...style }} {...props} />;
}
