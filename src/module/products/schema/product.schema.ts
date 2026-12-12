import z from "zod"
import { validateProducts } from "./product.validate.js"


export class ProductSchema{
    
     static allProducts = z.object({
        query: z.object({
            page : validateProducts.Page,
            limit: validateProducts.Limit,
            search:  validateProducts.Search,
            category:  validateProducts.ProductCategory,
            minPrice: validateProducts.Price.optional(),
            maxPrice: validateProducts.Price.optional(),
            sortBy: validateProducts.SortBy,
            orderBy: validateProducts.OrderBy    
     })
     })


     static addProduct = z.object({
          body: z.object({
               categoryId: validateProducts.ProductCategoryId,
               brandId: validateProducts.ProductBrandId,
               name: validateProducts.ProductName,
               description: validateProducts.ProductDescription,
               slug: validateProducts.ProductSlug,
               rating: validateProducts.ProductRating,
               price: validateProducts.Price,
               discount_price: validateProducts.Price.optional()
          })
     })

     static patchProduct = z.object({
          body: z.object({
               categoryId: validateProducts.ProductCategoryId.optional(),
               brandId: validateProducts.ProductBrandId.optional(),
               name: validateProducts.ProductName.optional(),
               description: validateProducts.ProductDescription.optional(),
               slug: validateProducts.ProductSlug.optional(),
               rating: validateProducts.ProductRating.optional(),
               price: validateProducts.Price.optional(),
               discount_price: validateProducts.Price.optional()
          })
     })

}