import z from "zod"


const validateEmail = z.email(
    {
        error:(issue) => 
            issue.input === undefined?
            "Email is required":
            "Invalid Email formate"
    }
)
         
const validateOTPPurpose = z.enum(
    ["EMAIL_VERIFICATION","PASSWORD_RESET"],
    {
        error: (issue)=>
            issue.input === undefined?
            "Purpose is required":
            "Invalid OTP purpose"
    }
)

const validateOTP = z.string().regex(/^\d{6}$/,{
     error: (issue)=>
            issue.input === undefined?
            "OTP is required":
            "OTP must be in number"
})

export const verifyOTPSchema = z.object({
        email: validateEmail,
        purpose: validateOTPPurpose,
        otp:validateOTP
})

export const sendOTPSchema = z.object({
    email: validateEmail,
    purpose: validateOTPPurpose,
})