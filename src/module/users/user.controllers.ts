import type { Request,Response,NextFunction} from "express"
import { UserService } from "./users.services.js"


export const register = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
       const {body} = resp.locals.validated
       const response = await UserService.register(body)
       return resp.status(201).send(response)
}

export const login = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
      const response = await UserService.login(req.user!)
      return resp.status(200).send(response)
}


export const rotateTokens = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
      
       const {refreshToken} = resp.locals.validated.body
       const session = req.session

      const response = await UserService.rotateTokens(refreshToken,session!)
      return resp.status(200).send(response)
}

export const logout = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
      
       const {refreshToken} = req.session!

       const response = await UserService.logout(refreshToken)
       return resp.status(200).send(response)
}

export const resetPassword = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
    
       const user = req.user!
       const {newPassword} = resp.locals.validated

       const response = await UserService.resetPassword(user,newPassword)
       return resp.status(200).send(response)
}


export const deleteAccount = async(
  req: Request,
  resp: Response,
  next: NextFunction
) => {
    
        const {refreshToken,userId} = req.session!
        const id = userId!.toString()

        const response = await UserService.deleteAccount(id,refreshToken)
        return resp.status(200).send(response)
}

