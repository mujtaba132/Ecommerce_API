import { Router } from "express";
import { addNewInventery, adjustInventery, deleteInventory, getAllInventory, getInventery, getLowStock } from "./inventory.controller.js";
import { InventoryMiddleware } from "./middlewares/inventory.middleware.js";
import { InventorySchema } from "./schema/inventory.schema.js";
import { validateSchema } from "../../middleWare/validate.middleware.js";
import { authorizeRoles } from "../../middleWare/auth.middleware.js";


const inventoryRoutes = Router()

inventoryRoutes.get(
    '/',
    validateSchema(InventorySchema.allInventories),
    InventoryMiddleware.inventoryQuery,
    getAllInventory
)

inventoryRoutes.get(
    '/fetch/:id',
    InventoryMiddleware.isInventoryExist,
    getInventery
)

inventoryRoutes.get(
    '/low_stock',
    getLowStock
)


inventoryRoutes.use(authorizeRoles("Admin"))

inventoryRoutes.put(
    '/adjust/:id',
    validateSchema(InventorySchema.adjustIventory),
    InventoryMiddleware.inventoryOperations,
    adjustInventery
)

inventoryRoutes.post(
    '/create',
    validateSchema(InventorySchema.createInventory),
    InventoryMiddleware.inventoryWithProduct,
    addNewInventery
)

inventoryRoutes.delete(
     '/delete/:id',
     InventoryMiddleware.isInventoryExist,
     deleteInventory
)

export default inventoryRoutes
