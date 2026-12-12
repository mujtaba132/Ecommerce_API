import type { Request, Response, NextFunction } from "express"
import AppError from "../../../../utils/error.utils.js"
import brandModel from "../../brands.model.js"

export const isBrandExist = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{

    const {id} = req.params
    
    const response = await brandModel.findById(id)

    if(!response){
        throw new AppError(
            404,
            'Brand not found'
        )
    }

    next()

}
