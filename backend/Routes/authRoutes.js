import express from 'express'
import { Login, Logout, signUp } from '../Controllers/authController.js'
const router=express.Router()







// bijoysaha144_db_user
// lvA5WrGaUor9NHNC
router.post("/signup", signUp)
router.post("/login", Login)
router.post("/logout", Logout)

export default router