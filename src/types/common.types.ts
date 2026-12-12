export type RequestType = 'body' | 'query' | 'params'

export type USER_ROLE_TYPE = "User" | "Admin"

type InventoryOperation = 
     | "receive"
     | "reserve"
     | "fulfill"
     | "cancel"
     | "damage"
     | "repair"
     | "set-low-stock"

export interface InventoryOperationInput {
       inventoryOperation : InventoryOperation,
       itemQuantity : number
}    

export type CategoryQueryType = {
       limit: number,
       page: number,
       name: string,
}


export interface QueryType{
       page?: number,
       limit?: number
       search?:string,
       category?:string,
       minPrice?:number,
       maxPrice?:number,
       sortBy?:string,
       orderBy?:string
}

export interface GetDataResType<T> {
       page:number,
       page_count:number,
       data:Array<T>,
       total_results:number,
       total_pages:number
}


export interface GeneralResType {
         success:boolean,
         message:string,
         id?:string | undefined
}


type orderStatus = 
      | 'pending'
      | 'confirmed'
      | 'processing'
      | 'shipped'
      | 'delivered'
      | 'cancelled'

export type gateways =
      | 'stripe'
      | 'paypal'    

export interface updateOrderType {
       orderId : string,
       userId: string,
       status : orderStatus
}

export interface initiatePaymentType {
       orderId:string,
       userId:string,
}

export type otpPurposeType =
        | 'EMAIL_VERIFICATION'
        | 'PASSWORD_RESET'

      


