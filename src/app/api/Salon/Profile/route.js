import { SalonModel } from '@src/serverHelpers/DBModels/SalonModel'
import { UserModel } from '@src/serverHelpers/DBModels/UserModel'
import ServerReqHandler from '@src/serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import { ConnectDBHandler } from '../../../../../instrumentation'
import { NextResponse } from 'next/server'

// Public keys
const publicFieldsMap = {
    ProfilePic: 'isProfilePicPublic',
    description: 'isDescriptionPublic',
    SalonPictures: 'isSalonPicturesPublic',
    SalonFeatures: 'isSalonFeaturesPublic',
    SalonBenefits: 'isSalonBenefitsPublic',
}

export async function PUT(req) {
    const { body, UserID, lng } = await ServerReqHandler(req)
    // const { error } = validator(body)
    // if (error)
    //     return NextResponse.json({ message: error.message }, { status: 400 })

    await ConnectDBHandler()

    const user = await UserModel.findByIdAndUpdate(
        UserID,
        {
            'UserSalons.$[elem].name': body.body.salonName,
        },
        {
            new: true,
            arrayFilters: [{ 'elem.SalonID': body.salonId }],
        }
    )
    const { salonId } = body

    const Salon = await SalonModel.findById(salonId)

    if (!Salon)
        return NextResponse.json(
            { status: false, message: "salon dose'nt exist" },
            { status: 400 }
        )

    // public the salon
    Salon.isPublic = true

    // add specialist and services public items
    if (body.body.specialistIds?.length) {
        Salon.Specialists.forEach((specialist) => {
            if (
                body.body.specialistIds.some(
                    (s) => s.specialistID === String(specialist._id)
                )
            ) {
                specialist.isPublic = true
            } else {
                specialist.isPublic = false
            }
        })
    }
    if (body.body.servicesIds?.length) {
        Salon.Services.forEach((service) => {
            if (
                body.body.servicesIds.some(
                    (s) => s.serviceID === String(service._id)
                )
            ) {
                service.isPublic = true
            } else {
                service.isPublic = false
            }
        })
    }
    // add location
    if (Salon.LocationData) {
        if (body.body.City) {
            Salon.LocationData.City = body.body.City
        }
        if (body.body.LocationMetrix) {
            Salon.LocationData.LocationMetrix = body.body.LocationMetrix
        }

        if (body.body.Street) {
            Salon.LocationData.Street = body.body.Street
            Salon.LocationData.isStreetPublic = true
        }
        if (body.body.Plate) {
            Salon.LocationData.Plate = body.body.Plate
            Salon.LocationData.isPlatePublic = true
        }
    }

    // add public keys with toggles
    Object.keys(publicFieldsMap).forEach((key) => {
        if (body.body[key] !== undefined) {
            Salon[key] = body.body[key]
            // Salon[publicFieldsMap[key]] = body.body[publicFieldsMap[key]]
            Salon[publicFieldsMap[key]] = true
        }
    })

    // adding for working days
    // if (body.body.SalonWorkingDays?.length) {
    //     Salon.SalonWorkingDays.forEach((day) => {
    //         if (
    //             body.body.SalonWorkingDays.some(
    //                 (d) => d.weekdayName === day.weekdayName
    //             )
    //         ) {
    //             existingDay.startTime = day.startTime
    //             existingDay.endTime = day.endTime
    //             day.isPublic = day.isPublic ?? true
    //         } else {
    //             day.isPublic = false
    //         }
    //     })
    // }
    if (body.body.SalonWorkingDays?.length) {
        body.body.SalonWorkingDays.forEach((day) => {
            const existingDay = Salon.SalonWorkingDays.find(
                (d) => d.weekdayName === day.weekdayName
            )

            console.log({ existingDay })
            if (existingDay) {
                existingDay.startTime = day.startTime
                existingDay.endTime = day.endTime
                if (day?.isPublic !== undefined) {
                    existingDay.isPublic = day.isPublic
                }
            } else {
                // Salon.SalonWorkingDays.push({
                //     weekdayName: day.weekdayName,
                //     startTime: day.startTime,
                //     endTime: day.endTime,
                //     isPublic: day.isPublic ?? true,
                // })
                if (!Salon.SalonWorkingDays) {
                    Salon.SalonWorkingDays = []
                }
                Salon.SalonWorkingDays.push(day)
            }
        })
    }
    Salon.name = body.body.salonName
    Salon.createdAt = body.body.createdAt
    Salon.PublicOwnerName = body.body.FullName
    await Salon.save()

    return NextResponse.json({ Salon }, { status: 200 })
}

