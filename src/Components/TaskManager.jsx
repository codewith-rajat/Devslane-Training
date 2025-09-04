import { createContext, useEffect, useState } from 'react';
import TaskToDo from './TaskToDo';
import TaskDone from './TaskDone';
import { sampleCompletedTasks, sampleTasks } from './sampleData';
import Refresh from './Refresh';
import { TaskContext } from './TaskContext';

function TaskManager() {

    const savedTasksString = localStorage.getItem("todo") || JSON.stringify(sampleTasks);
    const savedTasks = JSON.parse(savedTasksString);

    const completedTasksString = localStorage.getItem("completed") || JSON.stringify(sampleCompletedTasks);
    const completedTasks = JSON.parse(completedTasksString);

    const [todo, setTodo] = useState(savedTasks);
    const [done, setDone] = useState(completedTasks);

    useEffect(() => {
        localStorage.setItem("todo", JSON.stringify(todo));
    }, [todo]);
    useEffect(() => {
        localStorage.setItem("completed", JSON.stringify(done));
    }, [done])

    return <>
        <div>
            <TaskContext.Provider value={{todo,setTodo,done,setDone}}>
            <Refresh setTodo={setTodo} setDone={setDone}></Refresh>
            <TaskToDo />
            <TaskDone />
            </TaskContext.Provider>
        </div>
    </>
}

export default TaskManager