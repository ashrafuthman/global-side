import { configureStore, createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type TaskStatus = "new" | "done" | "escalated" | "skipped";
export type Task = {
  id: string;
  contractNumber: string;
  name: string;
  status: TaskStatus;
  ocrBirthdate?: string;
  sex?: string | undefined;
  address?: string;
  createdAt: string;
  doneAt?: string | null;
  notes?: string;
};

const sampleTasks: Task[] = [
  {
    id: "t1",
    contractNumber: "C-10001",
    name: "Anna Müller",
    status: "new",
    ocrBirthdate: "01.01.2017",
    sex: "female",
    address: "Hauptstr. 1, 70173 Stuttgart",
    createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
  },
  {
    id: "t2",
    contractNumber: "C-10002",
    name: "Max Mustermann",
    status: "done",
    ocrBirthdate: "24.09.1999",
    sex: "male",
    address: "Schlossstr. 20, 70174 Stuttgart",
    createdAt: new Date(Date.now() - 1000 * 60 * 200).toISOString(),
    doneAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    notes: "Checked",
  },
  {
    id: "t3",
    contractNumber: "C-10003",
    name: "Sara Lee",
    status: "escalated",
    ocrBirthdate: "15.03.2012",
    sex: "female",
    address: "Markt 5, 70176 Stuttgart",
    createdAt: new Date(Date.now() - 1000 * 60 * 400).toISOString(),
    doneAt: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  },
  {
    id: "t4",
    contractNumber: "C-10004",
    name: "John Doe",
    status: "new",
    ocrBirthdate: "11.11.2010",
    sex: "male",
    address: "Bergstr. 9, 70178 Stuttgart",
    createdAt: new Date().toISOString(),
  },
  {
    id: "t5",
    contractNumber: "C-10005",
    name: "Fatima Khaled",
    status: "done",
    ocrBirthdate: "07.07.2008",
    sex: "female",
    address: "Rosenweg 12, 70179 Stuttgart",
    createdAt: new Date(Date.now() - 1000 * 60 * 400).toISOString(),
    doneAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
  {
    id: "t6",
    contractNumber: "C-10006",
    name: "Fatima Khaled 2",
    status: "done",
    ocrBirthdate: "07.07.2008",
    sex: "female",
    address: "Rosenweg 12, 70179 Stuttgart",
    createdAt: new Date(Date.now() - 1000 * 60 * 400).toISOString(),
    doneAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
  },
];

type AppState = {
  tasks: Task[];
  currentIndex: number;
  search: string;
  filter: TaskStatus | "all";
  recentPage: number;
};

const initialState: AppState = {
  tasks: sampleTasks,
  currentIndex: 0,
  search: "",
  filter: "all",
  recentPage: 0,
};

const wrapNextIndex = (currentIndex: number, length: number) => {
  if (length === 0) return 0;
  const next = currentIndex + 1;
  return next >= length ? 0 : next;
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setTasks(state, action: PayloadAction<Task[]>) {
      state.tasks = action.payload;
      if (state.currentIndex >= state.tasks.length) state.currentIndex = Math.max(0, state.tasks.length - 1);
    },
    updateTask(state, action: PayloadAction<{ id: string; patch: Partial<Task> }>) {
      const { id, patch } = action.payload;
      state.tasks = state.tasks.map((t) => (t.id === id ? { ...t, ...patch } : t));
    },
    markDone(state, action: PayloadAction<{ id: string }>) {
      const now = new Date().toISOString();
      state.tasks = state.tasks.map((t) => (t.id === action.payload.id ? { ...t, status: "done", doneAt: now } : t));
      state.currentIndex = wrapNextIndex(state.currentIndex, state.tasks.length);
    },
    markEscalated(state, action: PayloadAction<{ id: string; note?: string }>) {
      const now = new Date().toISOString();
      state.tasks = state.tasks.map((t) =>
        t.id === action.payload.id ? { ...t, status: "escalated", doneAt: now, notes: (t.notes ?? "") + (action.payload.note ? ` | ${action.payload.note}` : "") } : t
      );
      state.currentIndex = wrapNextIndex(state.currentIndex, state.tasks.length);
    },
    markSkipped(state, action: PayloadAction<{ id: string }>) {
      state.tasks = state.tasks.map((t) => (t.id === action.payload.id ? { ...t, status: "skipped" } : t));
      state.currentIndex = wrapNextIndex(state.currentIndex, state.tasks.length);
    },
    rejectTask(state, action: PayloadAction<{ id: string }>) {
      state.tasks = state.tasks.map((t) => (t.id === action.payload.id ? { ...t, status: "escalated", notes: (t.notes ?? "") + " | Rejected by operator" } : t));
      state.currentIndex = wrapNextIndex(state.currentIndex, state.tasks.length);
    },
    addMissingInfo(state, action: PayloadAction<{ id: string; text: string }>) {
      const { id, text } = action.payload;
      state.tasks = state.tasks.map((t) => (t.id === id ? { ...t, notes: (t.notes ?? "") + (t.notes ? " | " : "") + text } : t));
    },

    setCurrentIndex(state, action: PayloadAction<number>) {
      const idx = action.payload;
      state.currentIndex = Math.max(0, Math.min(idx, Math.max(0, state.tasks.length - 1)));
    },
    startQueue(state) {
      state.currentIndex = 0;
    },
    setSearch(state, action: PayloadAction<string>) {
      state.search = action.payload;
    },
    setFilter(state, action: PayloadAction<TaskStatus | "all">) {
      state.filter = action.payload;
    },

    setRecentPage(state, action: PayloadAction<number>) {
      state.recentPage = Math.max(0, action.payload);
    },
    nextRecentPage(state) {
      state.recentPage = state.recentPage + 1;
    },
    prevRecentPage(state) {
      state.recentPage = Math.max(0, state.recentPage - 1);
    },
  },
});

export const {
  setTasks,
  updateTask,
  markDone,
  markEscalated,
  markSkipped,
  rejectTask,
  addMissingInfo,
  setCurrentIndex,
  startQueue,
  setSearch,
  setFilter,
  setRecentPage,
  nextRecentPage,
  prevRecentPage,
} = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
