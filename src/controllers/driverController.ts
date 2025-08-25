import { Response,NextFunction } from "express";
import User from "../models/userSchema"
import { AuthRequest } from "../middlewares/authmiddleware";

export const getDriverProfile = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{

        const driver = await User.findById(req.user?.id)
         if (!driver){
      return res.status(404).json({ message: "Driver not found" })
    }
        res.status(200).json({driver})

    }catch(err){
        next(err)
    }

}

export const updateDriverProfile = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{


         const {name,email} = req.body
            try{
                const driver = await User.findById(req.user?.id)
                if(!driver) return res.status(404).json({message:"User not found"})
        
                    if (name) driver.name =name
                    if(email) driver.email= email
        
                    await driver.save()
                    res.status(200).json({message:"updated successfully"})
    }catch(err){
        next(err)
    }

}


export const sendverifyRequest = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{

    try{
        const driver = await User.findById(req.user?.id)
        if (!driver) return res.status(403).json({ message: "Access denied" })


        const {experience, documents } = req.body

    if(experience) driver.experience = experience

    if(documents?.licenseUrl){
      driver.documents = { ...driver.documents, licenseUrl: documents.licenseUrl,}
    }
    if (documents?.aadharUrl){ driver.documents = { ...driver.documents, aadharUrl: documents.aadharUrl,}
    }
    
    await driver.save()
    res.status(200).json({ message: "Verification request submitted"})

    }catch(err){
        next(err)
    }

}



export const setAvailability = async (req:AuthRequest,res:Response,next:NextFunction):Promise<any>=>{
    try{
        const driver = await User.findById(req.user?.id)
        if (!driver){
          return res.status(404).json({ message: "Driver not found" })
        }

         if (!driver.isVerified) {
         return res.status(401).json({message: "you not verifed" })
         }

        driver.isAvailable = !driver.isAvailable
        await driver.save()
        res.status(200).json({ message: `Availability updated to ${driver.isAvailable}`})
    }catch(err){
        next(err)
    }

}