import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../instrumentation'
import { OrdersModel } from '../../../serverHelpers/DBModels/OrdersModel'
import {
    SalonCRMModel,
    SalonModel,
} from '../../../serverHelpers/DBModels/SalonModel'
import { UserModel } from '../../../serverHelpers/DBModels/UserModel'
import { TwoIDEqualChecker } from '../../../serverHelpers/Funcs/Common/TwoIDEqualChecker'
import { addOrderValidator } from './validator'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = addOrderValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    if (body.salonManuallyAdded) {
        const Salon = await SalonModel.findById(body.salonID)

        const IDCondition = TwoIDEqualChecker(UserID, Salon.OwnerID)

        if (!IDCondition)
            return NextResponse.json(
                { message: 'noPermission' },
                { status: 400 }
            )
    }

    const orderBody = {
        _id: new mongoose.Types.ObjectId(),
        salonID: body.salonID,
        userID: body.customerID,
        startTime: body.startTime,
        serviceDuration: body.serviceDuration,
        endTime: body.endTime,
        totalPrice: body.totalPrice,
        status: body.status || 'pending',
        createdAt: new Date().getTime(),
    }

    if (body.salonManuallyAdded) orderBody.salonManuallyAdded = true
    if (body.orderedServices)
        orderBody.orderedServices = await ArrAddIDHandler(body.orderedServices)

    if (body.notes) orderBody.notes = await ArrAddIDHandler(body.notes)

    //? check overlap orders for each specialist in orderedServices
    //? if overlap found return error
    for (let i = 0; i < body.orderedServices.length; i++) {}
    for (const service of body.orderedServices) {
        const specialistID = service.specialistID

        const overlapOrder = await OrdersModel.findOne({
            salonID: body.salonID,
            'orderedServices.specialistID': specialistID,
            $or: [
                {
                    startTime: { $lt: body.endTime },
                    endTime: { $gt: body.startTime },
                },
            ],
        })

        if (overlapOrder) {
            return NextResponse.json(
                { message: `این متخصص در بازه انتخابی رزرو دیگری دارد` },
                { status: 400 }
            )
        }
    }
    const CRMOrderBody = {
        _id: new mongoose.Types.ObjectId(),
        userID: body.customerID,
        orderID: orderBody._id,
    }

    const UserOrderBody = {
        _id: new mongoose.Types.ObjectId(),
        salonID: body.salonID,
        orderID: orderBody._id,
    }

    const user = await UserModel.findById(body.customerID)

    if (!user) {
        return NextResponse.json({ message: 'کاربر پیدا نشد' }, { status: 404 })
    }

    orderBody.userName = user?.FullName?.trim() || ''

    const Orders = new OrdersModel(orderBody)
    const CRM = await SalonCRMModel.findOne({ salonID: body.salonID })

    CRM.Orders.push(CRMOrderBody)
    user.orders.push(UserOrderBody)

    await Orders.save()
    await CRM.save()
    await user.save()

    return NextResponse.json(Orders)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    return NextResponse.json('hi')
}
