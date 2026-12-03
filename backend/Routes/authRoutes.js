import express from 'express'
import { authCheck, Login, Logout, signUp } from '../Controllers/authController.js'
import { protectRoute } from '../Middleware/protectRoute.js'
const router=express.Router()







// bijoysaha144_db_user
// lvA5WrGaUor9NHNC
router.post("/signup", signUp)
router.post("/login", Login)
router.post("/logout", Logout)
router.get("/authCheck",protectRoute,authCheck )

export default router