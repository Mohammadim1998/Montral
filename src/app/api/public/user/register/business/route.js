import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
import {
    GusetOTPModel,
    UserModel,
} from '../../../../../../serverHelpers/DBModels/UserModel'
import bcrypt from 'bcrypt'
import RegisterBussValidator from './validator'
import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function POST(req) {
    const { body } = await ServerReqHandler(req)

    const { error } = RegisterBussValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    let user = await UserModel.findOne({
        $or: [{ PhoneNumber: body.PhoneNumber }],
    })

    if (user) {
        // if (user.email === body.email.toLowerCase())
        //   return NextResponse.json({ message: 'Email Exist in our DB' })
        if (user.PhoneNumber === body.PhoneNumber)
            return NextResponse.json({
                message: 'Phone Number Exist in our DB',
            })
    }

    const GusetOTP = await GusetOTPModel.findOne({
        PhoneNumber: body.PhoneNumber,
    })

    if (!GusetOTP)
        return NextResponse.json(
            {
                Message: 'please get new otp code',
            },
            { status: 400 }
        )

    if (GusetOTP.OTPCode !== body.OTPCode)
        return NextResponse.json(
            {
                Message: 'otp code is wrong',
            },
            { status: 400 }
        )

    const SalonNums = await SalonModel.countDocuments({})
    const UserNums = await UserModel.countDocuments({})

    user = new UserModel({
        _id: new mongoose.Types.ObjectId(),
        SubscriptionCode: 1000 + UserNums + 1,
        FirstName: body.FirstName,
        PhoneNumber: body.PhoneNumber,
        OTPCode: Number(body.OTPCode),
        JoinTime: Math.round(new Date().getTime() / 1000),
        isBusiness: true,
        UserSalons: [],
    })

    if (body.password) password = body.password
    else password = await StrongPasswordGenerator(12)

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(password, salt)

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

    return NextResponse.json({
        user,
        Salon,
    })
}
