import { NextResponse } from 'next/server'
import { SalonModel } from '../../../../serverHelpers/DBModels/SalonModel'
import { UserModel } from '../../../../serverHelpers/DBModels/UserModel'
import mongoose from 'mongoose'
import AddSalonValidator from './validator'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../instrumentation'

export async function POST(req) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    let user = await UserModel.findById(UserID)

    const SalonNums = await SalonModel.countDocuments({})

    const Salon = new SalonModel({
        _id: new mongoose.Types.ObjectId(),
        name: body.SalonName,
        SubscriptionCode: 1000 + SalonNums + 1,
        url: `${body.SalonName.replace(/\s+/g, '-')}-${1000 + SalonNums + 1}`,
    })

    const UserSalonBody = {
        _id: new mongoose.Types.ObjectId(),
        name: body.SalonName,
        SalonID: Salon._id,
        role: 'owner',
        Joined: true,
        IsChild: false,
    }

    if (body.defLang) {
        user.defLang = body.defLang
        UserSalonBody.defLang = body.defLang
    }

    user.UserSalons.push(UserSalonBody)

    await user.save()
    await Salon.save()

    return NextResponse.json({ user, Salon }, { status: 200 })
}
