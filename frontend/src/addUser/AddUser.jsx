import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { Link,useNavigate} from 'react-router-dom'
import toast from 'react-hot-toast';

const AddUser = () => {
  const navigate = useNavigate();
  const users = {
    name:"",
    email:"",
    address:"",
  };
  const [user, setuser] = useState(users)
  const inputHandler = (e) =>{
    const {name,value} =e.target

    setuser({...user,[name]:value})
  }

  

  const handleSubmit =async(e) =>{
    e.preventDefault()
    await axios.post("http://localhost:3000/user/register",user)
    navigate("/")
    .then((response)=>{
      toast.success(response.data.message,{position:"top-right"})
    })
    .catch((e)=>{
      console.log(e)
    })
  }
  return (
    <div>
      <h1>ADD NEW USER </h1>
      <Link to="/" >Back Home Page</Link>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:-</label>
        <input onChange={inputHandler} type="text" id="name" name="name" autoComplete='off' placeholder='Enter Your Name'/><br />
        <label htmlFor="email">email:-</label>
        <input onChange={inputHandler} type="text" id="email" name="email" autoComplete='off' placeholder='Enter Your email'/><br />
        <label htmlFor="address">address:-</label>
        <input onChange={inputHandler} type="text" id="address" name="address" autoComplete='off' placeholder='Enter Your address'/>
        <br />
        <button type='submit'>Submit</button>

      </form>
    </div>
  )
}

export default AddUser
