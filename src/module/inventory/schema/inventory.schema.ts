import z from "zod"
import { validateInventory } from "./inventory.validate.js"

export class InventorySchema {

    static allInventories = z.object({
        query: z.object({
            page: validateInventory.Page,
            limit: validateInventory.Limit,
            SortBy: validateInventory.SortBy,
            orderBy: validateInventory.OrderBy,
            productId: validateInventory.ProductId.optional(),
            minStock: validateInventory.MinStock,
            maxStock: validateInventory.MaxStock
        })
    })

    static adjustIventory = z.object({
        body: z.object({
            inventoryOperation: validateInventory.InventoryOperation,
            itemQuantity: validateInventory.ItemQuantity()
        })
    })

    static createInventory = z.object({
        body: z.object({
                productId : validateInventory.ProductId,
                onHand : validateInventory.ItemQuantity("onHand Items"),
                available : validateInventory.ItemQuantity("Available Items"),
                reserved : validateInventory.ItemQuantity("Reserved Items"),
                unAvailable : validateInventory.ItemQuantity("UnAvailable Items"),
                lowstockThreshold : validateInventory.ItemQuantity("LowStockThreshold Items").optional()
        })
    })

}