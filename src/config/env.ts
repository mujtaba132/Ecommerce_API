import type { StringValue } from "ms"
import AppError from "../utils/error.utils.js"
import dotenv from "dotenv"

dotenv.config()

const getEnv = (key:string):string => {
      const value = process.env[key]

     if(!value){
           console.log(process.env.JWT_SECRET)
           throw new AppError(
            404,
            `${key} is missing from environment variables`
           )
    }

     return value      
}

export const JWT_SECRET = getEnv("JWT_SECRET")

export const JWT_EXPIRES_IN = getEnv("JWT_EXPIRES_IN") as StringValue

export const JWT_REFRESH_SECRET = getEnv("JWT_REFRESH_SECRET") 

export const JWT_REFRESH_EXPIRES_IN = getEnv("JWT_REFRESH_EXPIRES_IN") as StringValue

export const STRIPE_WEBHOOK_SECRET = getEnv("STRIPE_WEBHOOK_SECRET")

export const STRIPE_CLIENT_SECRET = getEnv("STRIPE_CLIENT_SECRET")

export const MONGO_DB_URI = getEnv("MONGO_DB_URI")

export const NODEMAIL_GMAIL = getEnv("NODEMAIL_GMAIL")

export const NODEMAIL_PASSWORD = getEnv("NODEMAIL_PASSWORD")

export const OTP_SECRET = getEnv("OTP_SECRET")

export const JWT_AUTHORIZATION_SECRET = getEnv("JWT_AUTHORIZATION_SECRET")

export const JWT_AUTHORIZATION_EXPIRES_IN = getEnv("JWT_AUTHORIZATION_EXPIRES_IN") as StringValue