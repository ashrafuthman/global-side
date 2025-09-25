import { type ProgressCardProps } from "./types";
import "./styles.scss";

export default function ProgressCard({ percent, size, thickness, tasksDone, goal }: ProgressCardProps) {
  const angle = (percent / 100) * 360;
  return (
    <div className="progressCard">
      <div className="progressCircleWrapper" style={{ width: size, height: size }}>
        <div
          className="progressCircle"
          style={{
            background: `conic-gradient(#0074E8 0deg ${angle}deg, #EDEDED ${angle}deg 360deg)`,
          }}
        />
        <div
          className="progressInner"
          style={{ width: size - thickness * 2, height: size - thickness * 2 }}
        >
          <p className="percent">{percent}%</p>
          <p className="tasksDone">
            {tasksDone} / {goal}
          </p>
        </div>
      </div>
      <div className="remaining">{Math.max(0, goal - tasksDone)} more to reach the daily goal</div>
    </div>
  );
}