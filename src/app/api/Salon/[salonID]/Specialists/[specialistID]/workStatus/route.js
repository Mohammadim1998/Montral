import { SalonModel } from '@src/serverHelpers/DBModels/SalonModel'
import ServerReqHandler from '@src/serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../../../../instrumentation'
import { NextResponse } from 'next/server'

export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    if (!Salon) {
        return NextResponse.json({ error: 'Salon not found' }, { status: 404 })
    }
    const specialist = Salon.Specialists.id(context.params.specialistID)
    if (!specialist) {
        return NextResponse.json(
            { error: 'Specialist not found' },
            { status: 404 }
        )
    }
    if (!body.status) {
        return NextResponse.json({ error: 'Invalid Data!' }, { status: 400 })
    }
    specialist.workStatus = body.status

    await Salon.save()

    return NextResponse.json({
        message: 'Work status updated successfully',
        workStatus: specialist.workStatus,
        Salon,
    })
}
