
import mongoose, {Schema, Document}from "mongoose"

export interface BookingDocument extends Document{
    userId: mongoose.Types.ObjectId,
    driverId:mongoose.Types.ObjectId,
    date:string,
    time:string,
    pickupLocation: string,
    duration:number,
    status: "pending"|"confirmed"|"rejected"|"cancelled"
}


const bookingSchema = new Schema <BookingDocument>({

    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    driverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    date: { type: String,required: true },
    time: { type: String, required: true },
    pickupLocation: { type: String, required: true },
    duration: { type: Number,required: true },
    status: {type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },

})

export default mongoose.model<BookingDocument>("Booking",bookingSchema)