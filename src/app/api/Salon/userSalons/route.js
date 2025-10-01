import { NextResponse } from 'next/server'
import { UserModel } from '../../../../serverHelpers/DBModels/UserModel'
import { ConnectDBHandler } from '../../../../../instrumentation'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../serverHelpers/DBModels/SalonModel'

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const User = await UserModel.findById(UserID)
    const UserSalons = User.UserSalons

    // const SalonIDs = UserSalons.map((item) => item.SalonID)

    // const Salons = await SalonModel.find({ _id: { $in: SalonIDs } })

    return NextResponse.json(UserSalons)
}
