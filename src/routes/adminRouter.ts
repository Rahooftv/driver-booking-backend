import { Router } from "express";
import { isAuthenticated } from "../middlewares/authmiddleware";
import { getAllDriver,getAllUser,getUserById,blockUser,getDriverById,verifyDriver,rejectDriver,deleteUser,deleteDriver,getAllBooking } from "../controllers/adminController"
import { authRole } from "../middlewares/authRole";

const router = Router()

router.get("/users",isAuthenticated,authRole("admin"),getAllUser)
router.get("/user/:id",isAuthenticated,authRole("admin"),getUserById)
router.patch("/block/:id",isAuthenticated,authRole("admin"),blockUser)
router.get("/drivers",isAuthenticated,authRole("admin"),getAllDriver)
router.get("/driver/:id",isAuthenticated,authRole("admin"),getDriverById)
router.patch("/driver/:id/verify",isAuthenticated,authRole("admin"),verifyDriver)
router.patch("/driver/:id/reject",isAuthenticated,authRole("admin"),rejectDriver) 
router.delete("/user/:id",isAuthenticated,authRole("admin"),deleteUser)
router.delete("/driver/:id",isAuthenticated,authRole("admin"),deleteDriver)
router.get("/bookings",isAuthenticated,authRole("admin"),getAllBooking)

export default router