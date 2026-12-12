import { Router } from "express";
import { addProduct, deleteProduct, getAllProducts, getProductById, updateProduct } from "./products.controller.js";
import { ProductMiddleware } from "./middlewares/product.middleware.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { ProductSchema } from "./schema/product.schema.js";
import { authenticate, authorizeRoles } from "../../middleWare/auth.middleware.js";

const productRoutes = Router()

productRoutes.get(
    '/',
    validateSchema(ProductSchema.allProducts),
    ProductMiddleware.productQuery,
    getAllProducts
)

productRoutes.get(
    '/fetch/:id',
    ProductMiddleware.isProductExist,
    getProductById
)

productRoutes.use(
      authenticate,
      authorizeRoles("Admin")
)

productRoutes.post(
    '/create',
    validateSchema(ProductSchema.addProduct),
    addProduct
)

productRoutes.patch(
    '/update/:id',
    ProductMiddleware.isProductExist,
    ProductMiddleware.isProductEmpty,
    validateSchema(ProductSchema.patchProduct),
    updateProduct
)

productRoutes.delete(
    '/delete/:id',
    ProductMiddleware.isProductExist,
    deleteProduct
)


export default productRoutes