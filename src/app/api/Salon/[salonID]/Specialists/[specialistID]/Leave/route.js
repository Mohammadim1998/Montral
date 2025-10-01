import { ConnectDBHandler } from '../../../../../../../../instrumentation'
import { SalonModel } from '../../../../../../../serverHelpers/DBModels/SalonModel'
import ServerReqHandler from '../../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import validateLeaveBody from './validator'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = validateLeaveBody(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Specialist = Salon.Specialists.id(context.params.specialistID)

    const DBBody = {
        _id: new mongoose.Types.ObjectId(),
        leaveTime: body.leaveTime,
        startTime: body.startTime,
        endTime: body.endTime,
    }

    if (body.inLoop) DBBody.inLoop = body.inLoop
    if (body.description) DBBody.description = body.description
    if (body.serviceType) DBBody.serviceType = body.serviceType
    if (body.personnelNames) DBBody.personnelNames = body.personnelNames

    Specialist.Leaves.push(DBBody)

    await Salon.save()

    return NextResponse.json(Specialist)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Specialist = Salon.Specialists.id(context.params.specialistID)

    return NextResponse.json(Specialist.Leaves)
}
