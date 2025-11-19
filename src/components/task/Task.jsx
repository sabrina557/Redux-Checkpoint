import React from 'react';
import { Accordion, Button } from 'react-bootstrap';
import "./Task.css";
import { useDispatch } from 'react-redux';
import { deleteTask } from '../../JS/Actions/toDoAction';
import EditTask from "../editTask/EditTask";
import { doneTask } from '../../JS/Actions/toDoAction';
const Task = ({task}) => {
  const dispatch = useDispatch();

  return (
    <div>
      <Accordion>
          <Accordion.Item key={String(task.id)} eventKey={String(task.id)}>
            <Accordion.Header> <h3 style ={task.isDone ? {textDecoration: "line-through"} : {}}>{task.description}</h3></Accordion.Header>
            <Accordion.Body>
              <div>
              <EditTask task={task}/>
                <Button variant="success" className='mx-1' onClick={() => dispatch(doneTask(task.id))}>Done</Button>
                
                <Button
                  variant="danger"
                  className='mx-1'
                  onClick={() => dispatch(deleteTask(task.id))}
                >
                  Delete
                </Button>
                <Button variant="primary" className='mx-1' onClick={() => dispatch(doneTask(task.id))}>
                  {task.isDone ? "UnDone" : "Done"}
                 </Button>
              </div>
            </Accordion.Body>
          </Accordion.Item>
        
      </Accordion>
    </div>
  );
};

export default Task;