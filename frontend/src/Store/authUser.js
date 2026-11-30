import axios from 'axios'
import toast from 'react-hot-toast'
import {create} from 'zustand'
export const useAuthStore=create((set)=>({
    user:null,
    isSigningUp:false,
    signup:async (credentails)=>{
        set({isSigningUp:true})
        try {
            const response =await axios.post("/api/v1/auth/signup",credentails)
            set({user:response.data.user,isSigningUp:false})
            toast.success("Accunt Created Successful")
          
        } catch (error) {
           toast.error(error.response.data.message || "An error occured" )
           set({isSigningUp:false,user:null})
        }
    },
    login:async ()=>{},
    logout:async ()=>{},
    authcheck:async()=>{},

}))