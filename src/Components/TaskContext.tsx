import { createContext } from "react";
import type { Task } from "./sampleTasks";

type TaskContextType = {
    todo: Task[],
    setTodo: (t: Task[])=>void
    done: Task[],
    setDone: (t: Task[])=>void
}

export const TaskContext = createContext<TaskContextType | undefined>(undefined);