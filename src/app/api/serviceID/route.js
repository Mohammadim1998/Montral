import { NextResponse } from 'next/server'
import { SalonModel } from '../../../serverHelpers/DBModels/SalonModel'
import { ConnectDBHandler } from '../../../../instrumentation'
import ServerReqHandler from '../../../serverHelpers/Middlewares/ServerReqHandler/ServerReqHandler'

export async function POST(req, context) {
    const { body, UserID } = await ServerReqHandler(req)

    await ConnectDBHandler()

    if (body.City && !body.serviceID) {
        const SalonsWithLocation = await SalonModel.find({
            'LocationData.City.name': body.City,
        })
        const finalCallBack = SalonsWithLocation.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                },
                // price: element?.Price[0]?.value,
            }
        })
        return NextResponse.json(finalCallBack)
    } else if (body.serviceID && !body.Alley && !body.City) {
        const SalonsWithService = await SalonModel.find({
            'Services.serviceType.ID': body.serviceID,
        })
        const finalCallBack = SalonsWithService.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                    Alley: element?.LocationData.Alley,
                },
                // price: element?.Price[0]?.value,
            }
        })
        return NextResponse.json(finalCallBack)
    } else if (body.Alley && body.serviceID) {
        const SalonsWithServiceAndAlley = await SalonModel.find({
            'Services.serviceType.ID': body.serviceID,
            'LocationData.Alley': body.Alley,
        })

        const finalCallBack = SalonsWithServiceAndAlley.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                    Alley: element?.LocationData.Alley,
                },
                // price: element.Price[0].value,
            }
        })
        return NextResponse.json(finalCallBack)
    } else if (body.City && body.serviceID) {
        const SalonsWithServiceAndCity = await SalonModel.find({
            'Services.serviceType.ID': body.serviceID,
            'LocationData.City.name': body.City,
        })
        const finalCallBack = SalonsWithServiceAndCity.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                    Alley: element?.LocationData.Alley,
                },
                // price: element?.Price[0]?.value,
            }
        })
        return NextResponse.json(finalCallBack)
    } else if (body.Alley && !body.serviceID && !body.City) {
        const SalonsWithArea = await SalonModel.find({
            'LocationData.Alley': body.Alley,
        })
        const finalCallBack = SalonsWithArea.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                    Alley: element?.LocationData.Alley,
                },
                // price: element?.Price[0]?.value,
            }
        })
        return NextResponse.json(finalCallBack)
    } else if (!body.Alley && !body.serviceID && !body.City) {
        const AllSalons = await SalonModel.find({ isBranch: false })

        const finalCallBack = AllSalons.map((element) => {
            return {
                _id: element._id,
                name: element.name,
                LocationData: {
                    State: element?.LocationData.State.name,
                    City: element?.LocationData.City.name,
                    Alley: element?.LocationData.Alley,
                },
                name: element.name,
                isBranch: element.isBranch,
                ParentID: element.ParentID,
                Branches: element.Branches,
                Categories: element.Categories,
                Services: element.Services,
                Specialists: element.Specialists,
                CRM: element.CRM,
                // price: element?.Price[0]?.value,
            }
        })
        return NextResponse.json(finalCallBack)
    }
}
