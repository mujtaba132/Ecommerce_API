import type { Request, Response, NextFunction } from "express";
import AppError from "../../../../utils/error.utils.js";
import inventoryModel from "../../inventory.model.js";

export const isInventoryExist = async(
  req:Request,
  resp:Response,
  next:NextFunction
)=>{

    const {id} = req.params
    
    const response = await inventoryModel.findById(id)

    if(!response){
        throw new AppError(
            404,
            'Inventory not found'
        )
    }

    next()

}

export const isInventoryWithProductExist = async (
    req:Request,
    resp:Response,
    next:NextFunction
)=>{
   
    const inventory = await inventoryModel.findOne({
        productId : req.body.productId
    })

    if(inventory){
         resp.send({
                success: false,
                message: "Inventory with given product already exists",
                id : inventory._id.toString()
            })
    }

    next()
}

