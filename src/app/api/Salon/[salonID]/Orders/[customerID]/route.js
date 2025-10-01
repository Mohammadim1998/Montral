import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { OrdersModel } from '../../../../../../serverHelpers/DBModels/OrdersModel'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Orders = await OrdersModel.find({
        salonID: context.params.salonID,
        userID: context.params.customerID,
    })

    return NextResponse.json(Orders)
}
