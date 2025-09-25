import React from "react";
import "./styles.scss";
import type { StatBoxProps } from "./types";

const StatBox: React.FC<StatBoxProps> = ({ top, value, bottom }) => (
  <div className="statBox">
    <p className="top">{top}</p>
    <p className="value">{value}</p>
    {bottom && <p className="bottom">{bottom}</p>}
  </div>
);

export default function StatsRow({ total, counts }: { total: number; counts: Record<string, number> }) {
  return (
    <div className="statsRow">
      <StatBox top="Total tasks" value={`${total}`} bottom={`new:${counts["new"] ?? 0}`} />
      <StatBox top="% done" value={`${Math.round(((counts["done"] ?? 0) / Math.max(1, total)) * 100)}%`} bottom={`done:${counts["done"] ?? 0}`} />
      <StatBox top="Escalated" value={`${counts["escalated"] ?? 0}`} bottom="needs review" />
      <StatBox top="Skipped" value={`${counts["skipped"] ?? 0}`} />
    </div>
  );
}
