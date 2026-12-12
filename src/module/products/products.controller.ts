import { type NextFunction, type Request, type Response } from "express";
import type { ProductType } from "./products.model.js";
import { ProductService } from "./products.services.js";


export const getAllProducts = async (
     req: Request,
     resp: Response,
) => {
     const {query} = resp.locals.validated  
     const filter = req.filterQuery
     const sort  = req.sortQuery

     const response = await ProductService.allProducts(query,filter!,sort!)
     resp.status(200).send(response)
}


export const getProductById = async (
     req: Request<{id:string}>,
     resp: Response,
) => {

     const id = req.params.id

     const response = await ProductService.getProduct(id)
      resp.status(200).send(response)
}


export const addProduct = async(
       req:Request,
       resp:Response,
)=>{
        const product = resp.locals.validated.body
        
        const response = await ProductService.createProduct(product)
        resp.status(201).send(response)
}


export const updateProduct = async(
       req:Request<{id:string},{},ProductType>,
       resp:Response,
)=>{
     const id = req.params.id
     const product = resp.locals.validated.body

     const response = await ProductService.updateProduct(id,product)
     resp.status(200).send(response)
}

export const deleteProduct = async(
       req:Request<{id:string}>,
       resp:Response,
)=>{
     const id = req.params.id

     const response = await ProductService.deleteProduct(id)
     resp.status(200).send(response)
}


