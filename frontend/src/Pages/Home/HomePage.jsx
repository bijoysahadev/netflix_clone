import React from 'react'
import HomeScreen from './HomeScreen'
import AuthScreen from './AuthScreen'
import { useAuthStore } from '../../Store/authUser'

const   HomePage = () => {
  const {user}=useAuthStore()
  return (
    <div className='  ' >

      {
        user ?<HomeScreen/>:<AuthScreen/>
      }
    </div>
  )
}

export default   HomePage