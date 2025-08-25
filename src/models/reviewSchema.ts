import mongoose, {Document,Schema} from "mongoose"

export interface ReviewDocuments extends Document{
    userId:mongoose.Types.ObjectId
    driverId:mongoose.Types.ObjectId
    rating:number,
    comment:string
}


const reviewSchema = new Schema<ReviewDocuments>({
    userId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    driverId:{type:Schema.Types.ObjectId,ref:"User",required:true},
    rating:{type:Number,min:1,max:5},
    comment:{type:String}

})

export default mongoose.model <ReviewDocuments>("Review",reviewSchema)