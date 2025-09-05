import { type FC, memo, useCallback, useContext } from "react"
import { TaskContext } from "./TaskContext";
import type { Task } from "./sampleTasks";

type TaskDoneRowProps = {
    id: number;
    title: string;
};

const TaskDoneRow: FC<TaskDoneRowProps> = ({ id, title }) => {

    const {todo,done,setTodo,setDone} = useContext(TaskContext)!;
    const handleUncheck = useCallback(() => {
        const currTask = done.find(t => t.id === id);
        const newDoneTasks = done.filter(t => t.id !== id);
        const newTasks = [...todo, currTask] as Task[];
        setTodo(newTasks);
        setDone(newDoneTasks);
    },[done,id,setDone,setTodo,todo]);

    return (
        <li className='flex items-start relative'>
            <div className='flex items-center h-5'>
                <input
                    className='w-4 h-4 accent-yellow-500'
                    type="checkbox"
                    onChange={handleUncheck}
                    checked={true} />
            </div>
            <div className='ml-3 text-sm'>
                <span className='font-medium text-gray-700'>{title}</span>
            </div>
        </li>
    );
};

export default memo(TaskDoneRow);