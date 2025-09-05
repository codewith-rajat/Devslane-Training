import { type FC, memo, useCallback, useContext } from "react"
import { TaskContext } from "./TaskContext";
import type { Task } from "./sampleTasks";
import { ImCross } from "react-icons/im";

type TaskRowProps = {
    id: number;
    title: string
};

const TaskRow: FC<TaskRowProps> = ({ id, title }) => {

    const {todo,done,setTodo,setDone} = useContext(TaskContext)!;
    const handleCheck = useCallback(()=> {
        const currTask = todo.find(t => t.id === id);
        const newTasks = todo.filter(t => t.id !== id);
        const newCompletedTasks = [...done,currTask] as Task[];
        setTodo(newTasks);
        setDone(newCompletedTasks);
    },[todo,done,id,setTodo,setDone]);

    const handleRemove =useCallback(() => {
        const afterRemoveTasks = todo.filter(t => t.id !== id);
        setTodo(afterRemoveTasks);
    },[todo,id,setTodo]);

    return (
        <li className='flex items-start relative'>
            <div className='flex items-center h-5'>
                <input
                    className='w-4 h-4 accent-yellow-500'
                    type="checkbox"
                    onChange={handleCheck}
                    checked={false} />
            </div>
            <div className='ml-3 text-sm flex items-center space-x-2'>
                <span className='font-medium text-gray-700'>{title}</span>
                <button className="text-yellow-500 cursor-pointer" onClick={handleRemove}><ImCross /></button>
            </div>
        </li>
    );
};

export default memo(TaskRow);