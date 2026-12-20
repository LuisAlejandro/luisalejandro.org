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
const routes = ["Index", "Match", "Price", "Book"];
const messages = [
  "28 GB of hotel data",
  "Compare room features",
  "Check availability",
  "Reserve a room",
];
export function BookingFigure() {
  const [route, select] = useState(1);
  return (
    <MachineFrame
      title="Hotel switchboard"
      status={messages[route]}
      choices={routes}
      selected={route}
      onSelect={select}
      caption="Trace a reservation from Expedia’s hotel catalog through property matching and live pricing to booking."
    >
      <Bench>
        <Plinth />
        <Block origin={[0, 3, 27]} size={[158, 94, 186]} />
        <Block origin={[-3, 0, 213]} size={[164, 100, 9]} tones={graphite} />
        <Block origin={[20, 22, 222]} size={[62, 38, 12]} />
        <g transform={at(0, 97, 208) + " matrix(1 .25 0 1 0 0)"}>
          <text
            x="78"
            y="19"
            textAnchor="middle"
            stroke="none"
            letterSpacing="5"
          >
            HOTEL
          </text>
          {Array.from({ length: 20 }, (_, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (11 + (i % 5) * 28) +
                " " +
                (31 + Math.floor(i / 5) * 29) +
                ")"
              }
            >
              <rect
                width="19"
                height="20"
                fill={Math.floor(i / 5) === route ? "#d61f3a" : "#45453f"}
              />
              <path d="M0 5H19M10 5V20" stroke="#eae9e1" />
            </g>
          ))}
          <rect x="55" y="148" width="48" height="33" fill="#292925" />
          <path d="M79 148v33" stroke="#fffef8" />
        </g>
        <Block origin={[35, 95, 60]} size={[88, 20, 6]} tones={red} />
        <Block origin={[235, 8, 27]} size={[121, 78, 158]} tones={graphite} />
        <Block origin={[231, 4, 185]} size={[129, 86, 8]} />
        {routes.map((name, i) => (
          <g
            key={name}
            transform={at(235, 86, 177 - i * 37) + " matrix(1 .25 0 1 0 0)"}
          >
            <rect
              width="121"
              height="32"
              fill={i === route ? "#d61f3a" : "#dbdbd3"}
            />
            <text
              x="60"
              y="21"
              textAnchor="middle"
              fill={i === route ? "white" : "black"}
              stroke="none"
            >
              {name}
            </text>
            {[15, 106].map((x) => (
              <g key={x}>
                <circle cx={x} cy="16" r="9" fill="#aaa9a1" />
                <circle cx={x} cy="16" r="5" fill="#292925" />
              </g>
            ))}
          </g>
        ))}
        <Block origin={[410, 10, 27]} size={[140, 82, 129]} />
        <Block origin={[432, 91, 58]} size={[110, 8, 90]} tones={graphite} />
        <g transform={at(441, 99, 140) + " matrix(1 .25 0 1 0 0)"}>
          <rect width="92" height="73" fill="#fffef8" />
          <text x="7" y="21" stroke="none">
            {["600K+", "Rooms", "Rates", "Booked"][route]}
          </text>
          {[0, 1, 2, 3].map((i) => (
            <path
              key={i}
              d={"M8 " + (33 + 9 * i) + "h" + [60, 74, 45, 57][i]}
              strokeWidth="4"
              stroke={route === i ? "#d61f3a" : "#aaa9a1"}
            />
          ))}
        </g>
        <Block origin={[432, 92, 39]} size={[109, 13, 9]} tones={graphite} />
        {routes.map((name, i) => (
          <g key={name} transform={"translate(0 " + 37 * i + ")"}>
            <circle cx="120" cy="-106" r="7" fill="#292925" />
            <circle cx="366" cy="0" r="7" fill="#292925" />
          </g>
        ))}
        <g
          className={styles.move}
          style={{ transform: "translateY(" + route * 37 + "px)" }}
        >
          {[
            "M120 -106 C139 -38 171 -3 198 -63",
            "M289 -40 C298 16 337 56 366 0",
          ].map((d) => (
            <g key={d}>
              <path d={d} fill="none" strokeWidth="10" strokeLinecap="round" />
              <path
                d={d}
                fill="none"
                stroke="#e92b42"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          ))}
        </g>
        <Label x={210} y={-198} line="M250 -116l40 -60v-13">
          API routing
        </Label>
        <Label x={390} y={-100} line="M465 -23v-62">
          Wheel the World
        </Label>
        <Label x={-43} y={150} line="M101 68l-24 48H5v12">
          Expedia inventory
        </Label>
      </Bench>
    </MachineFrame>
  );
}
