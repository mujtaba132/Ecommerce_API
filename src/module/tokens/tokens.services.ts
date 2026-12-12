import jwt  from "jsonwebtoken";
import { JWT_AUTHORIZATION_EXPIRES_IN, JWT_AUTHORIZATION_SECRET } from "../../config/env.js";
import AppError from "../../utils/error.utils.js";
import { tokenModel } from "./tokens.model.js";
import type { otpPurposeType } from "../../types/product_query.types.js";


export class AuthorizationToken {
      
    static async generate(userId:string,purpose:otpPurposeType){
           
          const tokenHash = jwt.sign(
                 {
                    userId:userId,
                    purpose:purpose  
                 },
                 JWT_AUTHORIZATION_SECRET,
                 {
                    expiresIn : JWT_AUTHORIZATION_EXPIRES_IN
                 }
           )

           await tokenModel.create({
                 userId: userId,
                 purpose: purpose,
                 tokenHash: tokenHash,
                 expiresAt: new Date(Date.now() + 5 * 60 * 1000)
           })

           return tokenHash
    }

    static async verify(tokenHash:string){

        try{

         const token = await tokenModel.findOne({
            tokenHash,
            expiresAt: {$gt : new Date()}
        })

         if(!token){
               throw new AppError(
                403,
                'Token not generated or expired'
               ) 
         }

         await tokenModel.findByIdAndDelete(token._id)

         return jwt.verify(
                tokenHash,
                JWT_AUTHORIZATION_SECRET
         ) as jwt.JwtPayload

        } catch(e){
            if(e instanceof jwt.TokenExpiredError){
                throw new AppError(
                    403,
                    'Authorzation token has been expired'
                )
            }

            throw new AppError(
                403,
                'Authorization token is invalid'
            )
        }
    }

}

