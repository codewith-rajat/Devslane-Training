import { type FC, memo } from "react"
import type { Task } from "./sampleTasks";
import NoTodo from "./NoTodo";
import TaskDoneRow from "./TaskDoneRow";

type TaskDoneProps = {
    done: Task[];
};

const TaskDone: FC<TaskDoneProps> = ({ done }) => {
    return (
        <div className='mt-10 ml-35 font-medium text-xl flex flex-col'>
            <h2>Things done</h2>
            <div>
                <ul>
                    {done.length === 0 ? (<NoTodo />) :
                        (done.map((task) => (
                            <TaskDoneRow {...task} key={task.id} />
                        )
                        ))}
                </ul>
            </div>
        </div>
    );
};

export default memo(TaskDone);