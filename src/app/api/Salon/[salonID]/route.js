import { NextResponse } from 'next/server'
import { UserModel } from '../../../../serverHelpers/DBModels/UserModel'
import { ConnectDBHandler } from '../../../../../instrumentation'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../serverHelpers/DBModels/SalonModel'
import { SalonDBMadeCheck } from '../../../../serverHelpers/Connections/SalonDBMadeCheck'

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    await SalonDBMadeCheck(context.params.salonID)

    const Salon = await SalonModel.findById(context.params.salonID).populate({
        path: 'CRM',
        model: 'SalonCRMschema',
        select: 'Customers',
    })

    return NextResponse.json(Salon)
}
