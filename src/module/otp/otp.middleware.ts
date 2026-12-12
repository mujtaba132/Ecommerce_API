import nodeMailer from "../../config/nodemailer.js"
import AppError from "../../utils/error.utils.js"
import { userModel } from "../users/users.model.js"
import type { Request, Response, NextFunction } from "express"
import { otpModel } from "./otp.model.js"

export const validateOTPAttempts = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {
    const user = req.user!
    const { purpose } = req.body

    const otpRecord = await otpModel.findOne({ userId: user._id, purpose: purpose })
    console.log(otpRecord)
    if (otpRecord) {
        if (otpRecord.attempts >= 5) {
            throw new AppError(
                429,
                'Too many Requests. Try after 5 min'
            )
        }
    }

    next()
}

export const validateNodeMailer = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    if (!await nodeMailer.verify()) {

        throw new AppError(
            400,
            'SMTP server is not connected'
        )
    }

    next()
}


export const isAccountExist = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    const { email } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        throw new AppError(
            404,
            'Account with this email not exist'
        )
    }

    req.user = user

    next()
}

export const validateOTP = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {

    const user = req.user!
    const { purpose, otp } = req.body

    console.log(purpose)
    const otpRecord = await otpModel.findOne({
        userId: user._id,
        purpose: purpose
    })

    console.log(otpRecord)

    if (!otpRecord) {
        throw new AppError(
            404,
            'No OTP generated or expired'
        )
    }

    if (otpRecord.expiresAt < new Date()) {

        await otpModel.findByIdAndDelete(otpRecord._id)

        throw new AppError(
            400,
            'OTP Expired'
        )
    }

    if (otpRecord.attempts >= 5) {
        throw new AppError(
            429,
            'Too many Requests. Try after 5 min'
        )
    }

    req.otpRecord = otpRecord

    next()
}