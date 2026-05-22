import React,{useEffect, useState} from 'react'
import Table from 'react-bootstrap/Table';
import axios from 'axios';
import { Button } from 'react-bootstrap';
import { useParams,Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";
import Form from 'react-bootstrap/Form';


const Read = () => {

  const navigate = useNavigate();

  
  let[userData,setUserData] = useState([])

  useEffect(() => {
       axios.get(`https://646c9da27b42c06c3b2ba3db.mockapi.io/userdata`).then((response) => {
        setUserData(response.data)
       })
  },[])

  let updateUserData = (data) => {
      let iddata  = data;
      console.log(iddata)
      console.log(userData)
      let singUserData =  userData.filter((s) => s.id === iddata)
      
      let objData = Object.assign({},...singUserData)
      
      let {id, fname , lname,isVlaid} = objData
      window.localStorage.setItem('ID', id);
      window.localStorage.setItem('First Name', fname);
      window.localStorage.setItem('Last Name', lname);
      window.localStorage.setItem('Valid', isVlaid);

  } 
  
  let redirectToCreate = () => {
    navigate("/Create")
  }

  const getData = () => {
    axios.get(`https://646c9da27b42c06c3b2ba3db.mockapi.io/userdata`)
        .then((getData) => {
          setUserData(getData.data);
         })
}

  let onDeleteUser = (id) => {
       axios.delete(`https://646c9da27b42c06c3b2ba3db.mockapi.io/userdata/${id}`)
       alert("User Data Deleted Successfully")
       getData()
  }

  return (
    <>
    <div style={{width:"40%",margin:'0 auto'}}>
        <div className="flex-row p-2">
        <h1>User Data List</h1>
        <Button variant="primary" onClick={redirectToCreate}>
              Add New Data
        </Button>
        </div>
    <Table striped bordered hover >
      <thead>
        <tr>
          <th>Sr</th>
          
          <th>First Name</th>
          <th>Last Name</th>
          <th>Valid</th>
          <th style={{textAlign:'center'}}>Action</th>
        </tr>
      </thead>
      <tbody>
        {userData.map((itemData,index) => {
           return (
            <tr key={itemData.id}>
            <td>{index +  1}</td>
            <td>{itemData.fname}</td>
            <td>{itemData.lname}</td>
            <td>
              {itemData.isVlaid ?  <span style={{color:"green",fontWeight:"600"}}>Valid User</span> : <span style={{color:"red",fontWeight:"600"}}>Invalide User</span>}

            </td>

            <td style={{textAlign:'center'}}>
                <Link variant="secondary " style={{margin:"10px"}} onClick={() => updateUserData(itemData.id)} to='/update'>Update </Link>
            <Button variant="danger" onClick={() => onDeleteUser(itemData.id)}>Delete </Button>
            </td>
             </tr>
           )
        })}
       
      </tbody>
    </Table>
    </div>
    </>
  )
}

export default Read