import React from "react";
import TaskIcon from "../Icons/TaskIcon";
import type { TaskStatus } from "../../store";
import "./styles.scss";
import type { TaskListProps } from "./types";

const TaskList: React.FC<TaskListProps> = ({ items, currentTaskId, search, filter, onSearchChange, onFilterChange, onSelectTask }) => {
  return (
    <div className="taskList">
      <div className="controls">
        <input placeholder="Search by name or contract" value={search} onChange={(e) => onSearchChange(e.target.value)} />
        <select value={filter} onChange={(e) => onFilterChange(e.target.value as TaskStatus | "all")}>
          <option value="all">All</option>
          <option value="new">New</option>
          <option value="done">Done</option>
          <option value="escalated">Escalated</option>
          <option value="skipped">Skipped</option>
        </select>
      </div>

      <div className="list">
        {items.map((t) => {
          const statusClass = t.status === "done" ? "done" : t.status === "escalated" ? "escalated" : "other";
          return (
            <div key={t.id} onClick={() => onSelectTask(t.id)} className={`taskItem ${t.id === currentTaskId ? "current" : ""}`}>
              <div className="taskInfo">
                <TaskIcon color="black" size={16} />
                <div>
                  <div className="contractName">{t.contractNumber}</div>
                  <div className="taskName">{t.name}</div>
                </div>
              </div>
              <div className={`status ${statusClass}`}>{t.status}</div>
            </div>
          );
        })}
        {items.length === 0 && <div className="noTasks">No tasks match.</div>}
      </div>
    </div>
  );
};

export default TaskList;
