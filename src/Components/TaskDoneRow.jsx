import React, { useContext } from 'react';
import { TaskContext } from './TaskContext';

function TaskDoneRow({id,title}) {

    const {done,todo,setTodo,setDone} = useContext(TaskContext);

    function handleUncheck() {
        const currTask = done.find(t => t.id == id);
        const newDoneTasks = done.filter(t => t.id != id);
        const newTasks =  [...todo,currTask];
        setTodo(newTasks);
        setDone(newDoneTasks);
    }

    return <>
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
    </>
}

export default TaskDoneRow