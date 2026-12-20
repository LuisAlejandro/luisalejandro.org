"use client";

import { useEffect, useState } from "react";
import {
  at,
  Bench,
  Block,
  Plinth,
  steel,
  graphite,
  red,
  MachineFrame,
} from "@components/common/Site/CaseMachine";
import styles from "@components/common/Site/CaseMachine.module.css";

const shelves = ["Debian", "Python", "Node", "LaTeX"];
const stages = ["Building", "Testing", "Publishing", "Published"];
const durations = [900, 1550, 750];

function Machine({ shelf, stage }: { shelf: number; stage: number }) {
  const station = Math.min(stage, 2);
  return (
    <Bench>
      <defs>
        <g id="ds-bolt">
          <circle r="2.3" fill="#f4f4f0" />
          <path d="M-1 1L1 -1" />
        </g>
        <g id="ds-roller">
          <path d="M0 0l-42 29.17v5L0 5Z" fill="#a4a49d" />
          <path d="M0 0l-42 29.17" stroke="#fffef8" strokeWidth="2.5" />
        </g>
      </defs>
      <Plinth />
      {/* Recipe rack, recessed drawers and selection lamps. */}
      <Block origin={[0, 0, 27]} size={[158, 100, 182]} tones={graphite} />
      <Block origin={[-3, -2, 209]} size={[164, 104, 9]} />
      <g transform="translate(0 -218) matrix(1 .25 -.6 .416667 0 0)">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={`M24 ${25 + i * 8}h63`} strokeWidth="3" />
        ))}
        <rect x="110" y="24" width="30" height="52" fill="#dbdbd3" />
        <path d="M115 33h20m-20 6h20m-20 6h12" />
      </g>
      {[0, 148].map((x) => (
        <Block key={x} origin={[x, 98, 27]} size={[10, 7, 182]} />
      ))}
      <g transform={`${at(158, 0, 27)} matrix(-.6 .416667 0 1 0 0)`}>
        <rect
          x="11"
          y="-86"
          width="78"
          height="85"
          fill="#121211"
          stroke="#969690"
          strokeWidth="3"
        />
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={`M19 ${-161 + i * 7}h62`}
            stroke="#171715"
            strokeWidth="4"
          />
        ))}
        <path d="M16 -80H84" stroke="#ff5368" strokeWidth="3" />
      </g>
      {shelves
        .map((name, i) => {
          const z = 166 - i * 44;
          return (
            <g
              key={name}
              className={styles.drawer}
              style={{
                transform: i === shelf ? "translate(-10px, 6.944px)" : "none",
              }}
            >
              <Block
                origin={[14, 93, z]}
                size={[130, 13, 38]}
                tones={i === shelf ? red : steel}
              />
              <g transform={`${at(14, 106, z)} matrix(1 .25 0 1 0 0)`}>
                <use href="#ds-bolt" x="6" y="-31" />
                <use href="#ds-bolt" x="124" y="-7" />
                <rect x="13" y="-29" width="79" height="20" fill="#f9f8f2" />
                <text x="19" y="-14" stroke="none" fontSize="14">
                  {name}
                </text>
                <rect
                  x="100"
                  y="-24"
                  width="21"
                  height="9"
                  rx="2"
                  fill="#33332f"
                />
                <path
                  d="M103 -21h15"
                  stroke={i === shelf ? "white" : "#aaa9a1"}
                />
              </g>
            </g>
          );
        })
        .reverse()}
      {/* Belt and its numbered stations. */}
      <Block origin={[160, 10, 27]} size={[394, 80, 10]} tones={graphite} />
      {Array.from({ length: 32 }, (_, i) => (
        <use key={i} href="#ds-roller" transform={at(167 + i * 12.2, 15, 42)} />
      ))}
      <Block origin={[160, 86, 28]} size={[394, 8, 14]} />
      <g transform={`${at(160, 94, 28)} matrix(1 .25 0 1 0 0)`}>
        {Array.from({ length: 24 }, (_, i) => (
          <use key={i} href="#ds-bolt" x={8 + i * 16.4} y="-7" />
        ))}
      </g>
      <Block origin={[342, 4, 27]} size={[29, 10, 114]} />
      {/* The highlighted image advances only after the test station. */}
      <g
        className={styles.move}
        style={{
          transform: `translate(${station * 124}px, ${station * 31}px)`,
          transitionDuration: stage === 0 ? "0s" : undefined,
        }}
      >
        <Block origin={[185, 19, 43]} size={[96, 62, 53]} tones={red} />
        <g transform={`${at(185, 81, 43)} matrix(1 .25 0 1 0 0)`}>
          {Array.from({ length: 11 }, (_, i) => (
            <path
              key={i}
              d={`M${7 + i * 8} -48v43h3v-43`}
              fill="#a51b31"
              stroke="#8f1227"
            />
          ))}
          <rect x="8" y="-37" width="72" height="21" fill="#fffef8" />
          <text x="14" y="-22" fontSize="14" stroke="none">
            {shelves[shelf]}
          </text>
        </g>
        <g transform={`${at(281, 19, 43)} matrix(-.6 .416667 0 1 0 0)`}>
          <path d="M4 -49H58V-4H4ZM31 -49V-4" fill="none" />
          <path d="M14 -49V-4M48 -49V-4" stroke="#f7dad5" strokeWidth="3" />
        </g>
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            transform={at(193 + i * 9, 24, 96)}
            d="M0 0l-31 21.53"
            stroke="#b21b31"
            strokeWidth="2"
          />
        ))}
      </g>
      {stage === 1 && (
        <g className={styles.scan} stroke="#ff5368" strokeWidth="2">
          <path
            d="M347 -40l-38 26v63l38 -26Z"
            fill="#ff5368"
            fillOpacity=".24"
          />
          <path d="M309 -14v63" stroke="#fffef8" />
        </g>
      )}
      {/* Inspection arch and three-state beacon. */}
      <Block origin={[342, 91, 27]} size={[29, 10, 114]} />
      <Block origin={[336, 0, 133]} size={[41, 105, 14]} />
      <Block origin={[343, 86, 147]} size={[26, 17, 5]} tones={graphite} />
      <Block
        origin={[347, 89, 152]}
        size={[18, 11, 14]}
        tones={stage === 1 ? red : steel}
      />
      <g transform={`${at(342, 101, 27)} matrix(1 .25 0 1 0 0)`}>
        <rect x="5" y="-97" width="19" height="52" rx="2" fill="#292925" />
        {stages.slice(0, 3).map((s, i) => (
          <circle
            key={s}
            cx="14.5"
            cy={-87 + i * 16}
            r="5"
            fill={station === i ? "#ff5368" : "#777771"}
          />
        ))}
        <use href="#ds-bolt" x="14" y="-10" />
      </g>
      <g fill="currentColor" stroke="none" className={styles.labels}>
        <path
          d="M81 -170l75 -43h36M177 71l-39 70H92M326 -58l53 -70h48M456 154l-35 47h-33"
          fill="none"
          stroke="currentColor"
        />
        <text x="201" y="-208">
          01 / Recipes
        </text>
        <text x="84" textAnchor="end" y="146">
          02 / Build
        </text>
        <text x="436" y="-123">
          03 / Test
        </text>
        <text x="380" textAnchor="end" y="206">
          04 / Publish
        </text>
      </g>
    </Bench>
  );
}

export function DockershelfFigure() {
  const [shelf, setShelf] = useState(1);
  const [stage, setStage] = useState(3);
  useEffect(() => {
    if (stage === durations.length) return;
    const timer = setTimeout(() => setStage(stage + 1), durations[stage]);
    return () => clearTimeout(timer);
  }, [shelf, stage]);
  return (
    <MachineFrame
      title="Weekly image pipeline"
      status={shelves[shelf] + " · " + stages[stage]}
      choices={shelves}
      selected={shelf}
      onSelect={(i) => {
        setShelf(i);
        setStage(0);
      }}
      caption="Select a shelf to simulate a build. Only images that pass the tests reach Docker Hub."
    >
      <Machine shelf={shelf} stage={stage} />
    </MachineFrame>
  );
}
