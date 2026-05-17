import NoTodo from './NoTodo';
import AddToDoButton from './AddToDoButton';
import TaskRow from './TaskRow';
import { useContext } from 'react';
import { TaskContext } from './TaskContext';

function TaskToDo() {

    const {todo} = useContext(TaskContext);

    return <>
        <div className='mt-10 ml-35 font-medium text-xl flex flex-col'>
            <h1>Things to do</h1>
            <div>
                <ul>
                    {todo.length == 0 ? <NoTodo /> : (
                        todo.map((task,id) => (
                            <TaskRow {...task} key={id}/>
                        )
                        ))}
                </ul>
            </div>
            <AddToDoButton />
        </div>
    </>
}

export default TaskToDo