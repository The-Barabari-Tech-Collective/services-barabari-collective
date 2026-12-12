import { createElement } from "react";
import { serviceIconNodes } from "./icon-data";

/**
 * SVG icons instead of the old Unicode symbols, which rendered as empty boxes
 * on devices without the right font. Plain SVG from local data: no client
 * JavaScript, and it also works inside generated preview images.
 */
export function ServiceIcon({
  slug,
  size = 18,
  color = "currentColor",
}: {
  slug: string;
  size?: number;
  color?: string;
}) {
  const nodes = serviceIconNodes[slug] ?? serviceIconNodes["web-development"]!;
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={2.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {nodes.map(([tag, attrs], i) =>
        createElement(tag, { key: i, ...attrs, ...(attrs.fill === "currentColor" ? { fill: color } : {}) }),
      )}
    </svg>
  );
}
