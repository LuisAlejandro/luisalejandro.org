"use client";

import { useState } from "react";
import {
  at,
  Bench,
  Block,
  steel,
  graphite,
  red,
  MachineFrame,
  Plinth,
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";

const parts = ["Template", "Repos", "Memory", "Containers"];
const labels = [
  "Fork the workspace",
  "Clone siblings",
  "Ingest history",
  "Generate Compose",
];
export function ScaffoldFigure() {
  const [step, select] = useState(3);
  return (
    <MachineFrame
      title="Workspace assembly"
      status={labels[step]}
      choices={parts}
      selected={step}
      onSelect={select}
      caption="Explore a project fork. Two configuration files define the workspace. Each clone gets its own memory, and the local container stack is generated for the project."
    >
      <Bench>
        <Plinth />
        <Block origin={[5, 10, 27]} size={[158, 79, 20]} tones={graphite} />
        {[0, 1].map((i) => (
          <g
            key={i}
            className={styles.move}
            style={{ transform: step === 0 ? "translateY(-28px)" : "none" }}
          >
            <Block
              origin={[11 + i * 7, 23 + i * 32, 47]}
              size={[136, 13, 143 - i * 62]}
              tones={step === 0 ? red : steel}
            />
            <g
              transform={
                at(11 + i * 7, 36 + i * 32, 190 - i * 62) +
                " matrix(1 .25 0 1 0 0)"
              }
            >
              <rect x="9" y="10" width="118" height="25" fill="#fffef8" />
              <text x="17" y="28" stroke="none">
                {i ? "project.env" : "repos.list"}
              </text>
              <path d="M14 46h98m-98 9h70" strokeWidth="4" stroke="#45453f" />
            </g>
          </g>
        ))}
        <Block origin={[8, 76, 47]} size={[153, 15, 20]} />
        <Block origin={[214, 4, 27]} size={[325, 93, 13]} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={at(222 + i * 106, 9, 40)}>
            <Block origin={[0, 0, 0]} size={[94, 83, 15]} tones={graphite} />
            <g
              className={styles.move}
              style={{ transform: step === 1 ? "translateY(-18px)" : "none" }}
            >
              <Block
                origin={[4, 4, 15]}
                size={[86, 75, 47]}
                tones={step === 1 ? red : steel}
              />
              <g transform={at(4, 79, 15) + " matrix(1 .25 0 1 0 0)"}>
                <text
                  x="10"
                  y="-26"
                  stroke="none"
                  fill={step === 1 ? "white" : "black"}
                >
                  {"repo 0" + (i + 1)}
                </text>
                <path d="M10 -12h65" strokeWidth="5" strokeDasharray="4 3" />
              </g>
            </g>
            <g
              className={styles.move}
              style={{
                transform: step === 2 ? "translate(-20px,14px)" : "none",
              }}
            >
              {[0, 1, 2].map((j) => (
                <Block
                  key={j}
                  origin={[7, 7, 90 + j * 8]}
                  size={[80, 69, 7]}
                  tones={step === 2 ? red : steel}
                />
              ))}
            </g>
            <g
              className={styles.move}
              style={{ transform: step === 3 ? "translateY(-21px)" : "none" }}
            >
              <Block
                origin={[8, 8, 131]}
                size={[78, 67, 48]}
                tones={step === 3 ? red : graphite}
              />
              <g transform={at(8, 75, 131) + " matrix(1 .25 0 1 0 0)"}>
                <path
                  d="M8 -24h62"
                  strokeWidth="34"
                  strokeDasharray="3 5"
                  stroke="#fffef8"
                  opacity=".55"
                />
              </g>
            </g>
          </g>
        ))}
        <Label x={-60} y={-218} line="M65 -171v-28">
          01 / Config
        </Label>
        <Label x={188} y={183} line="M288 113v46">
          02 / Clones
        </Label>
        <Label x={332} y={-170} line="M390 -109v-46">
          03 / Local stack
        </Label>
      </Bench>
    </MachineFrame>
  );
}
