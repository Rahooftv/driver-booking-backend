import { Response,NextFunction } from "express";
import User from "../models/userSchema"
import Booking from "../models/bookingSchema"
import { AuthRequest } from "../middlewares/authmiddleware";


export const getAllUser = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const user = await User.find({role:"user"})
        res.status(200).json({user})
    }catch(err){
        next(err)
    }

}

export const getUserById = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const user = await User.findById({_id: req.params.id,role:"user"})
        res.status(200).json({user})

    }catch(err){
        next(err)
    }

}

export const blockUser =async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const user = await User.findById(req.params.id)
        if(!user) return res.status(404).json({message:"user not found"})

            user.isBlocked = !user.isBlocked
            await user.save()
            
            const status = user.isBlocked? "blocked":"unblocked"
            res.status(200).json({message:`user is ${status}`})

    }catch(err){
        next(err)
    }

}



export const deleteUser = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const user = await User.findByIdAndDelete(req.params.id)
        if(!user) return res.status(404).json({message:"user not found"})   

            res.status(200).json({message:"User delete successfully"})

    }catch(err){
        next(err)
    }
}



export const getAllDriver = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const driver = await User.find({role:"driver",isVerified: true})
        res.status(200).json({driver})
    }catch(err){
        next(err)
    }

}


export const getDriverById = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const driver = await User.findById({_id: req.params.id,role:"driver",isVerified: true})
        res.status(200).json({driver})

    }catch(err){
        next(err)
    }

}


export const deleteDriver = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const driver = await User.findByIdAndDelete(req.params.id)
        if(!driver) return res.status(404).json({message:"Driver not found"})   

            res.status(200).json({message:"Driver delete successfully"})

    }catch(err){
        next(err)
    }
}



export const verifyDriver = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const driver = await User.findOne({ _id:req.params.id, role:"driver"})

        if(!driver) return res.status(404).json({ message:"Driver not found"})

        driver.isVerified = true
        await driver?.save()
        res.status(200).json({ message: "Driver verified successfully"})

    }catch(err){
        next(err)
    }
}


export const rejectDriver = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const driver = await User.findOne({ _id:req.params.id, role:"driver"})

        if(!driver) return res.status(404).json({ message:"Driver not found"})

        driver.isVerified = true
        await driver?.save()
        res.status(200).json({ message: "Driver verification reject"})

    }catch(err){
        next(err)
    }
}



export const getAllBooking = async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
    const bookings = await Booking.find().populate("userId", "name email").populate("driverId", "name email")

    res.status(200).json({bookings })
  }catch(err){
    next(err)
  }
}