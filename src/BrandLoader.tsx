// The app's full-page loader (apps/desktop/src/components/BrandLoader.tsx in RepoMemo): the logo builds itself.
/** The logo (public/RM-logofull.svg), in the theme's colours; with reduced motion it is the finished mark. */
export function BrandLoader() {
  return (
    <svg aria-hidden="true" className="brand-loader" height={88} viewBox="0 0 64 64" width={88} xmlns="http://www.w3.org/2000/svg">
      {[39, 27, 15].map((y) => (
        <g className="brand-loader-slab" key={y}>
          <path className="brand-loader-side" d={`M7 ${y}v6.5l25 13 25-13V${y}Z`} />
          <path className="brand-loader-top" d={`M32 ${y - 13} 57 ${y} 32 ${y + 13} 7 ${y}Z`} />
        </g>
      ))}
      <path className="brand-loader-ribbon" d="M40.5 6.4 50 11.4 25 24.4V60.9L20.25 53.5 15.5 55.9V19.4Z" />
    </svg>
  );
}
