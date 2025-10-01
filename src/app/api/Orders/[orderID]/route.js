import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'

import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../instrumentation'
import { OrdersModel } from '../../../../serverHelpers/DBModels/OrdersModel'
import { TwoIDEqualChecker } from '../../../../serverHelpers/Funcs/Common/TwoIDEqualChecker'
import {editOrderValidator} from '../validator'

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Order = await OrdersModel.findById(context.params.orderID)

    const condition = await TwoIDEqualChecker(Order.salonID, body.salonID)

    if (condition) return NextResponse.json(Order)
    else
        return NextResponse.json({ message: 'noAccessForYou' }, { status: 400 })
}

export async function PUT(req, context) {
    try {
        const { body, UserID } = await ServerReqHandler(req)
        const { error } = editOrderValidator(body)
        if (error) return NextResponse.json({ message: error.message }, { status: 400 })

        await ConnectDBHandler()
        const Order = await OrdersModel.findById(context.params.orderID)

        if (!Order) {
            return NextResponse.json({ message: "Order not found" }, { status: 404 })
        }

        if (body.startTime) Order.startTime = body.startTime
        if (body.endTime) Order.endTime = body.endTime
        if (body.serviceDuration) Order.serviceDuration = body.serviceDuration
        if (body.status) Order.status = body.status
        if (body.orderedServices) {
            Order.orderedServices = await ArrAddIDHandler(body.orderedServices)
        }
        if (body.notes) {
            Order.notes = await ArrAddIDHandler(body.notes)
        }

        await Order.save()
        return NextResponse.json(Order, { status: 200 })
    } catch (err) {
        console.error("❌ PUT /Orders error:", err)
        return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
    }
}
export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Order = await OrdersModel.findById(context.params.orderID)

    if (!Order) {
        return NextResponse.json({ message: 'Order not found' }, { status: 404 })
    }

    await Order.deleteOne()

    return NextResponse.json({ message: 'deleted' }, { status: 200 })
}
