
    import { AuthRequest } from "../middlewares/authmiddleware";
    import { Response, NextFunction } from "express"

    export const authRole = (...roles: string[]) => (req: AuthRequest,res: Response,next: NextFunction):void =>{
        if (!roles.includes(req.user?.role!)){
         res.status(403).json({ message: "Access denied" })
         return
        }
        next()
    }
