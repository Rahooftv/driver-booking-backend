import {NextFunction,Request,Response} from "express"
import User from "../models/userSchema"
import bcrypt from "bcrypt"
import {sendtoken} from "../utils/generatetoken"
import { AuthRequest } from "../middlewares/authmiddleware"



export const register = async (req:Request,res:Response,next:NextFunction):Promise<any> =>{
    const {name,email,password,role} = req.body

    try{
        const existingUser = await User.findOne({email})
        if(existingUser){
            return res.status(400).json({message:"Email alredy Exists"})
        }
       const hashedpass = await bcrypt.hash(password,10)
   

    

       const user = await User.create({
        name,email,password:hashedpass,role,isAdmin: role ==="admin",
      
       })
       sendtoken(res,String(user._id))
       res.status(201).json({message:`${role} registered successfully`})
    }catch(err){
        next(err)
    }


}


export const login = async (req:Request,res:Response,next:NextFunction):Promise<any>=>{
    const {email,password} = req.body
    try{
        const user = await User.findOne({email})
         if(!user){
            return res.status(401).json({message:'Invalid email or password'})
        }

        if (user.isBlocked){
            return res.status(403).json({ message: "Account is blocked" })
         }

        const match = await bcrypt.compare(password,user.password)
        if(!match){
            return res.status(401).json({message:'Password not match'})

        }
        sendtoken(res,String(user._id))
       res.status(201).json({message:`Login successfully`,role: user.role})

    }catch(err){
        next(err)
    }
}

export const getLogin =async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
     try {
    const user = await User.findById(req.user?.id).select('name role');
    if (!user)
         return res.status(404).json({ message: 'User not found' });

    res.status(200).json({ name: user.name, role: user.role });
  } catch (err) {
    next(err)
  }
}




export const logout =async(req:Request,res:Response,next:NextFunction):Promise<any>=>{
    res.clearCookie("token")
    return res.status(200).json({message:"logout successfully"})
}