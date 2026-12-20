/** Links and actions point northeast. Only carousel controls indicate direction. */
export function Arrow({
  size = "sm",
  direction,
  className = "",
}: {
  size?: "sm" | "lg";
  direction?: "left" | "right";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`site-arrow ${className}`.trim()}
      data-size={size}
      data-direction={direction}
    >
      {direction === "left" ? "←" : direction === "right" ? "→" : "↗"}
    </span>
  );
}
