import bcrypt from "bcryptjs";
import type { sessionDocument, userDocument } from "./users.model.js";
import { sessionModel, userModel } from "./users.model.js";
import { generate256Hash, generateRefreshToken, generateToken, refreshAccessToken } from "../../utils/jwt.utils.js";
import mongoose from "mongoose";
import { otpModel } from "../otp/otp.model.js";


export class UserService {

     static async register(user: userDocument) {

          const { password } = user

          const hashedPassword = await bcrypt.hash(password, 12)

          user.password = hashedPassword

          const newUser = await userModel.create(user)

          return {
               success: true,
               message: 'New user created successfully',
               id: newUser._id!.toString()
          }

     }


     static async login(user: userDocument) {

          const userId = user._id!.toString()

          const refreshToken = generateRefreshToken(userId)

          const session = await sessionModel.create({
               userId: user._id!,
               refreshToken: generate256Hash(refreshToken),
               expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
          })


          const accessToken = generateToken(userId, session._id!.toString())

          const response = {
               success: true,
               message: 'User login successfully',
               accessToken: accessToken,
               refreshToken: refreshToken
          }

          return response

     }


     static async rotateTokens(refreshToken: string, session: sessionDocument) {

          const sessionId = session?._id!.toString()

          const { newAccessToken, newRefreshToken } = refreshAccessToken(refreshToken, sessionId)

          const newHash = generate256Hash(newRefreshToken)
          const oldHash = generate256Hash(refreshToken)

          await sessionModel.findOneAndUpdate(
               { refreshToken: oldHash },
               {
                    refreshToken: newHash,
                    expireAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
               }
          )

          const response = {
               success: true,
               message: 'Tokens rotated successfully',
               accessToken: newAccessToken,
               refreshToken: newRefreshToken
          }

          return response

     }


     static async logout(refreshToken: string) {


          const result = await sessionModel.findOneAndDelete({ refreshToken })

          if (!result) {
               return {
                    success: false,
                    message: 'User session not found'
               }
          }

          const response = {
               success: true,
               message: 'User logout successfully'
          }

          return response
     }


     static async deleteAccount(userId: string, refreshToken: string) {

          const session = await mongoose.startSession()

          let response

          try {
               await session.withTransaction(async () => {

                    await userModel.findByIdAndDelete(userId, session)

                    await sessionModel.findOneAndDelete({ refreshToken }, session)

                    await otpModel.deleteMany({ userId: userId }, session)

                    response = {
                         success: true,
                         message: 'Account deleted successfully'
                    }

               })

               return response!
          } catch (e) {
               throw e
          } finally {
               await session.endSession()
          }

     }


     static async resetPassword(user: userDocument, newPassword: string) {

          const passwordHash = await bcrypt.hash(newPassword, 12)

          await userModel.findByIdAndUpdate(
               user._id,
               { password: passwordHash }
          )

         return {
               succcess: true,
               message: "Password reset successfully",
               userId: user._id
          }

     }


}
