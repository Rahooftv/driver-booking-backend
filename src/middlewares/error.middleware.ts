import { Request,Response,NextFunction } from "express";

const errormiddleware = (err:any,req:Request,res:Response,next:NextFunction) =>{
    const statuscode = err.statuscode||500

    res.status(statuscode).json({ message:err.message ||"Internal Server Error"})
}

export default errormiddleware