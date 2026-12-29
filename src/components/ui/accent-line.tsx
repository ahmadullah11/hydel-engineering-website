/** Four-segment brand line: green, light blue, blue, navy. */
export function AccentLine({
  onDark = false,
  onBlue = false,
  className = "",
}: {
  onDark?: boolean;
  /** On the blue banner the blue segment would vanish, so navy takes its place. */
  onBlue?: boolean;
  className?: string;
}) {
  return (
    <span aria-hidden="true" className={`flex h-1 w-40 -skew-x-[30deg] gap-1 ${className}`}>
      <span className={`flex-1 ${onBlue ? "bg-[#7fd08e]" : onDark ? "bg-[#3f9a50]" : "bg-green"}`} />
      <span className={`flex-1 ${onBlue ? "bg-[#a9cdf0]" : "bg-sky"}`} />
      <span className={`flex-1 ${onBlue ? "bg-navy" : "bg-blue"}`} />
      <span className={`flex-1 ${onDark ? "bg-white" : "bg-navy"}`} />
    </span>
  );
}
