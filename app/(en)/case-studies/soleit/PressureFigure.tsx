"use client";
import { useState } from "react";
import {
  at,
  Bench,
  Block,
  graphite,
  steel,
  MachineFrame,
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";
const phases = ["Heel strike", "Midstance", "Toe-off"];
// Illustrative footprints, not patient measurements. Each pad is an ellipse.
const pads = [
  [43, 140, 26, 27],
  [28, 102, 13, 35],
  [42, 68, 34, 25],
  [70, 62, 18, 23],
  [77, 22, 12, 16],
  [54, 20, 8, 11],
  [37, 25, 7, 9],
  [23, 32, 6, 8],
  [11, 41, 5, 7],
];
function Print({ phase }: { phase: number }) {
  return (
    <g stroke="none">
      {pads.map(([x, y, w, h], i) => {
        const hot = phase === 0 ? i === 0 : phase === 1 ? i < 4 : i >= 2;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={w}
            ry={h}
            fill={hot ? "#d61f3a" : "#aaaaa1"}
          />
        );
      })}
      <ellipse
        className={styles.move}
        style={{
          transform:
            "translate(" +
            [43, 36, 64][phase] +
            "px," +
            [140, 79, 60][phase] +
            "px)",
        }}
        rx="12"
        ry="15"
        fill="#ff9b88"
      />
    </g>
  );
}
export function PressureFigure() {
  const [phase, select] = useState(1);
  return (
    <MachineFrame
      title="Plantar pressure"
      status={["Heel contact", "Foot flat", "Forefoot load"][phase]}
      choices={phases}
      selected={phase}
      onSelect={select}
      caption="Select a gait phase to simulate a capture. The Tekscan platform connects over USB to the manufacturer’s .NET SDK. The Python service uses Python.NET and Flask. The Electron / Ionic React interface receives frames and recordings over Socket.IO and sends controls over HTTP."
    >
      <Bench>
        <defs>
          <pattern
            id="sensor-grid"
            width="8"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M8 0H0V8"
              fill="none"
              stroke="#292925"
              strokeOpacity=".45"
            />
          </pattern>
        </defs>
        <path
          d="M127 76C128 190 259 171 298 134S367 119 407 123"
          fill="none"
          strokeWidth="9"
        />
        <path
          d="M127 74C128 188 259 169 298 132S367 117 407 121"
          fill="none"
          stroke="#82827e"
          strokeWidth="3"
        />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <Block
              origin={[64, -80, 10 + 42 * i]}
              size={[181, 210, 14]}
              tones={i === 0 ? graphite : steel}
            />
            {[74, 232].map((x) => (
              <circle key={x} transform={at(x, 130, 17 + 42 * i)} r="2" />
            ))}
          </g>
        ))}
        <g transform={at(75, -71, 108) + " matrix(1 .25 -.6 .416667 0 0)"}>
          <rect width="158" height="191" fill="#efefe9" />
          <g transform="translate(34 9)">
            <Print phase={phase} />
          </g>
          <rect width="158" height="191" fill="url(#sensor-grid)" />
        </g>
        <Block origin={[186, 130, 10]} size={[32, 10, 14]} />
        <Block origin={[333, 0, 20]} size={[213, 121, 13]} />
        <Block origin={[333, 0, 33]} size={[213, 13, 185]} tones={graphite} />
        <g transform={at(344, 13, 206) + " matrix(1 .25 0 1 0 0)"}>
          <rect width="191" height="160" fill="#fffef8" />
          <g transform="translate(9 9) scale(.8)">
            <Print phase={phase} />
          </g>
          <text x="100" y="29" stroke="none" fontSize="13">
            CAPTURE
          </text>
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x="99"
                y={49 + 28 * i}
                width="78"
                height="12"
                fill="#dbdbd3"
              />
              <rect
                x="99"
                y={49 + 28 * i}
                width={i === phase ? 77 : 17}
                height="12"
                fill={i === phase ? "#d61f3a" : "#aaa9a1"}
              />
            </g>
          ))}
          <text x="100" y="143" stroke="none" fontSize="12">
            0{phase + 1} / 03
          </text>
        </g>
        <g transform={at(348, 24, 33) + " matrix(1 .25 -.6 .416667 0 0)"}>
          {Array.from({ length: 4 }, (_, i) => (
            <path
              key={i}
              d={"M0 " + i * 14 + "h186"}
              strokeWidth="10"
              strokeDasharray="12 3"
            />
          ))}
          <rect x="55" y="58" width="69" height="28" fill="#dbdbd3" />
        </g>
        <Label x={-70} y={-185} line="M119 -131L74 -166H9">
          01 / Tekscan
        </Label>
        <Label x={-60} y={182} line="M155 140l-48 37H63">
          02 / USB
        </Label>
        <Label x={257} y={-196} line="M380 -131v-44">
          03 / Clinic computer
        </Label>
      </Bench>
    </MachineFrame>
  );
}
