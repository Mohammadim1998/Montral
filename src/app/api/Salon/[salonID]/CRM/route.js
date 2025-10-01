import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import {
    SalonCRMModel,
    SalonModel,
} from '../../../../../serverHelpers/DBModels/SalonModel'

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const salonID = context.params.salonID

    if (!salonID || !mongoose.Types.ObjectId.isValid(salonID)) {
        return NextResponse.json({ error: 'Invalid Salon ID' }, { status: 400 })
    }

    const Salon = await SalonModel.findById(salonID)
    if (!Salon) {
        return NextResponse.json({ error: 'Salon not found' }, { status: 404 })
    }

    const CRMID = Salon.CRM?.[0]

    if (!CRMID || !mongoose.Types.ObjectId.isValid(CRMID)) {
        return NextResponse.json(
            { error: 'Invalid or missing CRM ID' },
            { status: 400 }
        )
    }

    const CRM = await SalonCRMModel.findById(CRMID)
    if (!CRM) {
        return NextResponse.json({ error: 'CRM not found' }, { status: 404 })
    }
    return NextResponse.json(CRM)
}
