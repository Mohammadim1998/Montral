import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import validateLeaveBody from '../validator'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = validateLeaveBody(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const SalonLeave = Salon.Leaves.id(context.params.leaveID)

    SalonLeave.inLoop = body.inLoop
    if (body.startTime) SalonLeave.startTime = body.startTime
    if (body.endTime) SalonLeave.endTime = body.endTime
    if (body.description) SalonLeave.description = body.description

    if (body.branches) {
        const finalArr = []

        for (const branchID of body.branches) {
            const body = {
                _id: new mongoose.Types.ObjectId(),
                branchID: branchID,
            }
            finalArr.push(body)
        }

        SalonLeave.braches = finalArr
    }

    await Salon.save()

    return NextResponse.json(Salon.Leaves)
}

export async function DELETE(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const SalonLeave = Salon.Leaves.id(context.params.leaveID)

    await SalonLeave.deleteOne()
    await Salon.save()

    return NextResponse.json(Salon.Leaves)
}
