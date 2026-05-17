import { sampleTasks,sampleCompletedTasks } from './sampleData.js';
export default function Refresh({setTodo,setDone}){
    function handleRefresh(){
        setTodo(sampleTasks);
        setDone(sampleCompletedTasks);
    }
    return (
        <div className="md:flex-row w-full px-10 sm:px-20 py-5 flex flex-col items-start gap-2">
            <h1 className="text-3xl font-bold text-gray-800 grow mx-15 mt-12 ">Things to get done</h1>
            <button className="py-2 px-4 rounded-lg bg-yellow-400 hover:bg-yellow-500 text-white mt-12 mx-15" onClick={handleRefresh}>Refresh</button>
        </div>
    )
}