import { ConnectDBHandler } from '../../../../../../../../../instrumentation'
import { SalonModel } from '../../../../../../../../serverHelpers/DBModels/SalonModel'
import ServerReqHandler from '../../../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import validateLeaveBody from '../validator'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = validateLeaveBody(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Specialist = Salon.Specialists.id(context.params.specialistID)
    const SpecialistLeave = Specialist.Leaves.id(context.params.leaveID)

    SpecialistLeave.inLoop = body.inLoop
    if (body.leaveTime) SpecialistLeave.leaveTime = body.leaveTime
    if (body.startTime) SpecialistLeave.startTime = body.startTime
    if (body.endTime) SpecialistLeave.endTime = body.endTime
    if (body.description) SpecialistLeave.description = body.description

    await Salon.save()

    return NextResponse.json(Specialist)
}

export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Specialist = Salon.Specialists.id(context.params.specialistID)
    const SpecialistLeave = Specialist.Leaves.id(context.params.leaveID)

    await SpecialistLeave.deleteOne()
    await Salon.save()

    return NextResponse.json(Specialist)
}
