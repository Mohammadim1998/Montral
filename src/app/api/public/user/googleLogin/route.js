import mongoose from 'mongoose'
import { NextResponse } from 'next/server'

import bcrypt from 'bcrypt'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import { jwtDecode } from 'jwt-decode'
import { UserModel } from '../../../../../serverHelpers/DBModels/UserModel'
export async function POST(req) {
    try {
        const body = await req.json().catch(() => null)
        if (!body.JWT_Token) {
            return NextResponse.json({
                message: 'body is wrong',
            })
        }
        const userObject = jwtDecode(body.JWT_Token)
        console.log(userObject)
        const email = userObject.email

        console.log(body)
        await ConnectDBHandler()
        console.log({ email })
        let user = await UserModel.findOne({ email: email.toLowerCase() })
        console.log(user)

        if (user) {
            const token = user.generateAuthToken()

            return NextResponse.json({
                token,
                Login: true,
                Exist: true,
            })
        } else {
            return NextResponse.json({
                message: 'user dont Exist!',
            })
        }
    } catch (error) {
        console.error('An error occurred:', error)
        // return res.status(500).send('Server error')
    }
}
