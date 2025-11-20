import { useSelector } from 'react-redux';
import { useState } from 'react';
import Task from '../task/Task';
import { Button } from 'react-bootstrap';

const ListTask = () => {
  const tasks = useSelector((state) => state.toDoReducers.taskarray);
  const [filter, setFilter] = useState("ALL");

  const getFilteredTasks = () => {
    if (filter === "Done") {
      return tasks.filter((tsk) => tsk.isDone === true);
    }
    if (filter === "Undone") {
      return tasks.filter((tsk) => tsk.isDone === false);
    }
    return tasks; // ALL
  };

  return (
    <div>

      <div>
        <Button 
          variant="info" 
          className="m-3"
          onClick={() => setFilter("ALL")}
        >
          All
        </Button>

        <Button 
          variant="success" 
          className="m-3"
          onClick={() => setFilter("Done")}
        >
          Done
        </Button>

        <Button 
          variant="warning" 
          className="m-3"
          onClick={() => setFilter("Undone")}
        >
          Undone
        </Button>
      </div>

      {getFilteredTasks().map((task, index) => (
        <Task key={index} task={task} />
      ))}
    </div>
  );
};

export default ListTask;
