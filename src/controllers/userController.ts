import { Request,Response,NextFunction } from "express";
import moment from "moment"
import User  from '../models/userSchema'
import Booking from "../models/bookingSchema"
import Review from "../models/reviewSchema"
import { AuthRequest } from "../middlewares/authmiddleware";


export const getProfile = async (req:AuthRequest,res:Response,next:NextFunction): Promise<any>=>{

    try{
        const user = await User.findById(req.user?.id).select("name email")
        if(!user){
            return res.status(404).json({message:"User not found"})
        }
        res.status(200).json({user})

    }catch(err){
        next(err)
    }

}


export const updateProfile = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    const {name,email} = req.body
    try{
        const user = await User.findById(req.user?.id)
        if(!user) return res.status(404).json({message:"User not found"})

            if (name) user.name =name
            if(email) user.email= email

            await user.save()
            res.status(200).json({message:"updated successfully"})
 
    }catch(err){
        next(err)
    }

}


export const getAllDriver = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const drivers = await User.find({role:"driver",isVerified: true})
        res.status(200).json({drivers})

    }catch(err){
        next(err)
    }

}

export const getDriverById = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const driver = await User.findOne({_id:req.params.id,role:"driver"}).select('name experience profilePic')

        res.status(200).json({driver})

    }catch(err){
        next(err)
    }

}


export const bookDriver = async(req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    const {driverId,date,time,pickupLocation,duration} =req.body
    try{

        const driver = await User.findById(driverId)
        if(!driver||driver.role!== "driver"||!driver.isVerified){
            res.status(400).json({message:'driver not found'})
        }
    const booking = await Booking.create({
      userId: req.user?.id,
      driverId,
      date,
      time,
      pickupLocation,
      duration,
    })
    res.status(200).json({message:"booking success",booking})

    }catch(err){
        next(err)
    }

}


export const getBooking = async(req:AuthRequest,res:Response,next:NextFunction)=>{
    try{
        const bookings = await Booking.find({userId:req.user?.id}).populate("driverId","name","email","profilePic")

        res.status(200).json({bookings})

    }catch(err){
        next(err)
    }
}



export const cancelBooking = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any> =>{
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.user?.id,
    })

    if(!booking){
      return res.status(404).json({message: "Booking not found"})
    }

    
    const scheduledDateTime = moment(`${booking.date} ${booking.time}`, "YYYY-MM-DD HH:mm")
    const now = moment()
    const diffInMinutes = scheduledDateTime.diff(now,"minutes")

    if(diffInMinutes <= 60) {
      return res.status(400).json({ message: "Cannot cancel within 1 hour "})
    }

      booking.status = "cancelled"
    await booking.save()

    res.status(200).json({ message: "Booking cancelled successfully", booking})
  }catch(err){
    next(err)
  }
}


