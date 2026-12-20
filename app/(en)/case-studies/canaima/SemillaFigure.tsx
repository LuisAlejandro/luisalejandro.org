"use client";
import { useState } from "react";
import {
  at,
  Bench,
  Block,
  graphite,
  steel,
  red,
  MachineFrame,
  Plinth,
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";
const phases = ["Packages", "Build", "ISO image"];
export function SemillaFigure() {
  const [stage, select] = useState(2);
  return (
    <MachineFrame
      title="Canaima Semilla"
      status={
        ["Debian packages", "Assemble distribution", "Bootable image"][stage]
      }
      choices={phases}
      selected={stage}
      onSelect={select}
      caption="Step through Semilla’s build process, from Debian packages to a bootable ISO for each edition of Canaima GNU/Linux."
    >
      <Bench>
        <Plinth />
        <Block origin={[5, 12, 27]} size={[126, 79, 10]} tones={graphite} />
        {[0, 1, 2].map((i) => (
          <g
            key={i}
            className={styles.move}
            style={{
              transform: "translateY(" + (stage === 0 ? -14 * i : 0) + "px)",
            }}
          >
            <Block
              origin={[10, 17, 37 + 37 * i]}
              size={[116, 72, 35]}
              tones={stage === 0 ? red : steel}
            />
            <g transform={at(10, 89, 37 + 37 * i) + " matrix(1 .25 0 1 0 0)"}>
              <rect x="8" y="-27" width="64" height="19" fill="#fffef8" />
              <text x="14" y="-13" fontSize="13" stroke="none">
                .deb
              </text>
              {[0, 3, 7, 9, 13, 18, 21].map((x) => (
                <path key={x} d={"M" + (84 + x) + " -26v18"} />
              ))}
            </g>
          </g>
        ))}
        <Block origin={[164, 7, 27]} size={[184, 91, 19]} tones={graphite} />
        {[175, 314].map((x) => (
          <g key={x}>
            <Block origin={[x, 10, 46]} size={[18, 20, 169]} />
            <Block
              origin={[x - 4, 6, 46]}
              size={[26, 28, 16]}
              tones={graphite}
            />
          </g>
        ))}
        <Block origin={[232, 28, 98]} size={[48, 43, 109]} tones={graphite} />
        <Block
          origin={[185, 16, 46]}
          size={[141, 70, 21]}
          tones={stage === 1 ? red : steel}
        />
        <g
          className={styles.move}
          style={{ transform: "translateY(" + (stage === 1 ? 55 : 0) + "px)" }}
        >
          <Block origin={[222, 21, 145]} size={[68, 57, 51]} />
          <Block origin={[179, 10, 122]} size={[154, 82, 23]} tones={red} />
          {Array.from({ length: 10 }, (_, i) => (
            <path
              key={i}
              transform={at(190 + 14 * i, 92, 126)}
              d="M0 0l8 -12"
              stroke="#fffef8"
              strokeWidth="5"
            />
          ))}
        </g>
        <Block origin={[154, 2, 207]} size={[204, 91, 23]} />
        <g transform={at(154, 93, 207) + " matrix(1 .25 0 1 0 0)"}>
          <text x="18" y="-6" stroke="none" letterSpacing="4">
            SEMILLA
          </text>
          {[0, 1, 2].map((i) => (
            <circle
              key={i}
              cx={154 + 17 * i}
              cy="-11"
              r="5"
              fill={stage === i ? "#d61f3a" : "#45453f"}
            />
          ))}
        </g>
        <Block origin={[382, 3, 27]} size={[174, 96, 55]} />
        <Block origin={[390, 91, 37]} size={[158, 10, 36]} tones={graphite} />
        <path
          transform={at(403, 101, 55)}
          d="M0 0l109 27.25"
          stroke="#f4f4f0"
          strokeWidth="4"
        />
        <circle transform={at(531, 101, 55)} r="5" fill="#ff6875" />
        <g
          className={styles.move}
          style={{ transform: "translateY(" + (stage === 2 ? -59 : 0) + "px)" }}
        >
          <g transform={at(470, 48, 88) + " matrix(1 .25 -.6 .416667 0 0)"}>
            <circle r="65" fill="#aaa9a1" cy="6" />
            <circle r="65" fill={stage === 2 ? "#ff5368" : "#fffef8"} />
            {[60, 56, 52, 48, 44, 40, 36].map((r) => (
              <circle key={r} r={r} strokeOpacity=".38" fill="none" />
            ))}
            <circle r="32" fill="#fffef8" />
            <circle r="10" fill="#292925" />
            <text y="24" textAnchor="middle" stroke="none" fontSize="12">
              ISO
            </text>
          </g>
        </g>
        <Label x={-73} y={-200} line="M31 -156v-27">
          01 / Packages
        </Label>
        <Label x={140} y={164} line="M184 81v58">
          02 / Build
        </Label>
        <Label x={362} y={-152} line="M442 -132v78">
          03 / Distribution
        </Label>
      </Bench>
    </MachineFrame>
  );
}
