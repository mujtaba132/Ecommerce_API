import type { NextFunction, Request, Response } from "express"
import type { QueryType } from "../../types/product_query.types.js"
import type { InventoryType } from "./inventory.model.js"
import type { InventoryOperationInput } from "../../types/common.types.js"
import { InventoryService } from "./inventory.services.js"

export const getAllInventory = async (
    req: Request<{}, {}, {}, QueryType>,
    resp: Response,
) => {
    const query = resp.locals.validated.query
    const filter = req.filterQuery
    const sort = req.sortQuery

    const response = await InventoryService.all(query,filter!,sort!)
    resp.status(200).send(response)
}


export const getInventery = async (
    req: Request<{ id: string }>,
    resp: Response,
) => {
     const response = await InventoryService.get(req.params.id)
     resp.status(200).send(response)
}


export const adjustInventery = async (
    req: Request<{ id: string }, InventoryOperationInput>,
    resp: Response,
    next: NextFunction
) => {
        const filter = req.filterQuery
        const condition = req.condQuery
        console.log(filter,condition)
        const response = await InventoryService.adjust(req.params.id,filter!,condition!)
        resp.status(200).send(response)
}


export const addNewInventery = async (
    req: Request<{}, {}, InventoryType>,
    resp: Response,
    next: NextFunction
) => {
    const response = await InventoryService.create(req.body)
    resp.status(201).send(response)
}

export const deleteInventory = async(
    req: Request<{id:string}>,
    resp: Response,
    next: NextFunction
)=>{
     const response = await InventoryService.delete(req.params.id)
     resp.status(200).send(response)
}

export const getLowStock = async (
    req: Request,
    resp: Response,
    next: NextFunction
) => {
    const response = await InventoryService.allLowStock()
    resp.status(200).send(response)
}

