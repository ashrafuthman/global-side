import { useEffect, useMemo } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";

import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch, Task } from "./store";
import {
  updateTask as updateTaskAction,
  markDone as markDoneAction,
  markEscalated as markEscalatedAction,
  markSkipped as markSkippedAction,
  rejectTask as rejectTaskAction,
  addMissingInfo as addMissingInfoAction,
  setCurrentIndex as setCurrentIndexAction,
  startQueue as startQueueAction,
  setSearch as setSearchAction,
  setFilter as setFilterAction,
  nextRecentPage as nextRecentPageAction,
  prevRecentPage as prevRecentPageAction,
  setRecentPage as setRecentPageAction,
} from "./store";

export default function App() {
  const dispatch = useDispatch<AppDispatch>();
  const app = useSelector((s: RootState) => s.app);

  const tasks = app.tasks;
  const currentIndex = app.currentIndex;
  const currentTask = tasks[currentIndex];
  const search = app.search;
  const filter = app.filter;
  const recentPage = app.recentPage;

  const goal = 200;

  const counts = useMemo(() => {
    const count: Record<string, number> = { new: 0, done: 0, escalated: 0, skipped: 0 };
    tasks.forEach((task) => (count[task.status] = (count[task.status] ?? 0) + 1));
    return count;
  }, [tasks]);

  const tasksDoneLastHour = useMemo(() => {
    const oneHour = 1000 * 60 * 60;
    const now = Date.now();
    return tasks.filter((task) => task.doneAt && now - new Date(task.doneAt).getTime() <= oneHour).length;
  }, [tasks]);

  const percent = Math.min(100, Math.round((tasksDoneLastHour / goal) * 100));

  const filteredTasks = useMemo(() => {
    return tasks.filter((t) => {
      const query = search.trim().toLowerCase();
      const matchesSearch = query === "" || t.name.toLowerCase().includes(query) || t.contractNumber.toLowerCase().includes(query);
      const matchesFilter = filter === "all" ? true : t.status === filter;
      return matchesSearch && matchesFilter;
    });
  }, [tasks, search, filter]);

  const doneTasksAll = useMemo(
    () => tasks.filter((task) => task.status === "done").sort((a, b) => (b.doneAt ?? "").localeCompare(a.doneAt ?? "")),
    [tasks]
  );
  const pageSize = 5;
  const totalRecentPages = Math.max(1, Math.ceil(doneTasksAll.length / pageSize));

  useEffect(() => {
    if (recentPage > totalRecentPages - 1) dispatch(setRecentPageAction(Math.max(0, totalRecentPages - 1)));
  }, [recentPage, totalRecentPages, dispatch]);

  const recentPageTasks = doneTasksAll.slice(recentPage * pageSize, (recentPage + 1) * pageSize);

  const handleStartQueue = () => {
    dispatch(startQueueAction());
  
  };
  const handleSelectTask = (id: string) => {
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx >= 0) {
      dispatch(setCurrentIndexAction(idx));
    
    }
  };
  const handleUpdateTask = (id: string, patch: Partial<Task>) => dispatch(updateTaskAction({ id, patch }));
  const handleMarkDone = (id: string) => { dispatch(markDoneAction({ id })); };
  const handleMarkEscalated = (id: string) => { dispatch(markEscalatedAction({ id })); };
  const handleMarkSkip = (id: string) => { dispatch(markSkippedAction({ id })); };
  const handleReject = (id: string) => { dispatch(rejectTaskAction({ id })); };
  const handleAddMissing = (text: string) => { if (!currentTask) return; dispatch(addMissingInfoAction({ id: currentTask.id, text })); };
  const handleOlder = () => { if (recentPage < totalRecentPages - 1) dispatch(nextRecentPageAction()); };
  const handleNewer = () => { if (recentPage > 0) dispatch(prevRecentPageAction()); };

  return (
    <div className="App" style={{ display: "flex", height: "100vh", width: "100vw" }}>
      <Sidebar />
      <div style={{ margin: 0, padding: "16px 24px", flex: 1 }}>
        <Header username="Alex Azubi" role="Taskmanager" />
        <div className="content" style={{ display: "flex", gap: "24px", width: "100%", flexWrap: "wrap" }}>
            <Dashboard
              header={{ tasksDoneLastHour, goal, onStartQueue: handleStartQueue }}
              stats={{ total: tasks.length, counts }}
              taskList={{
                items: filteredTasks,
                currentTaskId: currentTask?.id,
                search,
                filter,
                onSearchChange: (s) => dispatch(setSearchAction(s)),
                onFilterChange: (f) => dispatch(setFilterAction(f)),
                onSelectTask: handleSelectTask,
              }}
              currentTask={currentTask}
              onSaveDetails={(patch) => currentTask && handleUpdateTask(currentTask.id, patch)}
              onAddMissing={handleAddMissing}
              onReject={() => currentTask && handleReject(currentTask.id)}
              onComplete={() => currentTask && handleMarkDone(currentTask.id)}
              onEscalate={() => currentTask && handleMarkEscalated(currentTask.id)}
              onSkip={() => currentTask && handleMarkSkip(currentTask.id)}
              progress={{ percent, tasksDone: tasksDoneLastHour, goal }}
              recent={{
                items: recentPageTasks,
                canOlder: recentPage < totalRecentPages - 1,
                canNewer: recentPage > 0,
                onOlder: handleOlder,
                onNewer: handleNewer,
              }}
            />
        </div>

        <style>{`
          .App > div:last-child {
            overflow-y: auto;
            min-height: 0;
            -webkit-overflow-scrolling: touch;
          }
          @media (max-width: 1200px) {
            .content {
              flex-direction: column; /* stack columns */
            }

            .content > * {
              width: 100% !important; /* force each child to take full width */
            }

            .rightColumn {
              width: 100% !important;
              display: block; /* ensures it behaves as a block in column layout */
            }
          }

        `}</style>
      </div>
    </div>
  );
}