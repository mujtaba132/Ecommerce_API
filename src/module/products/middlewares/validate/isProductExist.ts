import type { Request, Response, NextFunction } from "express";
import productModel from "../../products.model.js";
import AppError from "../../../../utils/error.utils.js";

export const isProductExist = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{

    const {id} = req.params
    
    const response = await productModel.findById(id)

    if(!response){
        throw new AppError(
            404,
            'Product not found'
        )
    }

    next()

}

