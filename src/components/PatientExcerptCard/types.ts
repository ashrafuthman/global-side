import type { Task } from "../../store";


export type PatientExcerptCardProps = {
  task: Task;
  onSaveDetails: (patch: Partial<Task>) => void;
};
