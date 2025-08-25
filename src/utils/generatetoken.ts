import jwt from "jsonwebtoken"
import { Response } from "express"


 export const sendtoken  = (res:Response,userId:string)=>{
    const token = jwt.sign({id:userId},process.env.JWT_SECRET!,{expiresIn:"1d"})


    res.cookie('token',token,{
            httpOnly:true,
            secure: false, 
            sameSite:'strict',
            maxAge:24 * 60 * 60 * 1000
        })
}
