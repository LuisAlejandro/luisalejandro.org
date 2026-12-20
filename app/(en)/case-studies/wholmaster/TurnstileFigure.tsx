"use client";

import { useState } from "react";
import {
  at,
  Bench,
  Block,
  graphite,
  MachineFrame,
  Plinth,
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";

const steps = ["Scan", "Match", "Check in"];
const status = ["Read fingerprint", "Find member locally", "Log entrance"];
export function TurnstileFigure() {
  const [step, select] = useState(1);
  return (
    <MachineFrame
      title="Gym entrance"
      status={status[step]}
      choices={steps}
      selected={step}
      onSelect={select}
      caption="Simulate a member check-in. The front desk matches a fingerprint and records the visit on its own computer. No biometric data is collected here."
    >
      <Bench>
        <Plinth />
        <Block origin={[2, 4, 27]} size={[174, 89, 18]} tones={graphite} />
        <Block origin={[65, 21, 45]} size={[52, 35, 46]} />
        <Block origin={[2, 15, 85]} size={[179, 24, 124]} />
        <g transform={at(10, 39, 201) + " matrix(1 .25 0 1 0 0)"}>
          <rect width="163" height="108" fill="#292925" />
          <text x="10" y="22" fill="#fffef8" stroke="none">
            {["Waiting", "Member", "Visit logged"][step]}
          </text>
          <rect
            x="9"
            y="36"
            width="60"
            height="60"
            fill={step === 0 ? "#aaa9a1" : "#fffef8"}
          />
          <circle cx="39" cy="55" r="11" fill="#d61f3a" stroke="none" />
          <path d="M19 88a20 18 0 0 1 40 0Z" fill="#d61f3a" stroke="none" />
          <path
            d="M82 42h66m-66 15h49m-49 14h59m-59 15h35"
            stroke="#dbdbd3"
            strokeWidth="5"
          />
        </g>
        <g transform={at(15, 54, 45) + " matrix(1 .25 -.6 .416667 0 0)"}>
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={"M0 " + i * 12 + "h140"}
              stroke="#dbdbd3"
              strokeWidth="9"
              strokeDasharray="9 3"
            />
          ))}
        </g>
        <Block origin={[215, 9, 27]} size={[84, 86, 99]} />
        <Block origin={[207, 4, 126]} size={[100, 96, 14]} tones={graphite} />
        <g transform={at(257, 51, 140) + " matrix(1 .25 -.6 .416667 0 0)"}>
          <rect
            x="-38"
            y="-39"
            width="76"
            height="78"
            rx="9"
            fill={step === 0 ? "#d61f3a" : "#45453f"}
          />
          {[6, 11, 16, 21, 26].map((r) => (
            <path
              key={r}
              d={
                "M" +
                -r +
                " 12v-15a" +
                r +
                " " +
                r +
                " 0 1 1 " +
                r * 2 +
                " 0q0 17 -8 26"
              }
              fill="none"
              stroke="#fffef8"
              strokeWidth="2"
            />
          ))}
        </g>
        <g transform={at(215, 95, 126) + " matrix(1 .25 0 1 0 0)"}>
          <rect x="11" y="12" width="62" height="22" fill="#292925" />
          {steps.map((s, i) => (
            <circle
              key={s}
              cx={24 + 18 * i}
              cy="23"
              r="5"
              fill={step === i ? "#ff6875" : "#aaa9a1"}
            />
          ))}
          <path d="M17 65h50" strokeWidth="17" strokeDasharray="3 4" />
        </g>
        <Block origin={[433, 7, 27]} size={[89, 80, 132]} tones={graphite} />
        <Block origin={[426, 0, 159]} size={[103, 95, 14]} />
        <g transform={at(478, 87, 108) + " matrix(1 .25 0 1 0 0)"}>
          <circle r="35" fill="#dbdbd3" />
          <g
            className={styles.move}
            style={{ transform: "rotate(" + (step === 2 ? 60 : 0) + "deg)" }}
          >
            {[0, 120, 240].map((a) => (
              <g key={a} transform={"rotate(" + a + ")"}>
                <rect
                  x="-100"
                  y="-7"
                  width="100"
                  height="14"
                  rx="6"
                  fill="#dbdbd3"
                />
                <path d="M-89 0h32" strokeWidth="12" stroke="#d61f3a" />
              </g>
            ))}
          </g>
          <circle r="17" fill="#fffef8" />
          <circle r="7" fill="#292925" />
        </g>
        <Label x={-43} y={165} line="M23 56v87">
          01 / Front desk
        </Label>
        <Label x={201} y={-156} line="M230 -78v-60">
          02 / Reader
        </Label>
        <Label x={365} y={-124} line="M475 -45v-61">
          03 / Entrance
        </Label>
      </Bench>
    </MachineFrame>
  );
}
