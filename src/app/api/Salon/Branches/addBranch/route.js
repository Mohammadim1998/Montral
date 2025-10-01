import { NextResponse } from 'next/server'
import mongoose from 'mongoose'
import { ConnectDBHandler } from '../../../../../../instrumentation'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import { UserModel } from '../../../../../serverHelpers/DBModels/UserModel'

export async function POST(req) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()
    let user = await UserModel.findById(UserID)

    const SalonNums = await SalonModel.countDocuments({})
    const ParentSalon = await SalonModel.findById(body.salonParentID)
    if (!ParentSalon || !ParentSalon.name) {
        return NextResponse.json(
            { message: 'SalonParentID نامعتبر است یا نام ندارد.' },
            { status: 400 }
        )
    }

    const sanitizedUrl = ParentSalon.name
        .replace(/[^\w\s-]/g, '')
        .replace(/\s+/g, '-')
    const url = `${sanitizedUrl}-${1000 + SalonNums + 1}`
    console.log(body)
    const locationData = {
        State: body.State,
        City: body.City,
        Alley: body.Alley,
        Plate: body.Plate,
        Unit: body.Unit,
        PostalCode: body.PostalCode,
        LocationMetrix: body.LocationMetrix,
    }
    const Salon = new SalonModel({
        _id: new mongoose.Types.ObjectId(),
        name: ParentSalon.name,
        SubscriptionCode: 1000 + SalonNums + 1,
        url,
        isBranch: true,
        ParentID: body.salonParentID,
        LocationData: locationData,
        Categories: ParentSalon?.Categories,
        Categories: ParentSalon?.Categories,
        ProfilePic: ParentSalon?.ProfilePic,
        Services: ParentSalon?.Services,
        Specialists: ParentSalon?.Specialists,
        Leaves: ParentSalon?.Leaves,
        CRM: ParentSalon?.CRM,
        AuthenticateData: ParentSalon?.AuthenticateData,
        OwnerData: ParentSalon?.OwnerData,
        OwnerID: user._id,
    })

    const branchDataObj = {
        _id: new mongoose.Types.ObjectId(),
        branchID: Salon._id,
    }

    if (!Array.isArray(ParentSalon.Branches)) {
        ParentSalon.Branches = []
    }
    ParentSalon.Branches.push(branchDataObj)

    const UserSalonBody = {
        _id: new mongoose.Types.ObjectId(),
        name: `${ParentSalon.name} ${user?.UserSalons?.length + 1}`,
        SalonID: Salon._id,
        role: 'owner',
        Joined: true,
        IsChild: true,
        ParentID: body.salonParentID,
    }
    console.log({ UserSalonBody })
    user.UserSalons.push(UserSalonBody)

    await user.save()
    await Salon.save()
    await ParentSalon.save()

    return NextResponse.json({ ParentSalon }, { status: 200 })
}
