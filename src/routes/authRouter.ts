
import { Router } from "express";
import {register,login,logout,getLogin} from "../controllers/authController"
import { isAuthenticated } from "../middlewares/authmiddleware";
const router = Router()


router.post("/register",register)
router.post("/login",login)
router.get("/login",isAuthenticated,getLogin)
router.post("/logout",logout)


export default router