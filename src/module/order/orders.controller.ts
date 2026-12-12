import type { NextFunction, Request, Response } from "express";
import { addOrder, completeOrder, confirmOrder, deleteOrder, getAllOrders, getOrderById, updateOrderStatus } from "./orders.services.js";


export const getOrder = async (
   req:Request<{orderId:string}>,
   resp:Response,
   next:NextFunction
)=>{
    const user = req.user!
    const response =  await getOrderById(req.params.orderId,user._id.toString())
    resp.status(200).send(response)
}

export const getOrders = async (
   req:Request,
   resp:Response,
   next:NextFunction
)=>{
   const response =  await getAllOrders()
   resp.status(200).send(response)
}

export const changeOrderStatus = async (
   req:Request,
   resp:Response,
   next:NextFunction
)=>{    
    const {orderId,status,userId} = req.body
    const response =  await updateOrderStatus(orderId,userId,status)
    resp.status(200).send(response)
}

export const createOrder = async (
   req:Request,
   resp:Response,
   next:NextFunction
)=>{
    
   const response =  await addOrder(req.body) 
   resp.status(201).send(response)
}

export const placeOrder = async (
   req:Request<{orderId:string,userId:string}>,
   resp:Response,
   next:NextFunction
)=>{
   const {orderId,userId} = req.params  
   const response =  await confirmOrder(orderId,userId,req.order!) 
   resp.status(200).send(response)
}

export const deliverOrder = async(
   req:Request<{orderId:string,userId:string}>,
   resp:Response,
   next:NextFunction
)=>{
    const{orderId,userId} = req.params
    const response = await completeOrder(orderId,userId,req.order!)
    resp.status(200).send(response)
}

export const cancelOrder = async(
   req:Request<{orderId:string,userId:string}>,
   resp:Response,
   next:NextFunction
)=>{
    const{orderId,userId} = req.params 
    const response = await deleteOrder(orderId,userId,req.order!)
    resp.status(200).send(response)
}