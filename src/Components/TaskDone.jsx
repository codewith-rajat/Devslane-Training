import { useContext } from 'react';
import NoTodo from './NoTodo';
import TaskDoneRow from './TaskDoneRow';
import { TaskContext } from './TaskContext';

function TaskDone() {

    const {done} = useContext(TaskContext);

    return <>
        <div className='mt-10 ml-35 font-medium text-xl flex flex-col'>
            Things done
            <div>
                <ul>
                    {done && done.length == 0 ? (<NoTodo />) :
                        (done.map((task,id) => (
                            <TaskDoneRow {...task} key={id}/>
                        )
                        ))}
                </ul>
            </div>
        </div>
    </>
}

export default TaskDone