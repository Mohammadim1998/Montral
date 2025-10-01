import mongoose from 'mongoose'
import { NextResponse } from 'next/server'
import LoginValidator from './validator'
import bcrypt from 'bcrypt'
import { UserModel } from '../../../../../serverHelpers/DBModels/UserModel'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import { ConnectDBHandler } from '../../../../../../instrumentation'

export async function POST(req) {
    const body = await req.json()

    // ✅ Validate request
    const { error } = LoginValidator(body)
    if (error) {
        return NextResponse.json({ message: error.message }, { status: 400 })
    }

    await ConnectDBHandler()

    // ✅ Find user by phone number
    const user = await UserModel.findOne({ PhoneNumber: body.PhoneNumber })
    if (!user) {
        return NextResponse.json({ message: 'user not exist' }, { status: 400 })
    }

    // ✅ Check password
    const passwordMatch = await bcrypt.compare(body.password, user.password)
    if (!passwordMatch) {
        return NextResponse.json({
            Exist: true,
            WrongPassword: true,
            message: 'Password is wrong',
        })
    }

    // ✅ Generate JWT token
    const token = user.generateAuthToken()

    // ✅ Determine salonId (first user salon or owned salon)
    let salonId = null
    if (user.UserSalons && user.UserSalons.length > 0) {
        salonId = user.UserSalons[0].SalonID
    } else {
        const salon = await SalonModel.findOne({ OwnerID: user._id })
        salonId = salon?._id || null
    }

    // ✅ Response
    return NextResponse.json({
        token,
        Login: true,
        Exist: true,
        userID: user._id,
        FullName: user.FullName || '',
        UserSalons: user.UserSalons || [],
        salonId, 
    })
}
