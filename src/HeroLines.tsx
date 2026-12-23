// The abstract lines behind the hero: two ribbons of curves that fan out and twist through each other.
// Each line is its neighbour with the control points moved a little, which is what makes the twist.
const RIBBONS = [
  Array.from({ length: 22 }, (_, i) => `M-40 ${90 + i * 13}C260 ${-90 + i * 30} 500 ${540 - i * 15} 790 ${280 + i * 5}S1260 ${-40 + i * 25} 1480 ${150 + i * 11}`),
  Array.from({ length: 18 }, (_, i) => `M-40 ${640 - i * 9}C330 ${800 - i * 31} 650 ${250 + i * 17} 960 ${520 - i * 8}S1330 ${760 - i * 27} 1480 ${470 - i * 9}`),
];

export function HeroLines() {
  return (
    <div className="hero-lines" aria-hidden="true">
      <svg viewBox="0 0 1440 800" preserveAspectRatio="none" fill="none">
        {RIBBONS.flat().map((path) => (
          <path key={path} d={path} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
    </div>
  );
}
