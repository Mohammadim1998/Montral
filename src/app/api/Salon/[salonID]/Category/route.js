import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import AddSalonCategoryValidator from './validator'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ArrAddIDHandler } from '../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonCategoryValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    if (!Salon)
        return NextResponse.json(
            { message: 'Salon not found' },
            { status: 404 }
        )

    if (body?.listName?.length) {
        body.listName.forEach((item) => {
            const DBbody = {
                _id: new mongoose.Types.ObjectId(),
                name: item,
            }
            Salon.Categories.push(DBbody)
        })
    } else {
        const DBbody = {
            _id: new mongoose.Types.ObjectId(),
            name: body.name,
        }
        if (body.color) DBbody.color = body.color
        if (body.description) DBbody.description = body.description
        Salon.Categories.push(DBbody)
    }

    await Salon.save()

    return NextResponse.json(Salon.Categories)
}

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    return NextResponse.json(Salon.Categories)
}
