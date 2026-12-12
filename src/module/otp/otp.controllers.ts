import type { Request,Response,NextFunction } from "express"
import { sendOTPMailToUser, verifyOTPByUser } from "./otp.services.js"
import type { otpPurposeType } from "../../types/product_query.types.js"

export const sendOTP = async(
  req: Request<{},{},{purpose:otpPurposeType}>,
  resp: Response,
  next: NextFunction
)=>{
    
    const{purpose} = req.body 
    const user = req.user
    console.log(purpose)
    console.log(user)
    try{
        const response = await sendOTPMailToUser(user!,purpose)
        return resp.status(200).send(response)
    }catch(e){
        console.log(e)
        throw e
    }
}

export const verifyOTP = async(
  req: Request,
  resp: Response,
  next: NextFunction
)=>{
    
    const {otpRecord,body} = req
    const{otp} = body 
    
    try{
        const response = await verifyOTPByUser(otp,otpRecord!)
        return resp.status(200).send(response)
    }catch(e){
        console.log(e)
        throw e
    }
}


