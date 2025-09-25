import cancelSvg from "../../assets/cancel.svg";
import checkSvg from "../../assets/check.svg";
import type { ActionRowProps } from "./types";
import "./styles.scss";

const ActionRow = ({ onReject, onComplete, onEscalate, onSkip }: ActionRowProps) => {
  return (
    <div className="actionRow">
      <button className="rejectBtn" onClick={onReject}>
        <img src={cancelSvg} alt="Cancel" /> Reject task
      </button>
      <div className="actionsGroup">
        <button className="skipBtn" onClick={onSkip}>Skip</button>
        <button className="escalateBtn" onClick={onEscalate}>Escalate</button>
        <button className="completeBtn" onClick={onComplete}>
          <img src={checkSvg} alt="Check" /> Task completed
        </button>
      </div>
    </div>
  );
};

export default ActionRow;
