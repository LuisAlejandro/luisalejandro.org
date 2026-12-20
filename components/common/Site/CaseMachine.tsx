import type { ReactNode } from "react";
import styles from "./CaseMachine.module.css";

export const steel = ["#fffef8", "#dbdbd3", "#aaa9a1"];
export const graphite = ["#686864", "#393936", "#20201e"];
export const red = ["#ff6875", "#d61f3a", "#9d142a"];

// Fixed axonometric camera. Each part uses the same three projected axes.
export function at(x: number, y: number, z: number) {
  return `translate(${x - y * 0.6} ${x / 4 + (y * 5) / 12 - z})`;
}

export function Block({
  origin,
  size,
  tones = steel,
}: {
  origin: [number, number, number];
  size: [number, number, number];
  tones?: string[];
}) {
  const [w, d, h] = size;
  return (
    <g transform={at(...origin)}>
      <rect
        transform={`translate(0 ${-h}) matrix(1 .25 -.6 .416667 0 0)`}
        width={w}
        height={d}
        fill={tones[0]}
      />
      <rect
        transform={`translate(${-d * 0.6} ${(d * 5) / 12}) matrix(1 .25 0 1 0 0)`}
        y={-h}
        width={w}
        height={h}
        fill={tones[1]}
      />
      <rect
        transform={`translate(${w} ${w / 4}) matrix(-.6 .416667 0 1 0 0)`}
        y={-h}
        width={d}
        height={h}
        fill={tones[2]}
      />
    </g>
  );
}

export function MachineFrame({
  title,
  status,
  choices,
  selected,
  onSelect,
  caption,
  children,
}: {
  title: string;
  status: string;
  choices: string[];
  selected: number;
  onSelect: (i: number) => void;
  caption: ReactNode;
  children: ReactNode;
}) {
  return (
    <figure className="site-case-figure pb-6" aria-label={title}>
      <div className={`site-case-figure__frame ${styles.frame}`}>
        <div className={styles.header}>
          <span className="site-note">Fig. 01 / {title}</span>
          <span className="site-note" role="status">
            {status}
          </span>
        </div>
        {children}
        <div role="group" aria-label={title} className={styles.controls}>
          {choices.map((name, i) => (
            <button
              type="button"
              className="site-pill"
              key={name}
              aria-pressed={selected === i}
              onClick={() => onSelect(i)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>
      <figcaption className="site-note">{caption}</figcaption>
    </figure>
  );
}

export function Bench({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="-99 -245 694 470" aria-hidden="true" className={styles.art}>
      <defs>
        <pattern
          id="bench-grid"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
          patternTransform="matrix(1 .25 -.6 .416667 0 0)"
        >
          <path
            d="M0 40V0H40"
            stroke="currentColor"
            opacity=".15"
            fill="none"
          />
        </pattern>
      </defs>
      <rect x="-99" y="-245" width="694" height="470" fill="url(#bench-grid)" />
      <g
        stroke="#292925"
        strokeLinejoin="round"
        strokeWidth="1.15"
        fontSize="15"
      >
        {children}
      </g>
    </svg>
  );
}

export function Plinth() {
  return (
    <>
      <path
        d="M-69 56L-3 10 573 154 507 200Z"
        fill="#151510"
        opacity=".14"
        stroke="none"
      />
      {[0, 145, 327, 532].map((x) => (
        <Block
          key={x}
          origin={[x, 5, 0]}
          size={[22, 90, 10]}
          tones={graphite}
        />
      ))}
      <Block origin={[-6, 0, 9]} size={[568, 102, 14]} />
      <Block origin={[-6, 0, 23]} size={[568, 102, 4]} tones={graphite} />
      {Array.from({ length: 18 }, (_, i) => (
        <circle
          key={i}
          transform={at(6 + i * 32, 102, 16)}
          r="2"
          fill="#fffef8"
        />
      ))}
    </>
  );
}

export function Label({
  x,
  y,
  line,
  children,
}: {
  x: number;
  y: number;
  line: string;
  children: ReactNode;
}) {
  return (
    <g stroke="currentColor" fill="currentColor">
      <path d={line} fill="none" />
      <text className={styles.labels} x={x} y={y} stroke="none">
        {children}
      </text>
    </g>
  );
}
