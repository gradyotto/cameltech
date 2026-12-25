import type { JourneyPath } from '@/lib/services';
// Hand-drawn pillar artwork; complexity grows from Explore to Build. Motion lives in styles.css.
export function PillarArt({ path }: { path: JourneyPath }) {
  if (path === 'curious') return <svg className="ct-pillar-art" viewBox="0 0 132 92" aria-hidden="true">
    <path className="pa-spark" d="M66 4v9"/><path className="pa-spark" d="M30 18l7 6"/><path className="pa-spark" d="M102 18l-7 6"/><path className="pa-spark" d="M20 46h9"/><path className="pa-spark" d="M112 46h-9"/>
    <path className="pa-soft pa-bulb" d="M66 20a23 23 0 0 0-13 42c3 2 4 5 4 8h18c0-3 1-6 4-8a23 23 0 0 0-13-42z"/>
    <path className="pa-line" d="M59 46l7 8 7-8M66 54v16"/>
    <path className="pa-line" d="M57 76h18M60 82h12"/>
    <circle className="pa-blue" cx="59" cy="46" r="2.5"/><circle className="pa-blue" cx="73" cy="46" r="2.5"/>
  </svg>;
  if (path === 'daily') return <svg className="ct-pillar-art" viewBox="0 0 132 92" aria-hidden="true">
    <path className="pa-line" d="M38 46h14M80 46h14" strokeDasharray="1 5"/>
    <rect className="pa-soft" x="8" y="31" width="30" height="30" rx="8"/>
    <rect className="pa-soft" x="51" y="31" width="30" height="30" rx="8"/>
    <rect className="pa-soft" x="94" y="31" width="30" height="30" rx="8"/>
    <path className="pa-line" d="M15 41l8 6 8-6M15 41h16v12H15z"/>
    <path className="pa-line" d="M59 40h14M59 46h14M59 52h8"/>
    <path className="pa-line" d="M102 53v-6M109 53V40M116 53v-9"/>
    <circle className="pa-blue pa-dot" cx="45" cy="46" r="3.5"/><circle className="pa-blue pa-dot" cx="87" cy="46" r="3.5"/>
    <g className="pa-done"><circle className="pa-warm" cx="121" cy="30" r="9"/><path className="pa-line" d="M117 30l3 3 5-6"/></g>
  </svg>;
  return <svg className="ct-pillar-art" viewBox="0 0 132 92" aria-hidden="true">
    <path className="pa-line" d="M18 16l22 14M114 16L92 30M18 78l22-14M114 78L92 64" strokeDasharray="1 5"/>
    <rect className="pa-soft" x="36" y="22" width="60" height="48" rx="8"/>
    <path className="pa-line" d="M36 34h60"/>
    <circle className="pa-blue" cx="44" cy="28" r="2"/><circle className="pa-blue" cx="51" cy="28" r="2"/>
    <rect className="pa-blue pa-bar" x="46" y="50" width="8" height="12" rx="2"/><rect className="pa-blue pa-bar" x="59" y="43" width="8" height="19" rx="2"/><rect className="pa-blue pa-bar" x="72" y="47" width="8" height="15" rx="2"/>
    <path className="pa-line" d="M85 42v20"/>
    <circle className="pa-soft pa-node" cx="14" cy="14" r="8"/><circle className="pa-soft pa-node" cx="118" cy="14" r="8"/><circle className="pa-soft pa-node" cx="118" cy="78" r="8"/><circle className="pa-soft pa-node" cx="14" cy="78" r="8"/>
    <rect className="pa-soft" x="2" y="40" width="14" height="14" rx="4"/><rect className="pa-soft" x="116" y="40" width="14" height="14" rx="4"/>
    <path className="pa-line" d="M16 47h20M96 47h20" strokeDasharray="1 5"/>
  </svg>;
}
