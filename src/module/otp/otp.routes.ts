import { Router } from "express"
import { validateSchema } from "../../middleWare/validate.middleware.js"
import { sendOTP, verifyOTP } from "./otp.controllers.js"
import { sendOTPSchema, verifyOTPSchema } from "./otp.validate.js"
import { isAccountExist, validateNodeMailer, validateOTP, validateOTPAttempts } from "./otp.middleware.js"


const otpRoutes = Router()

otpRoutes.post(
    '/send',
    validateSchema(sendOTPSchema),
    validateNodeMailer,
    isAccountExist,
    sendOTP
)

otpRoutes.post(
    '/verify',
    validateSchema(verifyOTPSchema),
    isAccountExist,
    validateOTP,
    verifyOTP
)



export default otpRoutes
