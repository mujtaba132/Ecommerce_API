import { validateInventoryOperations } from "./validate/inventoryOperations.js";
import { isInventoryExist, isInventoryWithProductExist } from "./validate/isInventoryExist.js";
import { searchInventoryQuery } from "./validate/queryInventory.js";

export const InventoryMiddleware = {
     inventoryWithProduct : isInventoryWithProductExist,
     isInventoryExist : isInventoryExist,
     inventoryQuery : searchInventoryQuery,
     inventoryOperations : validateInventoryOperations
} as const