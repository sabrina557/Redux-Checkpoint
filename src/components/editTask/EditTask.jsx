import React, { useState } from 'react';
import { Form } from 'react-bootstrap';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import { useDispatch } from 'react-redux';
import { editTask } from '../../JS/Actions/toDoAction';

function EditTask({ task } ) {
 const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [descriptionToEdit, setDescriptionToEdit] = useState("");
const handleEditTask = (e)=>{
    e.preventDefault()
    dispatch(editTask(task.id, descriptionToEdit));
}

return (
    <>
      <Button variant="primary" onClick={handleShow}>
        Edit
      </Button>

      <Modal
        show={show}
        onHide={() => setShow(false)}
        dialogClassName="modal-90w"
        aria-labelledby="example-custom-modal-styling-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="example-custom-modal-styling-title"> Edit Your Task   </Modal.Title>

        </Modal.Header>

        <Modal.Body>
          <Form className="row" onSubmit={handleEditTask}>
            <Form.Group className="col-8 m-auto">
              <Form.Control
                type='text'
                required
                value={descriptionToEdit}
                onChange={(e) => setDescriptionToEdit(e.target.value)}
                placeholder="Edit your task description"
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose} className='mx-1'>
            Close
          </Button>
          <Button variant="success" className='mx-1' onClick={handleEditTask} >
            Save change
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}

export default EditTask;