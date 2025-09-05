import { type FC, memo, useCallback } from "react"
import { sampleCompletedTasks, sampleTasks, type Task } from "./sampleTasks";
import Button from "./Button";

type RefreshProps = {
    setTodo: (t: Task[]) => void;
    setDone: (t: Task[]) => void;
};

const Refresh: FC<RefreshProps> = ({ setTodo, setDone }) => {

    const handleRefresh = useCallback(() => {
        setTodo(sampleTasks);
        setDone(sampleCompletedTasks);
    }, [setTodo, setDone]);

    return (
        <div className="md:flex-row w-full px-10 sm:px-20 py-5 flex flex-col items-start gap-2">
            <h1 className="text-3xl font-bold text-gray-800 grow mx-15 mt-12 ">Things to get done</h1>
            <Button className="rounded-lg bg-yellow-500 text-white border-transparent hover:bg-yellow-600 mx-15 mt-12" onClick={handleRefresh}>Refresh</Button>
        </div>
    );
};

export default memo(Refresh);