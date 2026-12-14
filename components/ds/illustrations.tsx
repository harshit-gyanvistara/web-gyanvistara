// Original line illustrations. Pure SVG, coloured by --ds-* tokens, animated in illustrations.css.
// The resting state of every element is the finished picture, so it still reads with motion off.
import type { CSSProperties, ReactNode } from "react";

const at = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

function Art({ w, h, label, children }: { w: number; h: number; label: string; children: ReactNode }) {
  return <svg className="ds-art" viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>;
}

/** Hero: one sentence goes in, a draft builds itself. */
export function DraftScene() {
  const lines: [number, number, number][] = [[170, 250, 2.2], [198, 290, 2.5], [226, 215, 2.8], [290, 270, 3.4], [318, 235, 3.7], [346, 280, 4.0]];
  return (
    <Art w={520} h={480} label="A teacher types one sentence and a lesson plan appears, with an answer key and three worksheet levels">
      {/* prompt */}
      <rect className="a-panel" x="20" y="16" width="480" height="60" rx="30" />
      <circle className="a-accent-fill" cx="52" cy="46" r="6" />
      <text className="a-text a-type" x="74" y="52">Class 7 lesson on photosynthesis</text>
      <circle className="a-solid" cx="468" cy="46" r="18" />
      <path className="a-onsolid" d="M468 54V39M461 45l7-7 7 7" />
      <path className="a-flow" d="M260 76v32" />

      {/* page */}
      <rect className="a-panel" x="70" y="108" width="360" height="356" rx="12" />
      <text className="a-title a-pop" style={at(1.8)} x="96" y="146">Lesson plan</text>
      {lines.map(([y, width, d]) => <rect key={y} className="a-bar a-grow" style={at(d)} x="110" y={y} width={width} height="8" rx="4" />)}
      {[174, 202, 230].map((y, i) => <circle key={y} className="a-info-fill a-pop" style={at(2.2 + i * .3)} cx="99" cy={y} r="3" />)}
      <text className="a-small a-pop" style={at(3.2)} x="96" y="272">Activity</text>
      {[294, 322, 350].map((y, i) => <circle key={y} className="a-info-fill a-pop" style={at(3.4 + i * .3)} cx="99" cy={y} r="3" />)}

      {/* leaf */}
      <g className="a-pop" style={at(4.3)}>
        <path className="a-ok" d="M108 440c-6-34 16-56 62-54 2 40-24 60-62 54z" />
        <path className="a-ok a-draw" style={at(4.5)} pathLength={1} d="M100 450c18-22 34-38 56-52M122 426l-2-18M136 414l18 2" />
      </g>

      {/* floating results */}
      <g className="a-float">
        <g className="a-pop" style={at(4.8)}>
          <rect className="a-chip" x="348" y="128" width="156" height="44" rx="22" />
          <circle className="a-ok-fill" cx="372" cy="150" r="9" />
          <path className="a-onsolid" d="M368 150l3 3 6-6" />
          <text className="a-small a-strong" x="390" y="155">Answer key</text>
        </g>
      </g>
      <g className="a-float a-late">
        <g className="a-pop" style={at(5.3)}>
          <rect className="a-chip" x="338" y="386" width="166" height="54" rx="12" />
          {[0, 1, 2].map((i) => <rect key={i} className="a-accent-fill" x={356 + i * 12} y={420 - i * 7} width="7" height={8 + i * 7} rx="2" />)}
          <text className="a-small a-strong" x="398" y="418">3 levels</text>
        </g>
      </g>
    </Art>
  );
}

export function BoardsArt() {
  return (
    <Art w={320} h={150} label="Books for different school boards">
      {([["CBSE", 40, 104, 190], ["ICSE", 58, 74, 176], ["State board", 46, 44, 200]] as const).map(([name, x, y, w], i) => (
        <g key={name} className="a-drop" style={at(i * .25)}>
          <rect className="a-panel" x={x} y={y} width={w} height="28" rx="6" />
          <path className={i === 2 ? "a-accent" : "a-line"} d={`M${x + 18} ${y}v28`} />
          <text className="a-small" x={x + 32} y={y + 19}>{name}</text>
        </g>
      ))}
      <path className="a-line" d="M20 134h280" />
      <path className="a-ok a-draw" style={at(.9)} pathLength={1} d="M262 56l9 9 18-20" />
    </Art>
  );
}

