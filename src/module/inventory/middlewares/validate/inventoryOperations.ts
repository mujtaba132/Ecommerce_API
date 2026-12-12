import type { NextFunction, Request, Response } from "express";


export const validateInventoryOperations = (
     req: Request,
     resp: Response,
     next: NextFunction
)=>{

  let { inventoryOperation, itemQuantity } = req.body


  let filter: Record<string, any> = {}
  let condition: Record<string, any> = {}


  switch (inventoryOperation) {
    case "receive":
      filter.$inc = {
        onHand: itemQuantity,
        available: itemQuantity
      }

      break;
    case "reserve":
      condition.available = {
        $gte: itemQuantity
      }
      filter.$inc = {
        reserved: itemQuantity,
        available: -itemQuantity
      }
      break;
    case "fulfill":
      condition.reserved = {
        $gte: itemQuantity
      }
      filter.$inc = {
        reserved: -itemQuantity,
        onHand: -itemQuantity
      }
      break
    case "cancel":
      condition.reserved = {
        $gte: itemQuantity
      }
      filter.$inc = {
        reserved: -itemQuantity,
        available: itemQuantity
      }
      break
    case "damage":
      condition.available = {
        $gte: itemQuantity
      }
      filter.$inc = {
        unAvailable: itemQuantity,
        available: -itemQuantity
      }
      break
    case "repair":
      condition.unAvailable = {
        $gte: itemQuantity
      }
      filter.$inc = {
        available: itemQuantity,
        unAvailable: -itemQuantity
      }
      break
    case "set-low-stock":
      filter.$set = {
        lowStockThreshold: itemQuantity
      }
      break

  }

  req.filterQuery = filter
  req.condQuery = condition
  
  next()
  
}





