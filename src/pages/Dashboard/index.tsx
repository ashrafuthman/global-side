import TaskHeader from "../../components/TaskHeader";
import PatientExcerptCard from "../../components/PatientExcerptCard";
import AddMissingInfoCard from "../../components/AddMissingInfoCard";
import StatsRow from "../../components/StatsRow";
import ActionRow from "../../components/ActionRow";
import ProgressCard from "../../components/ProgressCard";
import WeatherCard from "../../components/WeatherCard";
import RecentTasksCard from "../../components/RecentTasksCard";
import TaskList from "../../components/TaskList";
import type { Task, TaskStatus } from "../../store";
import "./styles.scss";

type HeaderModel = { tasksDoneLastHour: number; goal: number; onStartQueue: () => void };
type StatsModel = { total: number; counts: Record<string, number> };
type TaskListModel = {
  items: Task[];
  currentTaskId?: string;
  search: string;
  filter: TaskStatus | "all";
  onSearchChange: (s: string) => void;
  onFilterChange: (f: TaskStatus | "all") => void;
  onSelectTask: (id: string) => void;
};
type ProgressModel = { percent: number; tasksDone: number; goal: number };
type RecentModel = { items: Task[]; canOlder: boolean; canNewer: boolean; onOlder: () => void; onNewer: () => void };

type Props = {
  header: HeaderModel;
  stats: StatsModel;
  taskList: TaskListModel;
  currentTask?: Task;
  onSaveDetails?: (patch: Partial<Task>) => void;
  onAddMissing?: (text: string) => void;
  onReject?: () => void;
  onComplete?: () => void;
  onEscalate?: () => void;
  onSkip?: () => void;
  progress?: ProgressModel;
  recent?: RecentModel;
};

export default function Dashboard({
  header,
  stats,
  taskList,
  currentTask,
  onSaveDetails,
  onAddMissing,
  onReject,
  onComplete,
  onEscalate,
  onSkip,
  progress,
  recent,
}: Props) {


  return (
    <>
      <div className="taskContainer" style={{ borderRadius: "8px", paddingBottom: "24px", boxShadow: "0px 1px 5px 0px #0000001F, 0px 2px 2px 0px #00000024, 0px 3px 1px -2px #00000033", flex: 1, minWidth: "280px" }}>
        <TaskHeader tasksDoneLastHour={header.tasksDoneLastHour} goal={header.goal} startQueue={header.onStartQueue} />
        <div style={{ padding: "16px 24px" }}>
          {currentTask && onSaveDetails && <PatientExcerptCard task={currentTask} onSaveDetails={onSaveDetails} />}
          {currentTask && onAddMissing && <AddMissingInfoCard onSave={onAddMissing} />}
          <StatsRow total={stats.total} counts={stats.counts} />
          {currentTask && onReject && onComplete && onEscalate && onSkip && (
            <ActionRow onReject={onReject} onComplete={onComplete} onEscalate={onEscalate} onSkip={onSkip} />
          )}
          <TaskList {...taskList} />
        </div>
      </div>

      <div className="rightColumn">
        <div className="topWidgets">
          {progress && (
            <ProgressCard
              percent={progress.percent}
              size={149}
              thickness={12}
              tasksDone={progress.tasksDone}
              goal={progress.goal}
            />
          )}
          <WeatherCard />
        </div>

        {recent && (
          <RecentTasksCard
            doneTasks={recent.items}
            onOlder={recent.onOlder}
            onNewer={recent.onNewer}
            canOlder={recent.canOlder}
            canNewer={recent.canNewer}
          />
        )}
      </div>
    </>
  );
}