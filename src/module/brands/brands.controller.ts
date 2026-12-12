import { type NextFunction, type Request, type Response } from "express";
import type { BrandType } from "./brands.model.js";
import { createBrand, deleteBrandWithId, getBrandsWithQuery, getBrandWithId, updateBrandWithId } from "./brands.services.js";


export const getAllBrands = async (
     req: Request,
     resp: Response,
     next: NextFunction
) => {
          const {page,limit} = resp.locals.validated.query
          const response = await getBrandsWithQuery(page,limit)
          resp.status(200).send(response)  
}


export const getBrandById = async (
     req: Request<{id:string}>,
     resp: Response,
     next: NextFunction
) => {
     const response = await getBrandWithId(req.params.id)
     resp.status(200).send(response)
}


export const addBrand = async(
       req:Request<{},{},BrandType>,
       resp:Response,
       next:NextFunction
)=>{
       const response = await createBrand(req.body)
       resp.status(201).send(response)
}


export const updateBrand = async(
       req:Request<{id:string},{},BrandType>,
       resp:Response,
       next:NextFunction
)=>{
         const response = await updateBrandWithId(req.params.id,req.body)
         resp.status(200).send(response)
}

export const deleteBrand = async(
       req:Request<{id:string}>,
       resp:Response,
       next:NextFunction
)=>{
      const response = await deleteBrandWithId(req.params.id)
      resp.status(200).send(response)
}


