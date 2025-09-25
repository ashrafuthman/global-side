import TaskIcon from "../Icons/TaskIcon";
import type { TaskHeaderProps } from "./types";
import "./styles.scss";

const TaskHeader = ({ tasksDoneLastHour, goal, startQueue }: TaskHeaderProps) => {
  const missing = Math.max(0, goal - tasksDoneLastHour);

  return (
    <div className="taskHeader">
      <div className="taskHeaderContent">
        <div className="taskTitle">
          <div className="taskTitleLeft">
            <div className="taskIconWrapper">
              <TaskIcon color="#004D99" size={18} />
            </div>
            <div>
              <p className="taskTitleText">Please check the patient's age</p>
              <p className="taskProgress">
                Tasks done last hour: <strong>{tasksDoneLastHour}</strong> — {missing} more to goal
              </p>
            </div>
          </div>

          <div>
            <button className="startQueueBtn" onClick={startQueue}>
              Start queue
            </button>
          </div>
        </div>

        <p className="taskRule">
          Rule 334: The GOZ 2000 can only be billed from ages 7 to 18. For insured persons under the age of 6, only billable if the 6-year molar erupts prematurely.
        </p>
      </div>
    </div>
  );
};

export default TaskHeader;
