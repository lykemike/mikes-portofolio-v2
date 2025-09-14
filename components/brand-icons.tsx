import type { Skill } from "@/types";

export function BrandIcon({
  icon,
  color,
  className = "inline-block w-5 h-5",
}: {
  icon: Skill["icon"];
  color?: string;
  className?: string;
}) {
  const svg = icon.svg.includes("fill=")
    ? icon.svg
    : icon.svg.replace("<svg", '<svg fill="currentColor"');

  return (
    <span
      className={className}
      aria-label={icon.title}
      role="img"
      style={{ color: color ?? `#${icon.hex}` }}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
