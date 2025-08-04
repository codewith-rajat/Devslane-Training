import React from 'react';

function TaskManager() {
    return <>
        <div>
            <div className='text-3xl font-bold mt-12 mx-35 '>
                Things to get done
            </div>
            <div className='mt-10 ml-35 font-medium text-xl flex flex-col'>
                Things to do
                <div>
                <button className='bg-yellow-500 text-white px-3 py-2 text-sm font-medium rounded-full border border-transparent shadow-sm hover:bg-yellow-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 mt-5'>+ Add a todo</button>
                </div>
                <div className='font-medium text-lg mt-5'>
                    Things done
                </div>
            </div>
        </div>
    </>
}

export default TaskManager