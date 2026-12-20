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

const scores = [0.1, 0.19, 0.2, 0.32];
const floor = 0.2;
export function StrategyFigure() {
  const [trial, select] = useState(1);
  const score = scores[trial];
  const passed = score >= floor;
  return (
    <MachineFrame
      title="Overfit gate"
      status={passed ? "Pass · Continue testing" : "Fail · Restore backup"}
      choices={scores.map((s) => s.toFixed(2))}
      selected={trial}
      onSelect={select}
      caption="Try a walk-forward efficiency score. The first strategy scored 0.19, just below the 0.20 floor. Passing this gate alone does not deploy a strategy."
    >
      <Bench>
        <Plinth />
        <Block origin={[5, 6, 27]} size={[195, 88, 189]} tones={graphite} />
        <Block origin={[0, 3, 216]} size={[205, 94, 9]} />
        <g transform={at(102, 94, 123) + " matrix(1 .25 0 1 0 0)"}>
          <rect
            x="-89"
            y="-87"
            width="178"
            height="174"
            rx="8"
            fill="#dbdbd3"
          />
          <circle r="76" fill="#fffef8" />
          {Array.from({ length: 41 }, (_, i) => (
            <path
              key={i}
              transform={"rotate(" + (i * 6 - 120) + ")"}
              d={i % 5 ? "M0 -70v6" : "M0 -70v13"}
              stroke={i < 20 ? "#d61f3a" : "#292925"}
              strokeWidth={i % 5 ? 1 : 3}
            />
          ))}
          <g
            className={styles.move}
            style={{ transform: "rotate(" + (score - floor) * 600 + "deg)" }}
          >
            <path d="M-4 9L0 -64 4 9Z" fill="#d61f3a" />
          </g>
          <circle r="7" />
          <rect x="-32" y="19" width="64" height="26" fill="#292925" />
          <text y="37" textAnchor="middle" stroke="none" fill="#fffef8">
            {score.toFixed(2)}
          </text>
        </g>
        <Block origin={[220, 12, 27]} size={[327, 80, 10]} />
        {[22, 72].map((y) => (
          <Block
            key={y}
            origin={[224, y, 37]}
            size={[316, 8, 7]}
            tones={graphite}
          />
        ))}
        <Block origin={[358, 5, 27]} size={[24, 14, 146]} />
        <g
          className={styles.move}
          style={{ transform: passed ? "translate(191px,47.75px)" : "none" }}
        >
          <Block origin={[238, 17, 44]} size={[93, 66, 13]} tones={graphite} />
          <Block origin={[246, 21, 57]} size={[77, 58, 51]} tones={red} />
          <g transform={at(246, 79, 57) + " matrix(1 .25 0 1 0 0)"}>
            <rect x="9" y="-38" width="59" height="24" fill="#fffef8" />
            <text x="38" y="-21" textAnchor="middle" stroke="none">
              {score.toFixed(2)}
            </text>
          </g>
        </g>
        <g
          className={styles.move}
          style={{ transform: passed ? "translateY(-76px)" : "none" }}
        >
          <Block origin={[356, 10, 46]} size={[29, 86, 44]} tones={red} />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              transform={at(385, 14 + i * 13, 86)}
              d="M0 0l-7 43"
              stroke="#fffef8"
              strokeWidth="5"
            />
          ))}
        </g>
        <Block origin={[358, 89, 27]} size={[24, 13, 146]} />
        <Block origin={[347, 2, 173]} size={[46, 102, 12]} tones={graphite} />
        <Block
          origin={[360, 78, 185]}
          size={[20, 17, 18]}
          tones={passed ? steel : red}
        />
        <text
          transform={at(375, 102, 60) + " matrix(1 .25 0 1 0 0) rotate(-90)"}
          stroke="none"
        >
          0.20
        </text>
        <Label x={142} y={-200} line="M84 -176l30 -29h20">
          01 / Efficiency
        </Label>
        <Label x={385} y={-119} line="M360 -84l22 -24">
          02 / Gate
        </Label>
        <Label x={13} y={174} line="M239 107l-52 62h-47">
          03 / Trial
        </Label>
      </Bench>
    </MachineFrame>
  );
}
