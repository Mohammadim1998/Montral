import { NextResponse } from 'next/server'
import ServerReqHandler from '../../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import AddSalonServiceValidator, {
    EditSalonServiceValidator,
} from './validator'
import { SalonModel } from '../../../../../serverHelpers/DBModels/SalonModel'
import mongoose from 'mongoose'
import {
    ArrAddIDHandler,
    ArrAddIdIfDontExist,
} from '../../../../../serverHelpers/Funcs/Common/ArrAddIDHandler'
import { ConnectDBHandler } from '../../../../../../instrumentation'

//****** */ Add Service
export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = AddSalonServiceValidator(body)
    if (error) return NextResponse.json({ message: error.message })

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    const DBbody = {
        _id: new mongoose.Types.ObjectId(),
        name: body.name,
        serviceType: body.serviceType,
        category: body.category,
        Price: [],
        ServiceEmployers: body.ServiceEmployers,
        WorkExamplePhoto: body.WorkExamplePhoto,
    }

    if (body.priceData) {
        for (const priceItem of body.priceData) {
            const body = {
                _id: new mongoose.Types.ObjectId(),
                time: {
                    value: priceItem.time,
                },
                value: priceItem.price,
                type: priceItem.priceType,
            }

            if (priceItem.priceName) body.name = priceItem.priceName

            DBbody.Price.push(body)
        }
    }

    if (body.description) DBbody.description = body.description

    if (body.Types) DBbody.Types = ArrAddIDHandler(body.Types)

    Salon.Services.push(DBbody)
    console.log({ 'new service added': DBbody })
    await Salon.save()

    return NextResponse.json(Salon.Services)
}

// ******Get Services

export async function GET(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    const Salon = await SalonModel.findById(context.params.salonID)

    return NextResponse.json(Salon.Services)
}

// ********Edit Service
export async function PUT(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    const { error } = EditSalonServiceValidator(body)
    if (error)
        return NextResponse.json({ message: error.message }, { status: 400 })

    await ConnectDBHandler()
    const Salon = await SalonModel.findById(context.params.salonID)
    const Service = Salon.Services.id(body.ServiceID)

    if (!Service)
        return NextResponse.json(
            { message: 'Service not found' },
            { status: 404 }
        )

    // آپدیت فیلدهای ساده
    if (body.name) Service.name = body.name
    if (body.category) Service.category = body.category
    if (body.serviceType) {
        Service.serviceType = {
            name: body.serviceType.name,
            ID: body.serviceType.ID,
        }
    }
    if (body.description) Service.description = body.description
    // if (body.WorkExamplePhoto)
    //     Service.WorkExamplePhoto = await ArrAddIdIfDontExist(
    //         body.WorkExamplePhoto
    //     )
    if (body.WorkExamplePhoto) {
        Service.WorkExamplePhoto = body.WorkExamplePhoto.map((item) => ({
            _id: item._id || new mongoose.Types.ObjectId(),
            workImg: item.workImg,
        }))
    }

    if (body.ServiceEmployers) Service.ServiceEmployers = body.ServiceEmployers

    // آپدیت قیمت‌ها
    if (body.priceData) {
        for (const priceItem of body.priceData) {
            const DBItem = Service.Price.id(priceItem._id)
            if (!DBItem) continue

            if (priceItem.priceName) DBItem.name = priceItem.priceName
            if (priceItem.time) DBItem.time.value = priceItem.time
            if (priceItem.price) DBItem.value = priceItem.price
            if (priceItem.priceType) DBItem.type = priceItem.priceType
        }

        Service.markModified('Price')
    }

    await Salon.save()

    return NextResponse.json(Salon.Services)
}

// if (priceItem.specialListTeamMembers) {
//     for (const member of priceItem.specialListTeamMembers) {
//         const memberBody = {
//             _id: new mongoose.Types.ObjectId(),
//             specialistID: member.specialistID,
//             time: {
//                 value: member.time,
//             },
//             value: member.price,
//             type: member.priceType,
//         }

//         body.employersSpeceficPrice.push(memberBody)
//     }
// }

// if (body.specialistTeamMembers) {
//     for (const member of body.specialistTeamMembers) {
//         const body = {
//             _id: new mongoose.Types.ObjectId(),
//             specialistID: member.specialistID,
//         }
//         DBbody.ServiceEmployers.push(body)
//     }
// }
