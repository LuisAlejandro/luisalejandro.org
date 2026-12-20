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
  Label,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";

const layers = ["Ghostty", "Herdr", "Fresh", "Pi"];
const roles = [
  "Terminal window",
  "Workspace panes",
  "Shared editor",
  "Coding agent",
];
export function WorkspaceFigure() {
  const [active, select] = useState(1);
  return (
    <MachineFrame
      title="Inside Mash"
      status={roles[active]}
      choices={layers}
      selected={active}
      onSelect={select}
      caption="Explore the four tools in one window. Herdr divides the terminal into workspaces, Fresh edits files and Pi runs inside a pane."
    >
      <Bench>
        <Block origin={[24, 15, 12]} size={[265, 130, 16]} tones={graphite} />
        <Block origin={[126, 42, 28]} size={[66, 32, 89]} />
        <Block
          origin={[12, 0, 60]}
          size={[301, 29, 170]}
          tones={active === 0 ? red : steel}
        />
        <g transform={at(23, 29, 219) + " matrix(1 .25 0 1 0 0)"}>
          <rect width="279" height="146" fill="#22221f" rx="3" />
          {["01 / app", "02 / docs", "03 / test"].map((name, i) => (
            <g key={name}>
              <rect
                x={6 + i * 92}
                y="6"
                width="84"
                height="20"
                fill={active === 1 && i === 0 ? "#d61f3a" : "#45453f"}
              />
              <text
                x={14 + i * 92}
                y="20"
                stroke="none"
                fontSize="12"
                fill="#fffef8"
              >
                {name}
              </text>
            </g>
          ))}
          <rect
            x="7"
            y="32"
            width="153"
            height="106"
            fill="#30302d"
            stroke={active === 2 ? "#ff6875" : "#888880"}
            strokeWidth="2"
          />
          <text x="17" y="53" fill="#fffef8" stroke="none">
            Fresh
          </text>
          {[92, 66, 103, 46, 89, 50].map((w, i) => (
            <path
              key={i}
              d={"M" + (i % 3 ? 34 : 17) + " " + (66 + i * 12) + "h" + w}
              stroke={i % 3 ? "#aaa9a1" : "#ff6875"}
              strokeWidth="5"
            />
          ))}
          <rect
            x="167"
            y="32"
            width="105"
            height="106"
            fill={active === 3 ? "#9d142a" : "#30302d"}
          />
          <text x="177" y="53" fill="#fffef8" stroke="none">
            Pi
          </text>
          <path
            d="M178 72h75m-75 10h53m-53 10h60m-60 19l7 6 -7 6m14 0h11"
            fill="none"
            stroke="#fffef8"
            strokeWidth="3"
          />
        </g>
        <Block origin={[42, 108, 28]} size={[222, 73, 9]} />
        <g transform={at(51, 117, 37) + " matrix(1 .25 -.6 .416667 0 0)"}>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={"M0 " + (6 + 14 * i) + "h205"}
              strokeWidth="11"
              strokeDasharray="13 3"
            />
          ))}
        </g>
        {layers.map((layer, i) => (
          <g
            key={layer}
            className={styles.move}
            style={{
              transform: i === active ? "translate(-23px,16px)" : "none",
            }}
          >
            <Block
              origin={[399, 4, 36 + 62 * i]}
              size={[148, 94, 34]}
              tones={active === i ? red : steel}
            />
            <g transform={at(399, 98, 36 + 62 * i) + " matrix(1 .25 0 1 0 0)"}>
              <circle cx="13" cy="-17" r="4" fill="#fffef8" />
              <text
                x="26"
                y="-11"
                fill={i === active ? "white" : "black"}
                stroke="none"
              >
                {layer}
              </text>
              <path
                d="M110 -24v14m6 -14v14m6 -14v14m6 -14v14m6 -14v14"
                strokeWidth="3"
              />
            </g>
          </g>
        ))}
        <Label x={-60} y={161} line="M90 69v35l-34 34">
          01 / Workspace
        </Label>
        <Label x={288} y={-199} line="M444 -145l-34 -34">
          02 / Tool stack
        </Label>
      </Bench>
    </MachineFrame>
  );
}
