import type { RequestType } from "../types/common.types.js";
import type {Request} from "express"

export const isEmptyRequestField = (
 req:Request,
 field: RequestType
):boolean=>{
      return Object.keys(req[field] ?? {}).length === 0
}