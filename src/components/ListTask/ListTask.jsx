
//import './ListTask.css'
import { useSelector} from 'react-redux';
import Task from '../task/Task';
const ListTask = () => {
    const tasks = useSelector((state) => state.toDoReducers.taskarray);
  return (
   <h3> <div>
  
    </div>
    {tasks.map((task, index) => <Task key={index} task={task} />)}
    </h3>
  );
}

export default ListTask