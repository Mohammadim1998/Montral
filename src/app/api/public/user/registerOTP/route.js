import { NextResponse } from 'next/server'
import { GusetOTPModel, UserModel } from '../../../../../serverHelpers/DBModels/UserModel'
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

    // بررسی نکن که کاربر قبلاً ثبت‌نام کرده، فقط اگر قبلاً بود، خطا بده
    const user = await UserModel.findOne({ PhoneNumber: body.PhoneNumber })

    if (user) {
        return NextResponse.json(
            { message: 'UserAlreadyExists' },
            { status: 409 }
        )
    }

    await GusetOTPModel.deleteMany({ PhoneNumber: body.PhoneNumber })

    const OTPCode = OTPCodeGenerator()

    const newOtp = new GusetOTPModel({
        _id: new mongoose.Types.ObjectId(),
        PhoneNumber: body.PhoneNumber,
        OTPCode,
    })

    await SendSMSByToken({
        MobileNumber: body.PhoneNumber,
        token: OTPCode,
        templateSMS: 'SignupVerification',
    })

    await newOtp.save()

    return NextResponse.json(true)
}
