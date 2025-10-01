import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { EditSalonServiceValidator } from '../validator'
import { ArrAddIDHandler } from '../../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { SalonModel } from '../../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../../../instrumentation'

export async function DELETE(req, context) {
    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)
    const Service = Salon.Services.id(context.params.ServiceID)

    await Service.deleteOne()
    await Salon.save()

    return NextResponse.json(Salon.Services)
}
