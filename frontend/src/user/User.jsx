import React from 'react'
import "./User.css"
import { useEffect,useState } from 'react'
import axios from "axios"
import { Link } from 'react-router-dom'


const User = () => {
  const  [users, setusers] = useState([])

  useEffect(()=>{
    const fetchData = async()=>{
      try {
        const response = await axios.get("http://localhost:3000/user/all")
        setusers(response.data)
      } catch (error) {
        console.log("fetching data error",error)
      }
    }
    fetchData()
  },[])

  const deleteUser= async(userId) =>{
    await axios.delete(`http://localhost:3000/user/delete/${userId}`)
    .then((response)=>{
      setusers((prevuser)=>{
        prevuser.filter((user)=>user._id!==userId)
      })
    })
    .catch((e)=>{
      console.log(e)
    })
  }

  return (
    <div className='table'>
      <button><Link to = "/add" type="button" className="btn btn-warning">Add USER</Link></button>
      <table>
        <thead>
          <tr >
            <th scope='cols'>Sr.No</th>
            <th scope='cols'>Name</th>
            <th scope='cols'>Email</th>
            <th scope='cols'>Address</th>
            <th scope='cols'>Action</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user,index)=>{
            return(
              <tr>
                <td>{index+1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.address}</td>
                <td><button><Link to={`/update/`+user._id}>Update</Link></button> <button onClick={()=>deleteUser(user._id)}>Delete</button></td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

export default User
