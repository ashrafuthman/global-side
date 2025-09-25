import TaskIcon from "../Icons/TaskIcon";
import "./styles.scss";
import type { RecentTasksCardProps } from "./types";

const RecentTasksCard = ({ doneTasks, onOlder, onNewer, canOlder, canNewer }: RecentTasksCardProps) => {
  return (
    <div >
    <div className="recentTasksCard">
      Recently completed tasks
      <div className="tasksList">
        {doneTasks.length === 0 && <div className="noTasks">No recently completed tasks.</div>}
        {doneTasks.map((t, i) => (
          <div className="taskItem" key={t.id ?? i}>
            <div className="taskName">
              <TaskIcon color="black" size={18} />
              {t.name}
            </div>
            <div className="taskDoneAt">{t.doneAt ? new Date(t.doneAt).toLocaleString() : ""}</div>
          </div>
        ))}

        <div className="pagination">
          <button onClick={onOlder} disabled={!canOlder} aria-label="Older Tasks">
            <span aria-hidden="true">&lt;</span> Older Tasks
          </button>
          <button onClick={onNewer} disabled={!canNewer} aria-label="Newer Tasks">
            Newer Tasks <span aria-hidden="true">&gt;</span>
          </button>
        </div>
      </div>
      </div>
    </div>
  );
}

export default RecentTasksCard;