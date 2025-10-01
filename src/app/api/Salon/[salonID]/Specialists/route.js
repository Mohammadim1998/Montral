import crypto from 'crypto'
import axios from 'axios'
import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import { specialistCreatevalidator } from './SpecialistValidator'
import { UserModel } from '@src/serverHelpers/DBModels/UserModel'

const sanitize = (val) =>
    String(val || '')
        .replace(/\r?\n|\r/g, '')
        .trim()

export async function POST(req, context) {
    console.log('🚀 API Called')

    const headers = req.headers
    const currentLng = headers.get('F-lng') || 'fa'

    const { body } = await ServerReqHandler(req)
    console.log('📥 Request Body:', body)

    const { error } = specialistCreatevalidator(body)
    if (error) {
        console.log('❌ Joi Validation Error:', error)
        return NextResponse.json({ message: error.message }, { status: 400 })
    }

    console.log('✅ Joi Passed')

    await ConnectDBHandler()
    console.log('✅ DB Connected')

    const Salon = await SalonModel.findById(context.params.salonID).select(
        'Specialists name'
    )
    if (!Salon) {
        console.log('❌ Salon not found')
        return NextResponse.json(
            { message: 'Salon not found' },
            { status: 404 }
        )
    }

    const token = crypto
        .randomBytes(4)
        .toString('base64')
        .replace(/[^a-zA-Z0-9]/g, '')
        .slice(0, 5)
    const expires = new Date(Date.now() + 60 * 60 * 1000)
    const sameId = new mongoose.Types.ObjectId()
    await ConnectDBHandler()

    const phone = String(body.PhoneNumber).trim()
    const existingUser = await UserModel.findOne({ PhoneNumber: phone })
    console.log('Checking phone:', phone, existingUser)
    if (existingUser) {
        console.error('❌ Duplicate PhoneNumber:', body.PhoneNumber)
        return NextResponse.json(
            { message: 'این شماره قبلاً ثبت شده است.' },
            { status: 400 }
        )
    }

    const newUser = new UserModel({
        _id: sameId,
        FullName: body.FullName,
        PhoneNumber: body.PhoneNumber,
        role: 'specialist',
        status: 'pending',
        UserSalons: [
            {
                _id: new mongoose.Types.ObjectId(),
                name: Salon.name,
                SalonID: Salon._id,
                role: 'specialist',
                Joined: true,
            },
        ],
    })
    const specialistBody = {
        _id: sameId,
        FullName: body.FullName,
        status: 'pending',
        verificationToken: token,
        verificationExpiresAt: expires,
        Services: [],
        Settings: {},
    }

    const updatedFields = [
        'PersonnelID',
        'Email',
        'PhoneNumber',
        'CalendarColor',
        'JobTitle',
        'Address',
        'ProfilePicUrl',
        'StartTime',
        'EndTime',
        'Note',
        'Services',
        'Leaves',
        'birthDate',
    ]
    updatedFields.forEach((key) => {
        if (body[key]) specialistBody[key] = body[key]
    })

    if (body.Settings?.accessLevel)
        specialistBody.Settings.accessLevel = body.Settings.accessLevel
    if (body.Settings?.commission)
        specialistBody.Settings.commission = body.Settings.commission
    if (body.Settings?.workingDays)
        specialistBody.Settings.workingDays = body.Settings.workingDays

    if (body.WorkExamplePhoto)
        specialistBody.WorkExamplePhoto = body.WorkExamplePhoto

    Salon.Specialists.push(specialistBody)
    await Salon.save()
    console.log('sameId:', sameId.toString())
    console.log('newUser._id:', newUser._id.toString())
    console.log('specialist._id:', specialistBody._id.toString())

    await newUser.save()

    const baseURL = process.env.NEXT_PUBLIC_APP_BackendURL_Domain?.replace(
        /\/$/,
        ''
    )
    const verifyLink = `${baseURL}/${currentLng}/verify-personnel?personnelId=${specialistBody._id}&token=${token}`
    const safeLink = encodeURIComponent(verifyLink)
    console.log({ safeLink })

    const firstName = sanitize(body.FullName).split(/\s+/)[0] || ''
    const salonName = sanitize(Salon.name).split(/\s+/)[0] || ''
    const token1 = firstName
    const token2 = salonName
    const token3 = sanitize(safeLink)

    const APIKEY = process.env.NEXT_PUBLIC_KavehNegarAPIKey
    const apiUrl = `https://api.kavenegar.com/v1/${APIKEY}/verify/lookup.json`

    try {
        console.log('📩 Sending SMS: ', {
            receptor: body.PhoneNumber,
            token1,
            token2,
            token3,
            template: 'Personnelverification',
            apiUrl,
        })
        const response = await axios.post(apiUrl, null, {
            params: {
                receptor: body.PhoneNumber,
                token: token1,
                token2: token2,
                token3: token3,
                template: 'Personnelverification',
            },
        })
        console.log('✅ Kavenegar response:', response?.data)
    } catch (err) {
        console.error('❌ Kavenegar error:', err.response?.data || err.message)
        return NextResponse.json(
            {
                message: 'Failed to send verification SMS',
                error: err.response?.data || err.message,
            },
            { status: 500 }
        )
    }

    return NextResponse.json(Salon.Specialists)
}
