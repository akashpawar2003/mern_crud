import axios from 'axios';
import React from 'react'
import { useState } from 'react';
import { Link,useNavigate,useParams} from 'react-router-dom'
import  toast  from 'react-hot-toast';
import { useEffect } from 'react';

const UpdateUser = () => {
  const navigate = useNavigate();
  const {id} = useParams();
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

  useEffect(()=>{
    axios.get(`http://localhost:3000/user/get/${id}`)
    .then((response)=>{
      setuser(response.data)
    })
    .catch((e)=>{
      console.log(e)
    })
  },[id])

  const handleSubmit =async(e) =>{
    e.preventDefault()
    await axios.put(`http://localhost:3000/user/update/${id}`,user)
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
      <h1>Update USER </h1>
      <Link to="/" >Back Home Page</Link>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:-</label>
        <input onChange={inputHandler} type="text" id="name" value={user.name} name="name" autoComplete='off' placeholder='Enter Your Name'/><br />
        <label htmlFor="email">email:-</label>
        <input value={user.email} onChange={inputHandler} type="text" id="email" name="email" autoComplete='off' placeholder='Enter Your email'/><br />
        <label htmlFor="address">address:-</label>
        <input value={user.address} onChange={inputHandler} type="text" id="address" name="address" autoComplete='off' placeholder='Enter Your address'/>
        <br />
        <button type='submit'>Submit</button>

      </form>
    </div>
  )
}

export default UpdateUser
