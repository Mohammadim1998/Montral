import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../instrumentation'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../serverHelpers/DBModels/SalonModel'

export async function POST(req) {
    const { body, UserID } = await ServerReqHandler(req)
    await ConnectDBHandler()

    const ParentSalon = await SalonModel.findById(body.salonParentID)
    if (!ParentSalon || !ParentSalon.name) {
        return NextResponse.json(
            { message: 'SalonParentID نامعتبر است یا نام ندارد.' },
            { status: 400 }
        )
    }
    console.log({ x: ParentSalon.Branches })

    const branchIDs = ParentSalon.Branches.map((branch) => branch.branchID)
    console.log({ branchIDs })
    const branchSalons = await SalonModel.find({
        _id: { $in: branchIDs },
    })
    const callBackSalonBody = branchSalons.map((salon) => {
        return {
            _id: salon._id,
            ParentID: salon.ParentID,
            LocationData: salon?.LocationData,
            name: salon.name,
        }
    })
    if (!branchSalons || branchSalons.length === 0) {
        return NextResponse.json(
            { message: 'هیچ سالنی با شعبه‌های مشخص‌شده پیدا نشد.' },
            { status: 403 }
        )
    }

    return NextResponse.json(
        { branchSalons: callBackSalonBody },
        { status: 200 }
    )
}
