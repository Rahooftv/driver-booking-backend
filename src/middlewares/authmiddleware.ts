
import jwt from "jsonwebtoken"
import { Request,Response,NextFunction } from "express"
import User from "../models/userSchema"



export interface AuthRequest extends Request{
    user?: { id: string; role: string }
}

export const isAuthenticated = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    const token = req.cookies.token
    console.log(token);
    
    if(!token){
        return res.status(403).json({message:'token not found'})
    }

    try{
        const decoded: any = jwt.verify(token,process.env.JWT_SECRET!)
        const user = await User.findById(decoded.id).lean()
       if(!user){
      return res.status(401).json({ message: "User no longer exists"})
    }
        
        req.user = { id: user._id.toString(), role: user.role}
        next()
    }catch(err){
        res.status(401).json({ message:"Invalid or expired token"})
    }
}