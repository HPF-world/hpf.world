import { useEffect, useRef } from "react";
import "./PrimaryCycle.css";

const names = ["Repeat", "Observe", "Understand", "Think", "Decide", "Perform", "Experience"];
const colors = ["violet", "indigo", "blue", "green", "yellow", "orange", "red"];

export default function PrimaryCycle() {
  // Refs replace document.getElementById / querySelector
  const ringRef = useRef(null);
  const outers = useRef([]); // outer <g> for each box (position)
  const inners = useRef([]); // inner <g> for each box (opacity + scale)

  useEffect(() => {
    const CX = 480,
      CY = 300,
      R = 300,
      N = 7,
      ST = (2 * Math.PI) / N,
      A0 = -Math.PI / 2;

    const S0 = 1.6,
      STEP = 1.5,
      GL = 10.9,
      C1 = 14,
      CS = 1.1,
      DUR = 21,
      SKIP = 1.1;
    let intro = true;

    const clamp = (v) => Math.max(0, Math.min(1, v));
    const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
    const emerge = (n) => S0 + (n - 1) * STEP;
    const pt = (t) => [CX - R * Math.cos(t), CY + R * Math.sin(t)];

    const ring = ringRef.current;

    function setBox(k, idx, o, scale) {
      const p = pt(A0 + idx * ST);
      outers.current[k].setAttribute("transform", "translate(" + p[0] + " " + p[1] + ")");
      inners.current[k].style.opacity = o;
      inners.current[k].setAttribute("transform", "scale(" + scale + ")");
    }

    function render(t) {
      ring.style.opacity = intro ? ease(clamp(t / 1.2)) : 1;
      const p0 = intro ? ease(clamp((t - 0.8) / 1)) : 1;
      setBox(0, 0, p0, 0.92 + 0.08 * p0);

      for (let k = 1; k < N; k++) {
        // build-up: every new domain emerges from Repeat and the earlier ones shift one slot along
        let steps = 0,
          coll = 0;
        for (let n = k; n < N; n++) steps += ease(clamp((t - emerge(n) - 0.3) / 1.2));
        // collapse: Observe enters Repeat, everyone shifts one slot toward it, then the next enters...
        for (let j = 1; j <= k; j++) coll += ease(clamp((t - C1 - (j - 1) * CS) / 1.2));
        const own = ease(clamp((t - emerge(k) - 0.3) / 1.2));
        const pr = ease(clamp((t - C1 - (k - 1) * CS) / 1.2));
        const o = clamp((t - emerge(k) - 0.3) / 0.4) * (1 - clamp((pr - 0.65) / 0.35));
        const scale = (0.92 + 0.08 * own) * (1 - 0.12 * pr);
        setBox(k, -steps - coll, o, scale);
      }

      for (let k = 0; k <= N; k++) {
        const d = (t - GL - k * 0.26) / 0.8;
        const w = d > 0 && d < 1 ? Math.sin(d * Math.PI) : 0;
        const e = inners.current[k % N].firstChild;
        if (k < N) e.style.filter = "";
        if (w > 0) e.style.filter = "drop-shadow(0 0 " + 16 * w + "px var(--glow))";
      }

      for (let j = 1; j < N; j++) {
        const d2 = (t - C1 - (j - 1) * CS - 0.7) / 0.6;
        if (d2 > 0 && d2 < 1) {
          inners.current[0].firstChild.style.filter =
            "drop-shadow(0 0 " + 12 * Math.sin(d2 * Math.PI) + "px var(--glow))";
        }
      }
    }

    let t = 0,
      last = null,
      raf = 0;

    function frame(now) {
      if (last !== null) t += (now - last) / 1000;
      if (t >= DUR) {
        t = SKIP;
        intro = false;
      }
      last = now;
      render(t);
      raf = requestAnimationFrame(frame);
    }

    render(0); // avoid a flash of boxes at the origin before the first frame
    raf = requestAnimationFrame(frame);

    // cleanup when the component unmounts
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="hpf-cycle">
      <div className="stage">
        <svg
          id="hpf"
          viewBox="0 0 960 580"
          role="img"
          aria-label="Human Purpose Framework cycle: Repeat, Observe, Understand, Think, Decide, Perform, Experience, and back to Repeat"
        >
          <defs>
            <marker id="mg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path className="mk-g" d="M0 1L10 5L0 9z" />
            </marker>
            <marker id="my" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path className="mk-y" d="M0 1L10 5L0 9z" />
            </marker>
          </defs>
          <circle className="ring" ref={ringRef} cx="480" cy="300" r="180" />
          <circle className="core" cx="480" cy="300" r="120" />
          <text className="human" x="480" y="258" textAnchor="middle">
            HUMAN
          </text>
          <text className="purpose" x="480" y="306" textAnchor="middle">
            Purpose
          </text>
          <text className="ctx" x="480" y="344" textAnchor="middle">
            in context
          </text>

          <g id="boxes">
            {names.map((name, i) => (
              <g
                key={name}
                className={`box ${colors[i]}${i === 0 ? " strong" : ""}`}
                ref={(el) => (outers.current[i] = el)}
              >
                <g className="inner" ref={(el) => (inners.current[i] = el)}>
                  <rect x={-92} y={-34} width={184} height={68} rx={18} />
                  <text x={0} y={1}>
                    {name}
                  </text>
                </g>
              </g>
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}