import React from 'react'
import {useAuthStore} from '../../Store/authUser'
const HomeScreen = () => {
  const {logout}=useAuthStore()
  return (
    <div>
      <button onClick={logout} >Logout</button>
    </div>
  )
}

export default HomeScreen