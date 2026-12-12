import z from "zod"
import { validateBrand } from "./brand.validate.js"

export class BrandSchema {

      static allBrands = z.object({
            query: z.object({
                page: validateBrand.Page,
                limit: validateBrand.Limit  
            })
      })
      
      static createBrand = z.object({
          body: z.object({
               name: validateBrand.BrandString("Brand name"),
               slug: validateBrand.BrandString("Slug"),
               description: validateBrand.BrandString("Brand description"),
               logo: validateBrand.BrandURL("Logo URL"),
               website: validateBrand.BrandURL("Website URL"),
               country: validateBrand.BrandString("Country name"),
               isActive: validateBrand.isActive               
          })
      })

      static updateBrand = z.object({
          body: z.object({
               name: validateBrand.BrandString("Brand name").optional(),
               slug: validateBrand.BrandString("Slug").optional(),
               description: validateBrand.BrandString("Brand description").optional(),
               logo: validateBrand.BrandURL("Logo URL").optional(),
               website: validateBrand.BrandURL("Website URL").optional(),
               country: validateBrand.BrandString("Country name").optional(),
               isActive: validateBrand.isActive.optional()
          })
      })
      
}