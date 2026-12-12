import type { Request, Response, NextFunction } from "express";
import AppError from "../../../../utils/error.utils.js";
import { isEmptyRequestField } from "../../../../utils/request.utils.js";

export const isBodyEmpty = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{
  
    const body = isEmptyRequestField(req,'body')

    if(body){
        throw new AppError(
            404,
            'Add Product data to update'
        )
    }

    next()

}
