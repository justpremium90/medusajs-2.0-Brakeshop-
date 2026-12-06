export default function LinkArrow({
  diagonal = false,
}: {
  diagonal?: boolean
}) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0 rtl:-scale-x-100"
    >
      <path
        d={
          diagonal
            ? "M4 12 12 4M6 4h6v6"
            : "M2.5 8h10.75M9 3.75 13.25 8 9 12.25"
        }
      />
    </svg>
  )
}
