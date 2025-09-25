import type { Task, TaskStatus } from "../../store";

export type TaskListProps = {
  items: Task[];
  currentTaskId?: string;
  search: string;
  filter: TaskStatus | "all";
  onSearchChange: (s: string) => void;
  onFilterChange: (f: TaskStatus | "all") => void;
  onSelectTask: (id: string) => void;
};
