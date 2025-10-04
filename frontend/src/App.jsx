import { useState } from 'react'
import './App.css'
import User from './user/User.Jsx'
import {RouterProvider,createBrowserRouter} from "react-router-dom"
import AddUser from './addUser/AddUser'
import UpdateUser from "./updateUser/UpdateUser"
function App() {
  const route = createBrowserRouter([
    {
      path:"/",
      element:<User />
    },
    {
      path:"/add",
      element:<AddUser/>
    },
    {
      path:"/update/:id",
      element:<UpdateUser/>
    },
  ])

  return (
    <>
      <RouterProvider router={route}></RouterProvider>
    </>
  )
}

export default App
