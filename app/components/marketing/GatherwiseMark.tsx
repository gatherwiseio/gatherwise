// The Gatherwise favicon mark (public/favicon.png: a serif G between two open
// brackets) as an SVG that takes the text colour, for app-icon tiles on
// product mocks, cropped to the mark so it fills a small tile. The G is set
// in the heading face, as in the favicon. `size` is the height.
export function GatherwiseMark({ size = 24 }: { size?: number }) {
  return (
    <svg viewBox="146 50 220 412" width={(size * 220) / 412} height={size} aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="18" strokeLinecap="square">
        <path d="M193 166V71h126v95" />
        <path d="M193 346v95h126v-95" />
      </g>
      <text
        x="256"
        y="329"
        textAnchor="middle"
        fill="currentColor"
        style={{ fontFamily: "var(--gw-font-heading)", fontSize: 200 }}
      >
        G
      </text>
    </svg>
  );
}
