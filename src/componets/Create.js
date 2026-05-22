import React,{useState} from 'react'
import Form from 'react-bootstrap/Form';
import {Button } from "react-bootstrap"
import axios from 'axios';
import { useNavigate } from "react-router-dom";

function Create() {

    let [userData ,setUserData] = useState({fname: "", lname:"",isVlaid:false})
    const navigate = useNavigate();

    console.log(userData)

    const handleChange = (e) => {
        setUserData({
            ...userData, 
           
            [e.target.name] : e.target.value ,
            isVlaid : e.target.checked 
        })

       console.log(userData)
        
    }
    const onSubmitForm = () => {
        axios.post(`https://646c9da27b42c06c3b2ba3db.mockapi.io/userdata`,{
            ...userData,
        })
        alert("Data Added Successfully")
   

        setUserData({
            fname:"",
            lname:"",
            isValid:false
        })

        navigate("/")
      
    }

  

    let {fname, lname ,isValid}  = userData

    return (
        <>
         
        <div style={{width:"35%",margin:'0 auto'}}>
            <h1>User Details</h1>
         
            <Form>
                <Form.Group className="mb-3" >
                    <Form.Label>First Name</Form.Label>
                    <Form.Control type="text" placeholder="First Name"   value={fname} name="fname" onChange={handleChange}/>
                   
                </Form.Group>

                <Form.Group className="mb-3" >
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control type="text" placeholder="Last Name"   value={lname} name="lname" onChange={handleChange}/>
                </Form.Group>

                <Form.Group className="mb-3" >
                    <Form.Check type="checkbox" label="Check me out" checked={isValid} name="isVlaid"  onChange={handleChange} />
                </Form.Group>
               
               
                <Button variant="primary" style={{width:"100%"}} onClick={onSubmitForm}>
                    Submit
                </Button>
            </Form>
            </div>
        </>
    )
}

export default Create