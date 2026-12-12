import { type NextFunction, type Request, type Response } from "express";
import type { QueryType, GetDataResType } from "../../types/product_query.types.js";
import type { CategoryType } from "./categories.model.js";
import { createCategory, deleteCategoryById, getCategoryDetail, getCategoryWithId, getCategoryWithQuery, updateCategoryById } from "./categories.services.js";


export const getAllCategories = async (
     req: Request<{}, {}, {}, QueryType>,
     resp: Response<GetDataResType<CategoryType>>,
     next: NextFunction
) => {
    const filter = req.filterQuery 
    const sort = req.sortQuery
    const {page=1,limit=6} = resp.locals.validated.query

    console.log(resp.locals.validated)
    const response = await getCategoryWithQuery(page,limit,filter!,sort!)
    resp.status(200).send(response)
}


export const getCategoryById = async (
     req: Request<{id:string}>,
     resp: Response,
     next: NextFunction
) => {
     const response = await getCategoryWithId(req.params.id)
     resp.status(200).send(response)
}

export const getCategoryProducts = async(
     req: Request<{id:string}>,
     resp: Response,
     next:NextFunction
) => {
   const response = await getCategoryDetail(req.params.id)
   resp.status(200).send(response)
}


export const addCategory = async(
       req:Request<{},{},CategoryType>,
       resp:Response,
       next:NextFunction
)=>{
         const response = await createCategory(req.body)
         resp.status(201).send(response)
}


export const updateCategory = async(
       req:Request<{id:string},{},CategoryType>,
       resp:Response,
       next:NextFunction
)=>{
      const response = await updateCategoryById(req.params.id,req.body)
      resp.status(200).send(response)
}

export const deleteCategory = async(
       req:Request<{id:string}>,
       resp:Response,
       next:NextFunction
)=>{
     const response = await deleteCategoryById(req.params.id)
     resp.status(200).send(response)
}


