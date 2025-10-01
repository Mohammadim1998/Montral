import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import { headers } from 'next/headers'
const schedule = require('node-schedule')
import RegisterValidator from './validator'
import {
    GusetOTPModel,
    UserModel,
} from '../../../../../serverHelpers/DBModels/UserModel'
import bcrypt from 'bcrypt'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import SendSMSByToken from '../../../../../serverHelpers/Funcs/Notifs/SendSMSByToken'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import { StrongPasswordGenerator } from '../../../../../serverHelpers/Funcs/Common/StrongPasswordGenerator'

export async function POST(req) {
    const { body, lng } = await ServerReqHandler(req)

    const { error } = RegisterValidator(body)
    if (error)
        return NextResponse.json({ message: error.message }, { status: 400 })

    await ConnectDBHandler()

    const GusetOTP = await GusetOTPModel.findOne({
        PhoneNumber: body.PhoneNumber,
    })

    if (!GusetOTP)
        return NextResponse.json(
            {
                message: 'getNewOtpCode',
            },
            { status: 400 }
        )

    if (GusetOTP.OTPCode !== Number(body.OTPCode))
        return NextResponse.json(
            {
                message: 'wrongOTPCode',
            },
            { status: 400 }
        )

    let user = await UserModel.findOne({
        $or: [{ PhoneNumber: body.PhoneNumber }],
    })

    if (user) {
        // if (user.email === body.email.toLowerCase())
        //   return NextResponse.json({ message: 'Email Exist in our DB' })
        if (user.PhoneNumber === body.PhoneNumber)
            return NextResponse.json(
                { message: 'phoneNumberExistinDB' },
                { status: 400 }
            )
    }

    const UserNums = await UserModel.countDocuments({})

    user = new UserModel({
        _id: new mongoose.Types.ObjectId(),
        SubscriptionCode: 1000 + UserNums + 1,
        PhoneNumber: body.PhoneNumber,
        OTPCode: Number(body.OTPCode),
        JoinTime: Math.round(new Date().getTime() / 1000),
        isBusiness: body.isBusiness ? true : false,
        role: body.isBusiness ? 'owner' : 'specialist',
    })

    if (body.FirstName) user.FirstName = body.FirstName

    let password

    if (body.password) password = body.password
    else password = await StrongPasswordGenerator(12)

    const salt = await bcrypt.genSalt(10)
    user.password = await bcrypt.hash(password, salt)

    if (body.defLang) {
        user.defLang = body.defLang
    }

    await user.save()

    const token = user.generateAuthToken()

    if (body.isBusiness) {
        const targetDate = new Date(Date.now() + 5 * 60 * 1000)

        const job = schedule.scheduleJob(targetDate, async () => {
            const getUser = await UserModel.findById(user._id)

            if (getUser.UserSalons.length > 0) return

            const SendSMS = await SendSMSByToken({
                MobileNumber: getUser.PhoneNumber,
                token: 'همکار',
                templateSMS: 'RegistrationFollowup',
            })
        })
    }

    return NextResponse.json({
        token,
        userID: user._id,
        Exist: true,
        Exist: true,
        role: user.role,
        // status: user.status,
        // accessLevel: user.accessLevel || 'default',
        // name: user.FullName || '',
    })
}
