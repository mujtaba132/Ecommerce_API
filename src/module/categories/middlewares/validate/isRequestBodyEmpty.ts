import type { Request, Response, NextFunction } from "express"
import AppError from "../../../../utils/error.utils.js"
import { isEmptyRequestField } from "../../../../utils/request.utils.js"

export const isRequestBodyEmpty = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{
    
    const response = isEmptyRequestField(req,'body')

    if(response){
        throw new AppError(
            404,
            'Must add data to update'
        )
    }

    next()

}
