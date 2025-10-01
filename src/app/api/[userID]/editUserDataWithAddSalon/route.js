import { NextResponse } from 'next/server'
import { SalonModel } from '../../../../serverHelpers/DBModels/SalonModel'
import { UserModel } from '../../../../serverHelpers/DBModels/UserModel'
// import validator from './validator'
import { validateRegister, validateEdit } from './validator'
import ServerReqHandler from '../../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'
import mongoose from 'mongoose'
import SendSMSByToken from '../../../../serverHelpers/Funcs/Notifs/SendSMSByToken'
import { ConnectDBHandler } from '../../../../../instrumentation'
import addCustomerHandler from '@src/serverHelpers/lib/addCustomerHandler'
import { SalonDBMadeCheck } from '@src/serverHelpers/Connections/SalonDBMadeCheck'

export async function PUT(req) {
    try {
        const { body, UserID, lng } = await ServerReqHandler(req)
        console.log({ body })
        const { error } = validateRegister(body)
        if (error)
            return NextResponse.json(
                { message: error.message },
                { status: 400 }
            )

        await ConnectDBHandler()

        const user = await UserModel.findById(UserID)
        if (!user) {
            return NextResponse.json(
                { message: 'کاربر یافت نشد' },
                { status: 404 }
            )
        }
        const salonCount = await SalonModel.countDocuments({})

        const Salon = {
            _id: new mongoose.Types.ObjectId(),
            name: body.SalonName,
            SubscriptionCode: 1000 + salonCount + 1,
            AuthenticateData: {},
            OwnerID: user._id,
            LocationData: {},
            url: await generateUniqueUrl(body.SalonName, 1000 + salonCount + 1),
        }

        const UserSalonBody = {
            _id: new mongoose.Types.ObjectId(),
            name: body.SalonName,
            SalonID: Salon._id,
            role: 'owner',
            Joined: true,
            IsChild: false,
        }

        if (lng) {
            UserSalonBody.defLang = lng
        }

        user.UserSalons.push(UserSalonBody)

        if (body.FullName) user.FullName = body.FullName
        // if (body.LastName) user.LastName = body.LastName

        if (body.mainLicenseNumber)
            Salon.AuthenticateData.mainLicenseNumber = body.mainLicenseNumber

        if (body.Country) Salon.LocationData.Country = body.Country
        if (body.State) Salon.LocationData.State = body.State
        if (body.City) Salon.LocationData.City = body.City
        if (body.District) Salon.LocationData.District = body.District
        if (body.Street) Salon.LocationData.Street = body.Street
        if (body.Alley) Salon.LocationData.Alley = body.Alley
        if (body.Plate) Salon.LocationData.Plate = body.Plate
        if (body.Unit) Salon.LocationData.Unit = body.Unit
        if (body.PostalCode) Salon.LocationData.PostalCode = body.PostalCode
        if (body.PostAddress) Salon.LocationData.PostAddress = body.PostAddress
        if (body.Categories) Salon.Categories = body.Categories
        if (body.LocationMetrix)
            Salon.LocationData.LocationMetrix = body.LocationMetrix

        if (body.SalonPic) Salon.ProfilePic = body.SalonPic
        if (body.noLocation) Salon.noLocation = body.noLocation
        if (body.TeamLength) Salon.TeamLength = body.TeamLength

        const newSalon = new SalonModel(Salon)

        //***** Create default personnel
        newSalon.Specialists.push({
            _id: new mongoose.Types.ObjectId(),
            FullName: body.FullName,
            PersonnelID: `@${body.FullName}`,
            PhoneNumber: user.PhoneNumber,
            CalendarColor: '#0D47A1',
            JobTitle: 'Hair-Specialist',
            Address: 'ایران, تهران ستارخان',
            Setting: {
                accessLevel: 'fullAccess',
                commission: 10,
                workingDays: [
                    {
                        weekdayName: 'saturday',
                        startTime: '12:00',
                        endTime: '18:00',
                    },
                ],
            },
        })

        await Promise.all([newSalon.save(), user.save()])

        //***** Create default customer
        await SalonDBMadeCheck(newSalon.id)

        const response = await addCustomerHandler({
            FullName: body.FullName,
            profilePic: 'default profile pic',
            PhoneNumber: `${user.PhoneNumber}+`,
            EmergencyPhoneNumber: user.PhoneNumber,
            Address: 'ایران, تهران ستارخان',
            salonID: newSalon._id,
        })
        console.log({ response })
    
        const callbackUserBody = {
            _id: user._id,
            FullName: user.FullName,
            UserSalons: user.UserSalons,
        }
        return NextResponse.json(
            { user: callbackUserBody, Salon, Status: true },
            { status: 200 }
        )
    } catch (error) {
        return NextResponse.json(
            `somethign went wrong! ${error?.data?.response}`,
            { status: 400 }
        )
    }
}
async function generateUniqueUrl(name, subscriptionCode) {
    const baseUrl = `${name.replace(/\s+/g, '-')}-${subscriptionCode}`
    const existingSalon = await SalonModel.findOne({ url: baseUrl })
    if (existingSalon) {
        return `${baseUrl}-${new mongoose.Types.ObjectId()}`
    }
    return baseUrl
}
