// The drawings of the three steps, in the isometric greys of the logo with one blue. Colours are in landing.css.

/** A slab of the logo: the middle of its top face, half its width and depth, and how thick it is. */
function Slab({ x, y, w, t, accent }: { x: number; y: number; w: number; t: number; accent?: boolean }) {
  const h = w / 2;
  return (
    <g className={accent ? "slab accent" : "slab"}>
      <path className="left" d={`M${x - w} ${y}L${x} ${y + h}v${t}L${x - w} ${y + t}Z`} />
      <path className="right" d={`M${x} ${y + h}L${x + w} ${y}v${t}L${x} ${y + h + t}Z`} />
      <path className="top" d={`M${x} ${y - h}L${x + w} ${y}L${x} ${y + h}L${x - w} ${y}Z`} />
    </g>
  );
}

export function InstallArt() {
  return (
    <svg className="art" viewBox="0 -14 320 248" aria-hidden="true">
      <g data-drift="0.06">
      <Slab x={160} y={146} w={116} t={12} />
      <Slab x={160} y={130} w={66} t={12} />
      <path className="trail" d="M122 30v62M198 30v62M104 56v34M216 56v34" />
      <g className="float">
        <path className="accent-fill" d="M146 18h28v54h22l-36 40-36-40h22Z" />
      </g>
      </g>
    </svg>
  );
}

export function AddArt() {
  return (
    <svg className="art" viewBox="0 -14 320 248" aria-hidden="true">
      <g data-drift="0.06">
      <Slab x={160} y={172} w={72} t={10} />
      <Slab x={160} y={154} w={72} t={10} />
      <Slab x={160} y={136} w={72} t={10} accent />
      <path className="trail" d="M64 92C64 122 96 118 128 122M160 82v20M256 92c0 30-32 26-64 30" />

      <g transform="rotate(-10 64 52)">
        <rect className="card" x="30" y="14" width="68" height="80" rx="8" />
        <path className="glyph" d="M55 42 43 54l12 12M73 42l12 12-12 12" />
      </g>
      <g>
        <rect className="card" x="126" y="4" width="68" height="80" rx="8" />
        <path className="rule" d="M138 22h30M138 36h44M138 48h44M138 60h26" />
        <path className="mark" d="M138 36h30" />
      </g>
      <g transform="rotate(10 256 52)">
        <rect className="card" x="222" y="14" width="68" height="80" rx="8" />
        <path className="glyph" d="M244 38v32M244 58c0-12 24-4 24-18" />
        <circle className="dot" cx="244" cy="36" r="5" />
        <circle className="dot" cx="244" cy="72" r="5" />
        <circle className="dot" cx="268" cy="38" r="5" />
      </g>
      </g>
    </svg>
  );
}

export function AskArt() {
  return (
    <svg className="art" viewBox="0 -14 320 248" aria-hidden="true">
      <g data-drift="0.06">
      {/* the question */}
      <rect className="card" x="14" y="16" width="214" height="46" rx="23" />
      <circle className="glyph" cx="40" cy="38" r="8" />
      <path className="glyph" d="m46 44 7 7" />
      <path className="rule" d="M66 39h132" />

      {/* the answer, with its two citations */}
      <rect className="card" x="14" y="82" width="172" height="122" rx="12" />
      <path className="rule" d="M32 108h132M32 126h116M32 144h132M32 162h70" />
      <rect className="accent-fill" x="32" y="176" width="26" height="16" rx="4" />
      <rect className="accent-fill" x="64" y="176" width="26" height="16" rx="4" />
      <path className="digit" d="M42.5 182l3-2.500v9M75 181c1-2 6-1 4 2l-5 5h6" />

      {/* the file it cites */}
      <path className="card" d="M216 82h62l28 28v86a8 8 0 0 1-8 8h-82a8 8 0 0 1-8-8V90a8 8 0 0 1 8-8Z" />
      <path className="card" d="M278 82v20a8 8 0 0 0 8 8h20" />
      <path className="rule" d="M224 112h38M224 128h66M224 176h66M224 188h44" />
      <rect className="highlight" x="218" y="138" width="78" height="28" rx="4" />
      <path className="rule" d="M224 146h60M224 158h50" />
      <path className="link" d="M90 184C150 196 176 152 218 152" />
      <circle className="accent-fill" cx="218" cy="152" r="4" />
      </g>
    </svg>
  );
}
