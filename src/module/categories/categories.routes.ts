import { Router } from "express";
import { addCategory, deleteCategory, getAllCategories, getCategoryById, getCategoryProducts, updateCategory } from "./categories.controller.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { CategorySchema } from "./schema/category.schema.js";
import { CategoryMiddleware } from "./middlewares/category.middleware.js";
import { authorizeRoles } from "../../middleWare/auth.middleware.js";


const categoryRoutes = Router()

categoryRoutes.get(
    '/',
    validateSchema(CategorySchema.allCategories),
    CategoryMiddleware.queryCategory,
    getAllCategories
)

categoryRoutes.get(
    '/detail/:id',
    getCategoryProducts
)

categoryRoutes.get(
    '/fetch/:id',
    CategoryMiddleware.isCategoryExist,
    getCategoryById
)

categoryRoutes.use(authorizeRoles("Admin"))

categoryRoutes.post(
    '/create',
    validateSchema(CategorySchema.createCategory),
    addCategory
)

categoryRoutes.patch(
    '/update/:id',
    CategoryMiddleware.isCategoryExist,
    CategoryMiddleware.isBodyEmpty,
    validateSchema(CategorySchema.updateCategory),
    updateCategory
)

categoryRoutes.delete(
    '/delete/:id',
    CategoryMiddleware.isCategoryExist,
    deleteCategory
)


export default categoryRoutes