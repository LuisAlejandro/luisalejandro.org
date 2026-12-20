"use client";
import { useState } from "react";
import {
  at,
  Bench,
  Block,
  graphite,
  red,
  MachineFrame,
  Plinth,
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";
const runs = [
  { name: "Original", mb: 1500, min: 40 },
  { name: "First iteration", mb: 400, min: 20 },
  { name: "Second iteration", mb: 200, min: 10 },
];
export function PipelineFigure() {
  const [index, select] = useState(2);
  const { min, mb } = runs[index];
  return (
    <MachineFrame
      title="Deployment bench"
      status={mb + " MB · " + min + " min"}
      choices={runs.map((r) => r.name)}
      selected={index}
      onSelect={select}
      caption="Compare the three pipelines. Smaller Docker images and parallel tests cut deployment time from 40 minutes to 10."
    >
      <Bench>
        <Plinth />
        <Block origin={[0, 0, 27]} size={[158, 98, 161]} tones={graphite} />
        <Block origin={[-3, -2, 188]} size={[164, 102, 9]} />
        <Block origin={[5, 93, 33]} size={[148, 10, 150]} />
        <g transform={at(79, 103, 114) + " matrix(1 .25 0 1 0 0)"}>
          <circle r="59" fill="#292925" />
          <circle r="54" fill="#fffef8" />
          {Array.from({ length: 41 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + (i * 6 - 120) + ")"}
              d={i % 5 ? "M0 -50v5" : "M0 -50v10"}
              strokeWidth={i % 5 ? 1 : 3}
            />
          ))}
          <g
            className={styles.move}
            style={{ transform: "rotate(" + (min * 6 - 120) + "deg)" }}
          >
            <path d="M-3 10L0 -45 3 10Z" fill="#d61f3a" stroke="none" />
          </g>
          <circle r="5" />
          <text y="29" textAnchor="middle" stroke="none">
            {min} min
          </text>
          {[-62, 62].map((x) => (
            <g key={x}>
              <circle cx={x} cy="-68" r="3" />
              <circle cx={x} cy="60" r="3" />
            </g>
          ))}
        </g>
        <Block origin={[166, 10, 27]} size={[385, 82, 16]} tones={graphite} />
        {Array.from({ length: 29 }, (_, i) => (
          <Block key={i} origin={[170 + 13 * i, 12, 43]} size={[10, 78, 4]} />
        ))}
        <Block origin={[165, 88, 28]} size={[386, 8, 17]} />
        {["BUILD", "TEST", "DEPLOY"].map((name, i) => (
          <g
            key={name}
            transform={at(203 + 130 * i, 96, 31) + " matrix(1 .25 0 1 0 0)"}
          >
            <circle cx="-16" cy="-5" r="4" fill="#d61f3a" />
            <text stroke="none" fontSize="13">
              {name}
            </text>
          </g>
        ))}
        <g
          className={styles.move}
          style={{
            transform:
              "translate(" + index * 126 + "px," + index * 31.5 + "px)",
          }}
        >
          <Block origin={[178, 17, 47]} size={[103, 66, 9]} tones={graphite} />
          {Array.from({ length: Math.ceil(mb / 200) }, (_, i) => (
            <g key={i}>
              <Block
                origin={[182, 19, 56 + 12 * i]}
                size={[95, 62, 11]}
                tones={red}
              />
              <path
                transform={at(190, 81, 61 + 12 * i)}
                d="M0 0l38 9.5m25 6.25l15 3.75"
                stroke="#ffb5ad"
                strokeWidth="2"
              />
            </g>
          ))}
          <g
            transform={
              at(199, 36, 56 + Math.ceil(mb / 200) * 12) +
              " matrix(1 .25 -.6 .416667 0 0)"
            }
          >
            <rect width="62" height="27" fill="#fffef8" />
            <text x="31" y="19" textAnchor="middle" stroke="none" fontSize="12">
              {mb} MB
            </text>
          </g>
        </g>
        <Label x={127} y={-195} line="M30 -158l45 -42h44">
          01 / Deploy time
        </Label>
        <Label
          x={300}
          y={-105}
          line={
            ["M223 -96l49 -14h20", "M351 4v-87l27 -14", "M476 44v-127l-20 -14"][
              index
            ]
          }
        >
          02 / Docker image
        </Label>
        <Label x={-43} y={168} line="M238 107l-52 56H135">
          03 / CI pipeline
        </Label>
      </Bench>
    </MachineFrame>
  );
}
