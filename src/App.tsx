import { type FC,memo } from "react"
import Navbar from "./Components/Navbar";
import TaskManager from "./Components/TaskManager";

const App: FC = () => {
    return (
      <div className='text-gray-900'>
      <Navbar />
      <TaskManager />
    </div>
    );
};

export default memo(App);