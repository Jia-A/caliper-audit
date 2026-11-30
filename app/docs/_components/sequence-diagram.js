// "What the browser sees, and what this adds" (caliper-timings overview): the README's Mermaid
// sequence diagram, drawn by hand as inline SVG. Same participants, messages and order; the
// shaded part is what caliper-timings marks. Server-rendered, no browser code. Colours are
// theme.css variables (classes in docs.css), so it follows the dark/light toggle.

const LANES = [
  { id: "B", label: "Browser", x: 80 },
  { id: "S", label: "Your server", x: 260 },
  { id: "D", label: "Database", x: 450 },
  { id: "M", label: "Model", x: 630 },
];
const X = Object.fromEntries(LANES.map((l) => [l.id, l.x]));

// [from, to, label, dashed (a reply), y]
const MESSAGES = [
  ["B", "S", "request (the click)", false, 104],
  ["S", "D", "query (dbStart)", false, 214],
  ["D", "S", "rows (dbEnd)", true, 262],
  ["S", "M", "model call (modelCallSent)", false, 310],
  ["M", "S", "first chunk (modelFirstChunk)", true, 358],
  ["S", "B", "first bytes sent (firstChunk)", true, 430],
];

const NOTE = "The browser can't see this part. caliper-timings marks it.";
const WIDTH = 720;
const HEIGHT = 470;
const HEAD_Y = 16;
const HEAD_H = 36;

const LABEL =
  "Sequence diagram. The browser sends the request (the click) to your server. " +
  "Then, in a shaded part the browser can't see and caliper-timings marks: your server sends a query to the database (dbStart), " +
  "the database returns rows (dbEnd), your server makes the model call (modelCallSent), and the model returns its first chunk (modelFirstChunk). " +
  "Finally your server sends the first bytes to the browser (firstChunk).";

export default function SequenceDiagram() {
  return (
    <figure className="seq">
      <div className="seq-scroll" tabIndex={0} role="group" aria-label="Sequence diagram, scrolls sideways on narrow screens">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          role="img"
          aria-label={LABEL}
          xmlns="http://www.w3.org/2000/svg"
        >
          <title>What the browser sees, and what caliper-timings adds</title>
          <defs>
            <marker id="seq-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M0 0 L10 5 L0 10 z" className="seq-head" />
            </marker>
          </defs>

          {/* the part the browser can't see: over Your server, Database and Model */}
          <rect className="seq-hidden" x={X.S - 70} y={136} width={X.M - X.S + 140} height={244} rx="8" />

          {LANES.map((l) => (
            <g key={l.id}>
              <line className="seq-life" x1={l.x} y1={HEAD_Y + HEAD_H} x2={l.x} y2={HEIGHT - 12} />
              <rect className="seq-box" x={l.x - 62} y={HEAD_Y} width="124" height={HEAD_H} rx="8" />
              <text className="seq-name" x={l.x} y={HEAD_Y + HEAD_H / 2} dominantBaseline="central" textAnchor="middle">{l.label}</text>
            </g>
          ))}

          <rect className="seq-note" x={X.S - 56} y={148} width={X.M - X.S + 112} height={36} rx="6" />
          <text className="seq-note-text" x={(X.S + X.M) / 2} y={166} dominantBaseline="central" textAnchor="middle">{NOTE}</text>

          {MESSAGES.map(([from, to, label, dashed, y]) => {
            const x1 = X[from];
            const x2 = X[to];
            const dir = Math.sign(x2 - x1);
            return (
              <g key={label}>
                <line
                  className={dashed ? "seq-msg seq-reply" : "seq-msg"}
                  x1={x1 + dir * 2}
                  y1={y}
                  x2={x2 - dir * 3}
                  y2={y}
                  markerEnd="url(#seq-arrow)"
                />
                <text className="seq-label" x={(x1 + x2) / 2} y={y - 9} textAnchor="middle">{label}</text>
              </g>
            );
          })}
        </svg>
      </div>
    </figure>
  );
}
