/** The logomark (public/RM-logo.svg) in the theme's colours. Its animated form is the page loader in index.html. */
export function BrandMark() {
  return (
    <svg aria-hidden="true" className="brand-mark" viewBox="0 0 64 64">
      {[39, 27, 15].map((y) => (
        <g key={y}>
          <path className="brand-mark-side" d={`M7 ${y}v6.5l25 13 25-13V${y}Z`} />
          <path className="brand-mark-top" d={`M32 ${y - 13} 57 ${y} 32 ${y + 13} 7 ${y}Z`} />
        </g>
      ))}
      <path className="brand-mark-ribbon" d="M40.5 6.4 50 11.4 25 24.4V60.9L20.25 53.5 15.5 55.9V19.4Z" />
    </svg>
  );
}
