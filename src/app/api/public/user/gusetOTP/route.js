import { NextResponse } from 'next/server'
import {
    GusetOTPModel,
    UserModel,
} from '../../../../../serverHelpers/DBModels/UserModel'
import OTPCodeGenerator from '../../../../../serverHelpers/Funcs/OTPs/OTPCodeGenerator'
import mongoose from 'mongoose'
import SendSMSByToken from '../../../../../serverHelpers/Funcs/Notifs/SendSMSByToken'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'

export async function POST(req, context) {
    const { body, lng } = await ServerReqHandler(req)

    if (!body.PhoneNumber) {
        return NextResponse.json(
            { message: 'PhoneNumberRequired' },
            { status: 400 }
        )
    }

    await ConnectDBHandler()

    const user = await UserModel.findOne({ PhoneNumber: body.PhoneNumber })

    if (!user) {
        return NextResponse.json({ message: 'UserNotFound' }, { status: 404 })
    }

    try {
        await GusetOTPModel.deleteMany({ PhoneNumber: body.PhoneNumber })
    } catch (error) {
        console.log(error)
    }

    const OTPCode = OTPCodeGenerator()
    console.log({ OTPCode })

    const newOtp = new GusetOTPModel({
        _id: new mongoose.Types.ObjectId(),
        PhoneNumber: body.PhoneNumber,
        OTPCode,
    })

    const SendSMS = await SendSMSByToken({
        MobileNumber: body.PhoneNumber,
        token: OTPCode,
        templateSMS: 'SignupVerification',
    })

    // ذخیره OTP جدید
    await newOtp.save()

    return NextResponse.json(true)
}
