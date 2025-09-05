import { useEffect, useMemo, useState, type FC } from "react";
import { sampleCompletedTasks, sampleTasks, type Task } from "./sampleTasks"; 
import { TaskContext } from "./TaskContext"; import TaskToDo from "./TaskToDo"; 
import Refresh from "./Refresh"; 
import TaskDone from "./TaskDone"; 

type TaskManagerProps = {}; 

const TaskManager: FC<TaskManagerProps> = (props) => { 
    
    const savedTasksString = localStorage.getItem("todo") || JSON.stringify(sampleTasks); 
    const savedTasks = JSON.parse(savedTasksString) as Task[]; 
    
    const completedTasksString = localStorage.getItem("completed") || JSON.stringify(sampleCompletedTasks); 
    const completedTasks = JSON.parse(completedTasksString) as Task[]; 
    
    const [todo, setTodo] = useState<Task[]>(savedTasks); 
    const [done, setDone] = useState<Task[]>(completedTasks); 
    
    useEffect(() => { 
        localStorage.setItem("todo", JSON.stringify(todo)); 
    }, [todo]); 
    useEffect(() => { 
        localStorage.setItem("completed", JSON.stringify(done)); 
    }, [done]); 

    const contextValue = useMemo(() => ({ todo, setTodo, done, setDone }), [todo, done]);
    
    return (
        <div> 
            <TaskContext.Provider value={contextValue}> 
            <Refresh setTodo={setTodo} setDone={setDone} /> 
            <TaskToDo todo={todo} /> <TaskDone done={done} /> 
            </TaskContext.Provider> 
        </div>
    ); 
}; 
export default TaskManager;