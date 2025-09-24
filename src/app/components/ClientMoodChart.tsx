"use client";

import { VictoryChart, VictoryTheme, VictoryAxis, VictoryLine } from "victory";

type Mood = "Happy" | "Sad" | "Anxious" | "Excited" | "Tired";

type MoodPoint = {
  date: Date;
  value: Mood;
};

interface DataProps {
  data: MoodPoint[];
}

const moodToEmoji: Record<Mood, string> = {
  Sad: "😭",
  Excited: "🤩",
  Happy: "😃",
  Anxious: "😥",
  Tired: "😩",
};

export default function ClientMoodChart({ data }: DataProps) {
  if (data == null) return;

  return (
    <div
      style={{
        width: "fit-content",
        height: "fit-content",
      }}
    >
      <svg
        style={{
          height: 0,
          width: 0,
          margin: 0,
          padding: 0,
        }}
      >
        <defs>
          <linearGradient
            id="lineGradient"
            x1={"0%"}
            x2={"0%"}
            y1={"100%"}
            y2={"0%"}
          >
            <stop offset="0%" stopColor="lightblue" />
            <stop offset="80%" stopColor="orange" />
            <stop offset="100%" stopColor="red" />
          </linearGradient>
        </defs>
      </svg>
      <VictoryChart
        theme={VictoryTheme.material}
        scale={{ x: "time" }}
        domainPadding={{ x: 10, y: 10 }}
        width={450}
        height={350}
        padding={{ left: 100, bottom: 50 }}
      >
        <VictoryAxis
          tickCount={4}
          tickFormat={(x: Date) =>
            new Date(x).toLocaleDateString("default", {
              day: "numeric",
              month: "short",
            })
          }
          style={{
            grid: { stroke: "none" },
          }}
        />
        <VictoryAxis
          dependentAxis
          tickValues={["Sad", "Anxious", "Tired", "Happy", "Excited"]}
          tickFormat={(mood: Mood) => `${mood} ${moodToEmoji[mood]}`}
          style={{
            grid: { stroke: "none" },
          }}
        />
        <VictoryLine
          data={data.map((e) => ({ x: e.date, y: e.value }))}
          interpolation="basis"
          style={{
            data: {
              stroke: "url(#lineGradient)",
              strokeWidth: 2,
            },
          }}
        />
      </VictoryChart>
    </div>
  );
}