export async function POST(req) {
    const { body, UserID, lng } = await ServerReqHandler(req)

    await ConnectDBHandler()
    const Salon = await SalonModel.findOne({
        _id: body.salonId,
        isPublic: true,
    })
    const salonBranches = await SalonModel.find({
        ParentID: body.salonId,
        isPublic: true,
    })

    if (!Salon)
        return NextResponse.json(
            { status: false, message: "salon dose'nt exist" },
            { status: 200 }
        )
    const filteredSpecialist = Salon.Specialists.filter(
        (spc) => spc.isPublic === true
    )
    const filteredServices = Salon.Services.filter(
        (srv) => srv.isPublic === true
    )
    const callbackBody = {
        _id: Salon._id,
        salonName: Salon.salonName,
        createdAt: Salon.createdAt,
        LocationData: Salon.LocationData,
        WorkingDays: Salon.SalonWorkingDays,
        Specialists: filteredSpecialist,
        Services: filteredServices,
    }

    Object.keys(publicFieldsMap).forEach((key) => {
        const pubValue = publicFieldsMap[key]
        if (Salon[pubValue] === true) {
            callbackBody[key] = Salon[key]
        }
    })
    const finalCallback = [...salonBranches, Salon]
    return NextResponse.json(finalCallback, { status: 200 })
}
export async function DELETE(req) {
    const { body } = await ServerReqHandler(req)

    await ConnectDBHandler()
    const Salon = await SalonModel.findOne({
        _id: body.salonId,
        isPublic: true,
    })

    if (!Salon)
        return NextResponse.json(
            {
                status: false,
                message: "salon dose'nt exist or profile is already deleted",
            },
            { status: 400 }
        )
    Salon.isPublic = false

    Object.values(publicFieldsMap).forEach((publicField) => {
        Salon[publicField] = false
    })
    if (Salon?.LocationData.City) {
        Salon.LocationData.City.isPublic = false
    }
    if (Salon?.LocationData.LocationMetrix) {
        Salon.LocationData.LocationMetrix.isPublic = false
    }

    if (Salon?.LocationData.Street) {
        Salon.LocationData.isStreetPublic = false
    }
    if (Salon?.LocationData.Plate) {
        Salon.LocationData.isPlatePublic = false
    }
    Salon.SalonWorkingDays.forEach((day) => {
        day.isPublic = false
    })

    Salon.save()
    console.log({ Salon })
    return NextResponse.json(
        {
            message: 'Profile successfully deleted!',
            success: true,
        },
        { status: 200 }
    )
}
// if (body.body.salonName) Salon.name = body.body.salonName
// if (body.body.ProfilePic) Salon.ProfilePic = body.body.ProfilePic
// if (body.body.createdAt) Salon.createdAt = body.body.createdAt //timestamps
// if (body.body.description) Salon.description = body.body.description
// if (body.body.City) Salon.LocationData.City = body.body.City
// if (body.body.Street) Salon.LocationData.Street = body.body.Street
// if (body.body.Plate) Salon.LocationData.Plate = body.body.Plate
// if (body.body.LocationMetrix)
//     Salon.LocationData.LocationMetrix = body.body.LocationMetrix
// if (body.body.SalonFeatures) Salon.SalonFeatures = body.body.SalonFeatures
// if (body.body.SalonBenefits) Salon.SalonBenefits = body.body.SalonBenefits
// if (body.body.SalonPictures) Salon.SalonPictures = body.body.SalonPictures //array of strings
// if (body.body.WorkingDays)
//     Salon.WorkingDays = body.body.WorkingDays //array of objects
