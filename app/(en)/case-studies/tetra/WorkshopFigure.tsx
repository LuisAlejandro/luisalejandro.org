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

const steps = ["Brainstorm", "Plan", "Work", "Review", "Lint", "PR"];
const tasks = [
  "Explore the brief",
  "Map the change",
  "Implement",
  "Check correctness",
  "Run checks",
  "Open pull request",
];
export function WorkshopFigure() {
  const [step, select] = useState(2);
  return (
    <MachineFrame
      title="Two-host workshop"
      status={"0" + (step + 1) + " / " + tasks[step]}
      choices={steps}
      selected={step}
      onSelect={select}
      caption="Follow an approved task. Linux produces the research brief, Discord carries the dispatch and the Mac runs six implementation stages."
    >
      <Bench>
        <Plinth />
        <Block origin={[8, 6, 27]} size={[126, 90, 189]} tones={graphite} />
        <Block origin={[4, 3, 216]} size={[134, 96, 10]} />
        <g transform={at(8, 96, 216) + " matrix(1 .25 0 1 0 0)"}>
          <text x="14" y="23" stroke="none" fill="#fffef8">
            LINUX
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={"translate(8 " + (33 + i * 29) + ")"}>
              <rect width="110" height="25" fill="#dbdbd3" />
              <path d="M8 12h70" strokeDasharray="3 3" strokeWidth="11" />
              <circle
                cx="94"
                cy="12"
                r="5"
                fill={i === step % 5 ? "#d61f3a" : "#777771"}
              />
            </g>
          ))}
        </g>
        <Block origin={[135, 32, 63]} size={[139, 32, 13]} tones={graphite} />
        <Block origin={[158, 19, 76]} size={[83, 65, 58]} tones={red} />
        <g transform={at(158, 84, 76) + " matrix(1 .25 0 1 0 0)"}>
          <rect x="8" y="-41" width="67" height="25" fill="#fffef8" />
          <text x="20" y="-23" stroke="none">
            YAML
          </text>
        </g>
        <Block origin={[270, 10, 27]} size={[274, 82, 164]} />
        <Block origin={[277, 90, 47]} size={[260, 11, 132]} tones={graphite} />
        <g transform={at(277, 101, 179) + " matrix(1 .25 0 1 0 0)"}>
          <text x="13" y="26" fill="#fffef8" stroke="none">
            MAC / {steps[step]}
          </text>
          <path d="M14 42h230M14 107h230" stroke="#aaa9a1" strokeWidth="5" />
          <g
            className={styles.move}
            style={{ transform: "translateX(" + step * 39 + "px)" }}
          >
            <rect x="14" y="37" width="36" height="75" rx="4" fill="#d61f3a" />
            <circle cx="32" cy="48" r="3" fill="#fffef8" />
          </g>
          {steps.map((s, i) => (
            <g key={s}>
              <text x={23 + i * 39} y="81" stroke="none" fill="#fffef8">
                0{i + 1}
              </text>
              <circle
                cx={32 + i * 39}
                cy="121"
                r="4"
                fill={i <= step ? "#ff6875" : "#aaa9a1"}
              />
            </g>
          ))}
        </g>
        <g transform={at(291, 24, 191) + " matrix(1 .25 -.6 .416667 0 0)"}>
          <path d="M0 22h122" strokeWidth="35" strokeDasharray="4 5" />
          <rect x="171" y="7" width="61" height="30" fill="#dbdbd3" />
        </g>
        <Label x={121} y={-199} line="M51 -181l38 -23h23">
          01 / Research
        </Label>
        <Label x={110} y={154} line="M151 12v120">
          02 / Discord
        </Label>
        <Label x={326} y={-159} line="M421 -74v-66">
          03 / Execution
        </Label>
      </Bench>
    </MachineFrame>
  );
}
