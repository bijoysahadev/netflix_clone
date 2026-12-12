import { Routes, Route, Navigate } from 'react-router-dom'
import React from 'react'
import HomePage from './Pages/Home/HomePage'
import LoginPage from './Pages/LoginPage'
import SignUpPage from './Pages/SignUpPage'
import Footer from './Components/Footer'
import toast, { Toaster } from 'react-hot-toast';
import { useAuthStore } from './Store/authUser'
import { useEffect } from 'react'
import WatchPage from './Pages/WatchPage'
import { Loader } from 'lucide-react'
import SearchPage from './Pages/SearchPage'
import SearchHistory from './Pages/SearchHistory'
import NotFoundPage from './Pages/NotFoundPage'
const App = () => {
  const  {user,isCheckingAuth,authcheck}=useAuthStore()
  console.log("auth user is here:",user);
  useEffect(()=>{
    authcheck()
  },[authcheck])
  if(isCheckingAuth) {
    return (
      <div className='h-screen'>
      <div className='flex justify-center items-center bg-black h-full' >
          <Loader className='animate spin text-red-500 size-10' />
      </div>
      </div>
    )
  }
  return (
    <>
     <Routes>
      <Route path='/' element={<HomePage/>} />
      <Route path='/login' element={ !user ? <LoginPage/> : <Navigate to={'/'} /> } />
      <Route path='/signup' element={ !user ? <SignUpPage/> :<Navigate to={'/'} /> } />
     <Route path='/watch/:id' element={user ? <WatchPage/> : <Navigate to={'/login'} />} />
     <Route path='/search' element={user ? <SearchPage/> : <Navigate to={'/login'} />} />
     <Route path='/history' element={user ? <SearchHistory/> : <Navigate to={'/login'} />} />
     <Route path='/*' element={<NotFoundPage/>} />
    </Routes>
    <Toaster/>
    <Footer/>
    </>
   
  )
}

export default App