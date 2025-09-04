import { useContext } from 'react';
import { TaskContext } from './TaskContext';

function TaskRow({id,title}) {

    const {done,todo,setTodo,setDone} = useContext(TaskContext);

    function handleCheck() {
        const currrTask = todo.find(t => t.id == id);
        const newTasks = todo.filter(t => t.id!=id);
        const newCompleted = [currrTask,...done];
        setDone(newCompleted);
        setTodo(newTasks);
    }

    return <>
        <li className='flex items-start relative'>
            <div className='flex items-center h-5'>
                <input
                    className='w-4 h-4 accent-yellow-500'
                    type="checkbox"
                    onChange={handleCheck} 
                    checked={false} />
            </div>
            <div className='ml-3 text-sm'>
                <span className='font-medium text-gray-700'>{title}</span>
            </div>
        </li>
    </>
}

export default TaskRow