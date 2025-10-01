import { NextResponse } from 'next/server'
import LoginValidator from './validator'
import {
    GusetOTPModel,
    UserModel,
} from '../../../../../../serverHelpers/DBModels/UserModel'
import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'  
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function POST(req) {
    const body = await req.json()
    const { error } = LoginValidator(body)
    if (error)
        return NextResponse.json({ message: error.message }, { status: 400 })

    await ConnectDBHandler()

    // ✅ check otp
    const GusetOTP = await GusetOTPModel.findOne({ PhoneNumber: body.PhoneNumber })
    if (!GusetOTP)
        return NextResponse.json({ message: 'getNewOtpCode' }, { status: 400 })

    if (GusetOTP.OTPCode !== Number(body.OTPCode))
        return NextResponse.json({ message: 'wrongOTPCode' }, { status: 400 })

    // ✅ find user
    let user = await UserModel.findOne({ PhoneNumber: body.PhoneNumber })
    if (!user)
        return NextResponse.json({ message: 'user not exist' }, { status: 400 })

    const token = user.generateAuthToken()

    // ✅ check user role
    let role = "user"
    let status = "pending"
    let accessLevel = ""

  if (user.UserSalons && user.UserSalons.length > 0) {
    const userSalon = user.UserSalons[0] 
    role = userSalon.role   

    if (role === "owner") {
        status = "verified"   // ⬅️ اجباری برای owner
        accessLevel = "fullAccess"
    } else {
        status = userSalon.status || "pending"
        accessLevel = "limitAccess"
    }
} else {
    let salon = await SalonModel.findOne({ OwnerID: user._id })
    if (salon) {
        role = "owner"
        status = "verified"
        accessLevel = "fullAccess"
    } else {
        salon = await SalonModel.findOne({ "Specialists._id": user._id })
        if (salon) {
            const sp = salon.Specialists.find(s => s._id.equals(user._id))
            role = "specialist"
            status = sp.status || "pending"
            accessLevel = sp?.Settings?.accessLevel || "limitAccess"
        }
    }
}


    // ✅ delete otp after use
    await GusetOTPModel.deleteMany({ PhoneNumber: body.PhoneNumber })

    // ✅ response
    return NextResponse.json({
        token,
        userID: user._id,
        role,        
        status,      
        accessLevel,  
        Login: true,
        Exist: true,
    })
}