export function ReviewArt() {
  return (
    <Art w={320} h={150} label="A pencil editing a draft before it is approved">
      <rect className="a-panel" x="64" y="14" width="150" height="122" rx="10" />
      {[38, 58, 98, 114].map((y, i) => <rect key={y} className="a-bar" x="84" y={y} width={[104, 84, 96, 60][i]} height="6" rx="3" />)}
      <rect className="a-accent-fill a-grow" style={at(.6)} x="84" y="78" width="92" height="6" rx="3" />
      <g className="a-write">
        <path className="a-chip" d="M180 76l52-52 16 16-52 52-22 6z" />
        <path className="a-line" d="M220 36l16 16M180 76l16 16" />
      </g>
      <g className="a-pop" style={at(2.4)}>
        <circle className="a-ok-fill" cx="236" cy="112" r="18" />
        <path className="a-onsolid" d="M228 112l6 6 11-12" />
      </g>
    </Art>
  );
}

export function WorkspaceArt() {
  const cells = Array.from({ length: 15 }, (_, i) => i);
  const marked: Record<number, string> = { 2: "a-info-fill", 6: "a-accent-fill", 8: "a-ok-fill", 13: "a-info-fill" };
  return (
    <Art w={320} h={150} label="A calendar with tasks and staff together">
      <rect className="a-panel" x="56" y="12" width="208" height="126" rx="10" />
      <path className="a-line" d="M56 40h208" />
      <rect className="a-bar" x="72" y="23" width="62" height="6" rx="3" />
      {[214, 228, 242].map((x, i) => <circle key={x} className={["a-info-fill", "a-accent-fill", "a-ok-fill"][i]} cx={x} cy="26" r="5" />)}
      {cells.map((i) => {
        const x = 70 + (i % 5) * 37, y = 50 + Math.floor(i / 5) * 28;
        return marked[i]
          ? <rect key={i} className={`${marked[i]} a-pop`} style={at(.3 + i * .12)} x={x} y={y} width="30" height="20" rx="5" />
          : <rect key={i} className="a-cell" x={x} y={y} width="30" height="20" rx="5" />;
      })}
    </Art>
  );
}

/** Closing picture: the evening is free. */
export function EveningScene() {
  return (
    <Art w={440} h={300} label="A quiet evening: moon in the window, a warm cup, a closed notebook">
      <rect className="a-panel" x="120" y="16" width="200" height="190" rx="100" />
      <path className="a-line" d="M220 16v190M120 122h200" />
      <path className="a-accent-fill a-rise" d="M282 56a26 26 0 1 0 12 40 21 21 0 0 1-12-40z" />
      {[[158, 62, 0], [188, 92, .8], [254, 150, 1.6], [160, 160, 2.2]].map(([x, y, d]) => <circle key={x + y} className="a-star" style={at(d)} cx={x} cy={y} r="2.5" />)}
      <path className="a-line" d="M20 252h400" />
      <path className="a-chip" d="M86 206h58v26a20 20 0 0 1-20 20h-18a20 20 0 0 1-20-20z" />
      <path className="a-line" d="M144 214h6a12 12 0 0 1 0 24h-8" />
      {[102, 118, 132].map((x, i) => <path key={x} className="a-steam" style={at(i * .7)} d={`M${x} 196c-8-10 8-16 0-28`} />)}
      <rect className="a-chip" x="252" y="232" width="124" height="20" rx="4" />
      <rect className="a-chip" x="262" y="214" width="108" height="18" rx="4" />
      <path className="a-accent" d="M346 214v30l6-6 6 6v-30" />
    </Art>
  );
}
