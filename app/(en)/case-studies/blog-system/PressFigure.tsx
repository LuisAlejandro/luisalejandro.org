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

const types = ["General", "Technical", "Narrative", "Review"];
const writers = ["SEO specialist", "Engineer", "Storyteller", "Reviewer"];
const research = ["Research", "Research", "Off", "Links only"];
export function PressFigure() {
  const [type, select] = useState(1);
  return (
    <MachineFrame
      title="Editorial press"
      status={writers[type] + " · " + research[type]}
      choices={types}
      selected={type}
      onSelect={select}
      caption="Choose a post type to set the writer and research mode. The draft goes through editing and illustration before it reaches the CMS."
    >
      <Bench>
        <Plinth />
        <Block origin={[5, 14, 27]} size={[158, 76, 151]} tones={graphite} />
        <Block origin={[1, 9, 178]} size={[166, 86, 8]} />
        {types.map((name, i) => (
          <g
            key={name}
            className={styles.move}
            style={{ transform: type === i ? "translate(-13px,9px)" : "none" }}
          >
            <Block
              origin={[11, 77, 34 + 36 * i]}
              size={[146, 21, 30]}
              tones={type === i ? red : steel}
            />
            <g transform={at(11, 98, 34 + 36 * i) + " matrix(1 .25 0 1 0 0)"}>
              <circle r="4" cx="12" cy="-15" fill="#fffef8" />
              <text
                x="24"
                y="-10"
                fontSize="13"
                stroke="none"
                fill={type === i ? "white" : "black"}
              >
                {writers[i]}
              </text>
            </g>
          </g>
        ))}
        <Block origin={[196, 6, 27]} size={[171, 89, 113]} />
        <Block origin={[209, 21, 140]} size={[145, 59, 12]} tones={graphite} />
        <g transform={at(225, 50, 151) + " matrix(1 .25 0 1 0 0)"}>
          <rect y="-104" width="113" height="104" fill="#fffef8" />
          <text x="10" y="-79" stroke="none">
            {types[type]}
          </text>
          <path
            d="M10 -65h92m-92 10h66m-66 10h85m-85 10h74m-74 10h85"
            strokeWidth="4"
            stroke="#aaa9a1"
          />
        </g>
        <g transform={at(196, 95, 140) + " matrix(1 .25 0 1 0 0)"}>
          <rect x="9" y="10" width="153" height="93" rx="4" fill="#292925" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect
                x="19"
                y={18 + i * 24}
                width="133"
                height="20"
                rx="10"
                fill={i === 1 ? "#d61f3a" : "#dbdbd3"}
              />
              <path
                d={"M30 " + (23 + i * 24) + "h110"}
                stroke="#fffef8"
                strokeWidth="2"
              />
            </g>
          ))}
        </g>
        <g transform={at(367, 49, 89) + " matrix(.6 -.416667 0 1 0 0)"}>
          <circle r="35" fill="#aaa9a1" />
          <circle r="29" fill="#292925" />
          <g
            className={styles.move}
            style={{ transform: "rotate(" + type * 100 + "deg)" }}
          >
            <path d="M0 0v-21" stroke="#fffef8" strokeWidth="7" />
            <circle cy="-21" r="7" fill="#d61f3a" />
          </g>
          <circle r="6" fill="#fffef8" />
        </g>
        <Block origin={[398, 5, 27]} size={[151, 91, 16]} tones={graphite} />
        {[0, 1, 2, 3].map((i) => (
          <Block key={i} origin={[403, 9, 43 + i * 5]} size={[141, 83, 5]} />
        ))}
        <g transform={at(407, 12, 63) + " matrix(1 .25 -.6 .416667 0 0)"}>
          <text x="6" y="19" stroke="none" fontSize="18">
            {types[type]}
          </text>
          <path d="M6 26h122M6 37h66M6 45h56M6 53h62M6 61h44" strokeWidth="3" />
          <rect x="83" y="34" width="45" height="32" fill="#d61f3a" />
        </g>
        <Label x={-70} y={-202} line="M48 -141v-44">
          01 / Writers
        </Label>
        <Label x={361} y={-159} line="M312 -146l31 -18h12">
          02 / Draft
        </Label>
        <Label x={169} y={191} line="M426 154l-35 33h-45">
          03 / Article
        </Label>
      </Bench>
    </MachineFrame>
  );
}
