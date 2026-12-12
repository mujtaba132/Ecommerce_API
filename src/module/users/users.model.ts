import mongoose, { Types, type HydratedDocument, type InferSchemaType } from "mongoose";

const userSchema = new mongoose.Schema({
         name: {
            type: String,
            required: true
         },
         email: {
             type: String,
             unique: true,
             required: true
         },
         password: {
             type: String,
             required: true
         },
         isVerified: {
              type: Boolean,
              default: false,
         },
         role:{
            type: String,
            enum:["User","Admin"],
            default: "User"
         }
})


const sessionSchema = new mongoose.Schema({
         userId:{
              type: Types.ObjectId,
         },
         refreshToken:{
              type: String,
              required: true
         },
         expireAt:{
              type: Date,
              required : true
         } 
})

userSchema.index(
   {expireAt:1},
   {expireAfterSeconds:0}
)

const userModel = mongoose.model('User',userSchema,'users')

const sessionModel = mongoose.model('Session',sessionSchema,'sessions')

export type userType = InferSchemaType<typeof userSchema>

export type userDocument = HydratedDocument<userType>

export type sessionType = InferSchemaType<typeof sessionSchema>

export type sessionDocument = HydratedDocument<sessionType>


export {sessionModel,userModel}