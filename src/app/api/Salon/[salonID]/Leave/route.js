import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import validateLeaveBody from './validator'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = validateLeaveBody(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    const DBBody = {
        _id: new mongoose.Types.ObjectId(),
        startTime: body.startTime,
        endTime: body.endTime,
        branches: [],
    }

    if (body.inLoop) DBBody.inLoop = body.inLoop
    if (body.description) DBBody.description = body.description
    if (body.branches) {
        for (const branchID of body.branches) {
            const body = {
                _id: new mongoose.Types.ObjectId(),
                branchID: branchID,
            }

            DBBody.branches.push(body)
        }
    }

    Salon.Leaves.push(DBBody)

    await Salon.save()

    return NextResponse.json(Salon.Leaves)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    return NextResponse.json(Salon.Leaves)
}
