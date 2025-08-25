import mongoose, {Schema,Document} from "mongoose"

export type  Role = "user"|"driver"|"admin"

export interface U extends Document {
    name:string
    email:string
    password:string
    profilePic:string
    role:Role
    isAdmin?:boolean
    isBlocked?:boolean
    isVerified?: boolean
    isAvailable?:boolean
    experience?:number
    documents?:{
        licenseUrl?:string
        aadharUrl?:string
    }
    rating?:number
    totalEarning?:number
    createdAt?: Date
    updatedAt?:Date
}

const userSchema  = new Schema<U>({

    name:{
        type:String, 
        required:true
    },
    email:{
        type:String,
        required:true,
        unique: true,
        lowercase: true,
    },
    password:{
        type:String, 
        required:true
    },
    profilePic:{
        type:String
    },

    role:{
        type:String,
        enum:["user","driver","admin"],
        default:"user"
    },


    // for user

    isAdmin:{
        type:Boolean,
        default:true
    },
    isBlocked:{
        type:Boolean,
        default:false
    },

    // for driver

    isVerified:{
        type:Boolean,
        default:false
    },
    isAvailable:{
        type:Boolean,
        default:false
    },
    experience:{
        type:Number

    },
    documents:{
        licenseUrl:{
            type:String
        },
        aadharUrl:{
            type:String
        }
        
    },
    
    rating:{
        type:Number,
        default:0
    },
    totalEarning:{
        type:Number,
        default:0
    },
    

    
},{timestamps:true})

export default mongoose.model<U>("User",userSchema)