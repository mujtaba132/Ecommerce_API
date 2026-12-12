import mongoose, { type ClientSession } from "mongoose";
import orderModel, { type orderType } from "./orders.model.js";
import { InventoryService } from "../inventory/inventory.services.js";
import { Types } from "mongoose";

export async function getOrderById(orderId:string,userId:string) {
    const response = await orderModel
    .findOne({
        _id: new Types.ObjectId(orderId),
        customer: userId
    })
    .select('-__v -updatedAt')
    .populate({
        path:'payment',
        select:'amount currency paymentStatus -_id'  
    })

    return response
}

export async function getAllOrders() {
    const response = await orderModel
    .find()
    .select('-__v -updatedAt')
    .populate({
        path:'payment',
        select:'amount currency paymentStatus -_id'  
    })
    return response
}

export async function addOrder(newOrder: orderType) {

    const session = await mongoose.startSession()

    try {

        const [order] = await orderModel.create([newOrder], { session })

        return {
            success: true,
            message: "Order created successfully",
            id: order?._id?.toString()
        }

    } catch (e) {
        throw e
    } finally {
        await session.endSession()
    }

}


export async function confirmOrder(orderId:string,userId:string,newOrder: orderType) {

    const session = await mongoose.startSession()

    try {

        let response

        await session.withTransaction(async () => {

            for (let item of newOrder.items) {
                await InventoryService.adjust(
                    item.product?.toString(),
                    {
                        "operation": "reserve",
                        "item_quantity": item.quantity
                    },
                    session
                )
            }

            await updateOrderStatus(
                "confirmed",
                orderId,
                userId,
                session
            )


            response = {
                success: true,
                message: "Order placed successfully",
                id: orderId
            }

        })

        return response!

    } catch (e) {
        throw e
    } finally {
        await session.endSession()
    }

}

export async function deleteOrder(orderId:string,userId:string,order: orderType) {


    const session = await mongoose.startSession()

    let response

    try {

        await session.withTransaction(async () => {

            for (let item of order.items) {
                await InventoryService.adjust(
                    item.product.toString(),
                    {
                        "operation": "cancel",
                        "item_quantity": item.quantity
                    },
                    session
                )
            }

            await updateOrderStatus(
                "cancelled",
                orderId,
                userId,
                session
            )


            response = {
                success: true,
                message: "Order cancelled successfully",
                id: orderId
            }

        })

        return response!

    } catch (e) {
        throw e
    } finally {
        await session.endSession()
    }
}

export async function completeOrder(orderId:string,userId:string,updatedOrder: orderType) {

    const session = await mongoose.startSession()

    let response

    try {

        await session.withTransaction(async () => {

            for (let item of updatedOrder.items) {
                await InventoryService.adjust(
                    item.product.toString(),
                    {
                        "operation": "fulfill",
                        "item_quantity": item.quantity
                    },
                    session
                )
            }

            await updateOrderStatus(
                "delivered",
                orderId,
                userId,
                session
            )

            response = {
                success: true,
                message: "Order completed successfully",
                id: orderId
            }

        })

        return response!
    } catch (e) {
        throw e
    } finally {
        await session.endSession()
    }
}




export async function updateOrderStatus(orderStatus: string, orderId: string,userId:string,session?: ClientSession) {

    await orderModel.findOneAndUpdate(
        {
             _id: new Types.ObjectId(orderId) ,
             customer: new Types.ObjectId(userId)
        },
        {
            $set: {
                orderStatus: orderStatus
            }
        },
        session
    )

    return {
        success: true,
        message: `Order status has been updated to ${orderStatus}`,
        id: orderId
    }
}