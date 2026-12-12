import z from "zod"
import { validateCategory } from "./category.validate.js"

export class CategorySchema {

    static allCategories = z.object({
          query: z.object({
               limit : validateCategory.Limit,
               page: validateCategory.Page,
               name: validateCategory.CategoryString("Category Name").optional(),
               orderBy: validateCategory.OrderBy,
               sortBy: validateCategory.SortBy
          })
    })


    static createCategory = z.object({
        body: z.object({
             name: validateCategory.CategoryString("Category Name"),
             slug: validateCategory.CategoryString("Slug"),
             description: validateCategory.CategoryString("Description"),
             image: validateCategory.CategoryURL("Image URL"),
             icon: validateCategory.CategoryURL("Icon URL").optional(),
             parent: validateCategory.MongoId("Parent Id").optional(),
             metaTitle: validateCategory.CategoryString("Meta Title").optional(),
             metaDescription: validateCategory.CategoryString("Meta Description").optional()
        })
    })

    static updateCategory = z.object({
        body: z.object({
             name: validateCategory.CategoryString("Category Name").optional(),
             slug: validateCategory.CategoryString("Slug").optional(),
             description: validateCategory.CategoryString("Description").optional(),
             image: validateCategory.CategoryURL("Image URL").optional(),
             icon: validateCategory.CategoryURL("Icon URL").optional(),
             parent: validateCategory.MongoId("Parent Id").optional(),
             metaTitle: validateCategory.CategoryString("Meta Title").optional(),
             metaDescription: validateCategory.CategoryString("Meta Description").optional()
        })
    })
}