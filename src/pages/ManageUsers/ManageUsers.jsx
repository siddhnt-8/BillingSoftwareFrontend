import React, { useEffect, useState } from 'react'
import './ManageUsers.css'
import UserForm from '../../Components/UserForm/UserForm'
import UserList from '../../Components/UserList/UserList'
import toast from 'react-hot-toast'
import { fetchUsers } from '../../Service/UserService'

function ManageUsers() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    async function loadUsers(){
      try {
        setLoading(true)
        const response = await fetchUsers()
        console.log(response);
        
        setUsers(response.data)
        console.log(setUsers);
        
      } catch (error) {
        console.log(error);
        toast.error("Unable tp fetch user")
      }finally{
        setLoading(false)
      }
    }
    loadUsers();
  }, [])

  return (
    <>
      <div className="users-container text-light">
        <div className="left-column">
          <UserForm setUsers={setUsers} />
        </div>
        <div className="right-column">
          <UserList users={users} setUsers={setUsers}/>
        </div>
      </div> 
    </>
  )
}

export default ManageUsers
