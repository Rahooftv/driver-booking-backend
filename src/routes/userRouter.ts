import { Router } from "express";
import { getProfile,updateProfile,getAllDriver,getDriverById,getBooking,bookDriver,cancelBooking} from "../controllers/userController";
import { isAuthenticated } from "../middlewares/authmiddleware";
import { authRole } from "../middlewares/authRole";



const router = Router()


router.get("/profile",isAuthenticated,authRole("user"),getProfile)
router.patch("/profile", isAuthenticated,authRole("user"),updateProfile) 
router.get("/drivers", isAuthenticated,authRole("user"),getAllDriver)
router.get("/drivers/:id", isAuthenticated,authRole("user"),getDriverById)
router.post('/book',isAuthenticated,authRole("user"),bookDriver)
router.get("bookings",isAuthenticated,authRole("user"),getBooking)
router.patch("bookings/:id/cancel",isAuthenticated,authRole("user"),cancelBooking)


export default router