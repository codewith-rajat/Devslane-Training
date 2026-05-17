import { type FC, memo } from "react";
import NoTodo from "./NoTodo";
import TaskRow from "./TaskRow";
import AddTodo from "./AddTodo";
import type { Task } from "./sampleTasks";

type TaskToDoProps = {
  todo: Task[];
}

const TaskToDo: FC<TaskToDoProps> = ({todo}) => {

  return (
    <div className='mt-10 ml-35 font-medium text-xl flex flex-col'>
      <h2>Things to do</h2>
      <div>
        <ul>
          {todo.length === 0 ? <NoTodo /> : (
            todo.map((task) => (
              <TaskRow {...task} key={task.id} />
            )
            ))}
        </ul>
      </div>
      <AddTodo />
    </div>
  );
};

export default memo(TaskToDo);
