import { ALLOWED_FEILDS, INVENTORY_OPERATIONS, INVENTORY_SORT_FEILDS, ORDER_FEILDS } from "../../../utils/enum.utils.js";
import { AppValidaion } from "../../../utils/validation.utils.js";

export const validateInventory = {

    Page: AppValidaion
        .validateNumberInString({ feild: "Page", min: 1, isPositive: true, isInteger: true, defaultNumber: 1, optional: true }),

    Limit: AppValidaion
        .validateNumberInString({ feild: "Limit", min: 1, isPositive: true, isInteger: true, defaultNumber: 10, optional: true }),

    SortBy: AppValidaion
        .validateEnum({ feild: "Sort By", enumList: INVENTORY_SORT_FEILDS, optional: true }),

    OrderBy: AppValidaion
        .validateEnum({ feild: "Order By", enumList: ORDER_FEILDS, defaultValue: "asc", optional: true }),

    ProductId: AppValidaion
        .validateString({ feild: "Product Id", regex: /^[0-9a-fA-F]{24}$/}),

    MinStock: AppValidaion
        .validateNumber({feild: "Min Stock" , isInteger:true , isPositive: true, optional: true}),

    MaxStock: AppValidaion
        .validateNumber({feild: "Max Stock" , isInteger:true , isPositive: true, optional: true}),    
    
    InventoryOperation: AppValidaion
        .validateEnum({feild: "Inventory Operation", enumList: INVENTORY_OPERATIONS}),  
    
    ItemQuantity: (feild:string = "Item Quantity") => AppValidaion
        .validateNumber({feild: feild,isInteger:true,isPositive:true}),    

    }


