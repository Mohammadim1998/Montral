import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../instrumentation'
import { SalonModel } from '../../../serverHelpers/DBModels/SalonModel'

export async function POST(req) {
    console.log('✅ /api/verify called')

    try {
        const body = await req.json()
        console.log('📩 Body received:', body)

        const { personnelId, token } = body || {}

        if (!personnelId || !token) {
            return NextResponse.json(
                { message: 'Token not entered' },
                { status: 400 }
            )
        }

        await ConnectDBHandler()

        let objectId
        try {
            objectId = new mongoose.Types.ObjectId(personnelId)
        } catch (err) {
            return NextResponse.json(
                { message: 'Invalid personnelId format' },
                { status: 400 }
            )
        }
        console.log(objectId, personnelId, 'compar')

        const salon = await SalonModel.findOne({ 'Specialists._id': objectId })

        if (!salon) {
            return NextResponse.json(
                { message: 'پرسنل یافت نشد' },
                { status: 404 }
            )
        }

        const specialist = salon.Specialists.id(objectId)

        if (!specialist) {
            return NextResponse.json(
                { message: 'پرسنل یافت نشد' },
                { status: 404 }
            )
        }

        if (specialist.status === 'verified') {
            return NextResponse.json(
                {
                    message: 'این حساب کاربری قبلاً تأیید شده است',
                    role: 'specialist',
                    accessLevel:
                        specialist.Settings?.accessLevel || 'limitAccess',
                },
                { status: 200 }
            )
        }

        console.log(
            'DB token:',
            specialist.verificationToken,
            ' Provided token:',
            token
        )

        if (!specialist.verificationToken) {
            return NextResponse.json(
                { message: 'لینک تأیید معتبر نیست' },
                { status: 400 }
            )
        }

        if (specialist.verificationToken !== token) {
            return NextResponse.json(
                { message: 'توکن نامعتبر است' },
                { status: 400 }
            )
        }

        if (
            specialist.verificationExpiresAt &&
            specialist.verificationExpiresAt < new Date()
        ) {
            specialist.status = 'rejected'
            await salon.save()
            return NextResponse.json(
                { message: 'مهلت تایید گذشته است' },
                { status: 400 }
            )
        }

        specialist.status = 'verified'
        specialist.verifiedAt = new Date()
        specialist.verificationToken = undefined
        specialist.verificationExpiresAt = undefined
        await salon.save()

        return NextResponse.json({
            status: true,
            message: 'حساب کاربری تایید شد',
            role: 'specialist',
            accessLevel: specialist.Settings?.accessLevel || 'limitAccess',
            userId: specialist._id.toString()
        })
    } catch (err) {
        console.error('❌ Error in verification:', err)
        return NextResponse.json({ message: err.message }, { status: 500 })
    }
}
