import React, { useState, useEffect } from 'react'
import Form from 'react-bootstrap/Form';
import { Button } from "react-bootstrap"
import axios from 'axios';
import { useNavigate } from "react-router-dom";

const Update = () => {

  const [fname, setFirstName] = useState('');
  const [lname, setLastName] = useState('');
  const [checkbox, setCheckBox] = useState(false);

  const [id, setID] = useState(null);
  const navigate = useNavigate();


  useEffect(() => {
    setID(localStorage.getItem('ID'))
    setFirstName(localStorage.getItem('First Name'));
    setLastName(localStorage.getItem('Last Name'));
    setCheckBox(localStorage.getItem('Valid'))
  }, []);
  
   console.log(checkbox)

 

  const  onSubmitUpdateForm = () => {
   
    axios.put(`https://646c9da27b42c06c3b2ba3db.mockapi.io/userdata/${id}`, {
      fname,
      lname,
      checkbox,
    })
    alert("Data Added Successfully")
    navigate("/")
    
  }

  return (
    <>
      <div style={{ width: "35%", margin: '0 auto' }}>
        <h1>User Details</h1>
        <Form>
          <Form.Group className="mb-3" >
            <Form.Label>First Name</Form.Label>
            <Form.Control type="text" placeholder="First Name" value={fname} onChange={(e) => setFirstName(e.target.value)} />

          </Form.Group>

          <Form.Group className="mb-3" >
            <Form.Label>Last Name</Form.Label>
            <Form.Control type="text" placeholder="Last Name" value={lname} onChange={(e) => setLastName(e.target.value)} />
          </Form.Group>

          <Form.Group className="mb-3" >
             <Form.Check type="checkbox" label="Check me out" checked={checkbox} />
             {checkbox}
          </Form.Group>

          <Button variant="primary" type='submit' style={{ width: "100%" }} onClick={onSubmitUpdateForm}>
            Submit
          </Button>
        </Form>
      </div>
    </>
  )
}

export default Update