import React, { useContext, useState } from 'react';
import Button from './Button';
import AddTask from './AddTask';

function AddToDoButton() {

    const [addTask,setAddTask] = useState(true);
    function handleAdd() {
        setAddTask(!addTask);
    }
    
    return <>
        <div>
            {addTask && (<Button
                onClick={handleAdd}
                className="rounded-full text-white bg-yellow-500 border-transparent hover:bg-yellow-600">
                + Add a todo
            </Button>)}
        </div>
        {!addTask && (
            <div className='mt-4 rounded-md shadow-sm px-6 py-5 border border-gray-100 max-w-6xl'>
                <AddTask  addTask={addTask} setAddTask={setAddTask} />
            </div>
        )}
    </>
}

export default AddToDoButton