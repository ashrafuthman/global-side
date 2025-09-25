import type { Task } from "../../store";

export type RecentTasksCardProps = {
  doneTasks: Task[];
  onOlder: () => void;
  onNewer: () => void;
  canOlder: boolean;
  canNewer: boolean;
};
