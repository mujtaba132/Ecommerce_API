import type { Request, Response, NextFunction } from "express"
import AppError from "../../../../utils/error.utils.js"
import categoryModel from "../../categories.model.js"

export const isCategoryExist = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{

    const {id} = req.params
    
    const response = await categoryModel.findById(id)

    if(!response){
        throw new AppError(
            404,
            'Category not found'
        )
    }

    next()

}
