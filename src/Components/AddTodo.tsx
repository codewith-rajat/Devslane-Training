import { type FC, memo, useState } from "react"
import Button from "./Button";
import AddTodoInput from "./AddTodoInput";


const AddTodo: FC = () => {

    const [addTask, setAddTask] = useState<boolean>(true);
    const toggleAdd = () => {
        setAddTask(!addTask);
    }

    return (
        <div>
            {addTask && <Button
                className="rounded-full text-white bg-yellow-500 border-transparent hover:bg-yellow-600"
                onClick={toggleAdd}
            >
                + Add a todo
            </Button>}
            {!addTask && (
                <div className='mt-4 rounded-md shadow-sm px-6 py-5 border border-gray-100 max-w-6xl'>
                    <AddTodoInput addTask={addTask} setAddTask={setAddTask} />
                </div>
            )}
        </div>
    );
};

export default memo(AddTodo);