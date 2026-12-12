import crypto from "crypto"
import { OTP_SECRET } from "../config/env.js"

export const generateSixDigitOTP = ()=>{
        return crypto.randomInt(
            100000,
            1000000
        ).toString()
}

export const generateOTPHash = (otp:string)=>{
       return crypto.createHmac(
        "sha256",
        OTP_SECRET)
        .update(otp)
        .digest("hex")

}

