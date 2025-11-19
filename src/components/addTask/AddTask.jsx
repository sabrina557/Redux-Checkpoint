import { Button, Form, Col } from 'react-bootstrap';
import "./AddTask.css";
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../../JS/Actions/toDoAction';
const AddTask = () => {
    const [newdescription, setnewDescription] = useState("");
    const dispatch = useDispatch();
    const handleAddTask = (e) => {
      e.preventDefault();
      console.log("add task clicked");
      dispatch(addTask({ id: Date.now(), description: newdescription.trim(), isDone: false }));
    };
  return (
    <div>


  <Form className='row' onSubmit={handleAddTask}>
        <Form.Group as={Col} md="4" controlId="validationCustom01">
          <Form.Control
            required
            type="text"
            placeholder="Description of your task"
            value={newdescription}
            onChange={(e) => setnewDescription(e.target.value)} />
      
    
        </Form.Group>
       
      <Button variant="primary" type="submit" className='col-4' style={{ width: "100px", height: "35px" }}>Submit form</Button>
    </Form>



    </div>
  );
};

export default AddTask