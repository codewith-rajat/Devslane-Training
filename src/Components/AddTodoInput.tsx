import { type ChangeEvent, type FC, useContext, useState } from "react"
import { TaskContext } from "./TaskContext";
import Button from "./Button";

type AddTodoInputProps = {
    addTask: boolean;
    setAddTask: (t: boolean) => void
};

const AddTodoInput: FC<AddTodoInputProps> = ({ addTask,setAddTask }) => {

    const { setTodo, todo } = useContext(TaskContext)!;
    const [ task,setTask ] = useState<string>('');

    const handleChange = (event: ChangeEvent<HTMLInputElement>) =>{
        setTask(event.target.value);
    }

    const handleAddTask = () => {
        if(!task.trim()) return;

        const newTask = {
            id: Date.now(),
            title: task.trim()
        };

        setTask('');
        const updatedTodo = [...todo,newTask];
        setTodo(updatedTodo);
        setAddTask(!addTask);
    }

    const handleCancel = () => {
        setAddTask(!addTask);
    }

    return (<>
        <h3 className='text-lg font-medium'>Create a todo</h3>
        <input 
            className='w-full text-sm font-normal border block sm:max-w-xs p-2 mt-4 rounded-md shadow-sm border-gray-300'
            type="text"
            placeholder='Write an article about XState'
            value={task}
            onChange={handleChange}
             />
        <Button
            onClick={handleAddTask}
            className='rounded-lg bg-yellow-500 text-white border-transparent hover:bg-yellow-600'>Save</Button>
        <Button
            onClick={handleCancel}
            className='bg-white ml-4 text-black rounded-lg border-gray-300'>Cancel</Button>
    </>
    );
};

export default AddTodoInput;