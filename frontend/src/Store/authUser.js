import axios from 'axios'
import toast from 'react-hot-toast'
import {create} from 'zustand'
export const useAuthStore=create((set)=>({
    user:null,
    isSigningUp:false,
    isCheckingAuth:true,
    isLoggingOut:false,
    isLoggingIn:false,
    signup:async (credentails)=>{
        set({isSigningUp:true})
        try {
            const response =await axios.post("/api/v1/auth/signup",credentails)
            set({user:response.data.user,isSigningUp:false})
            toast.success("Accunt Created Successful")
          
        } catch (error) {
           toast.error(error.response.data.message || "Sign Up Failed" )
           set({isSigningUp:false,user:null})
        }
    },
    login:async (credentails)=>{
        set({isLoggingIn:true})
        try {
           const response=await axios.post("/api/v1/auth/login",credentails)  
        set({user:response.data.user ,isLoggingIn:false})
        } catch (error) {
            set({isLoggingIn:false,user:null})
            toast.error(error?.response?.data?.message || "Login Failed")
        }
    },
    logout:async ()=>{
        set({isLoggingOut:true})

        try {
            await axios.post("/api/v1/auth/logout")
            set({user:null,isLoggingOut:false})
            toast.success("logged out successfully")
        } catch (error) {
           set({isLoggingOut:false})
           toast.error(error.response.data.message || "logout failed") 
        }
    },
    authcheck:async()=>{
        set({isCheckingAuth:true})
        try {
        const response=await axios.get("/api/v1/auth/authCheck")
        set({user:response.data.user,isCheckingAuth:false})    
        } catch (error) {
            set({isCheckingAuth:false,user:null})
            // toast.error(error.response.data.message  || "An Error occuered" )
        }
    },

}))