import { Router } from "express";
import { getDriverProfile,updateDriverProfile,sendverifyRequest,setAvailability} from "../controllers/driverController";
import { isAuthenticated } from "../middlewares/authmiddleware";
import { authRole } from "../middlewares/authRole";

const router = Router()


router.get("/profile",isAuthenticated,authRole("driver"),getDriverProfile)
router.patch("/profile",isAuthenticated,authRole("driver"),updateDriverProfile)
router.patch("/verify-request",isAuthenticated,authRole("driver"),sendverifyRequest)
router.patch("/availability",isAuthenticated,authRole("driver"),setAvailability)

export default router