import mongoose from "mongoose"
import { NODEMAIL_GMAIL } from "../../config/env.js"
import nodeMailer from "../../config/nodemailer.js"
import type { otpPurposeType } from "../../types/product_query.types.js"
import { generateOTPHash, generateSixDigitOTP } from "../../utils/opt.utils.js"
import { userModel, type userDocument } from "../users/users.model.js"
import { otpModel, type otpDocument } from "./otp.model.js"
import crypto from "crypto"
import AppError from "../../utils/error.utils.js"
import { AuthorizationToken } from "../tokens/tokens.services.js"

export async function sendOTPMailToUser(user: userDocument, purpose: otpPurposeType) {

    const session = await mongoose.startSession()
    let response

    try {

        await session.withTransaction(async () => {
            const otp = generateSixDigitOTP()

            const otpHash = generateOTPHash(otp)

            const preOTP = await otpModel.findOne({
                userId: user._id,
                purpose: purpose
            })

            if (preOTP) {

                await otpModel.findByIdAndUpdate(
                    preOTP._id,
                    {
                        otpHash,
                        $inc: { attempts: 1 },
                        expiresAt: new Date(Date.now() + 5 * 60 * 1000)
                    },
                    session
                )
            } else {
                await otpModel.create([{
                    userId: user._id,
                    purpose,
                    otpHash,
                    attempts: 1,
                    expiresAt: new Date(Date.now() + 5 * 60 * 1000)
                }],
                    { session }
                )
            }

            const mailOptions = {
                from: NODEMAIL_GMAIL,
                to: user.email,
                subject: purpose,
                text: otp
            }

            await nodeMailer.sendMail(mailOptions)

            response = {
                success: true,
                message: "Send OTP successfully"
            }
        })

        return response
    } catch (e) {
        throw e
    } finally {
        await session.endSession()
    }
}


export async function verifyOTPByUser(otp: string, otpRecord: otpDocument) {


    const submittedHash = Buffer.from(generateOTPHash(otp), "hex")
    const storedHash = Buffer.from(otpRecord.otpHash, "hex")

    const isValid = submittedHash.length === storedHash.length &&
        crypto.timingSafeEqual(submittedHash, storedHash)

    if (!isValid) {
        await otpModel.findByIdAndUpdate(
            otpRecord._id,
            { $inc: { attempt: 1 } }
        )
        throw new AppError(
            400,
            'Invalid OTP'
        )
    }

    await otpModel.findByIdAndDelete(otpRecord._id)

    const response = await _performOperation(otpRecord.purpose,otpRecord.userId.toString())

    return response
}


async function _performOperation(purpose: otpPurposeType, userId: string) {

    switch (purpose) {

        case "EMAIL_VERIFICATION":{

            await userModel.findByIdAndUpdate(
                userId,
                { isVerified: true }
            )

            return {
                success: true,
                message: "Email verified successfully",
                userId: userId
            }

        }
        case "PASSWORD_RESET":{
             
            const tokenHash = await AuthorizationToken
            .generate(
                userId,
                purpose
             )
           
            return {
                 success: true,
                 message: "Auth Token generated for password reset",
                 token: tokenHash
            }
        }

    }
}
