const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function AddSalonServiceValidator(data) {
    const schema = joi.object({
        name: joi.string().required(),
        serviceType: joi
            .object()
            .keys({
                name: joi.string().required(),
                ID: joi.string().required(),
            })
            .required(),
        category: joi
            .object()
            .keys({
                name: joi.string().required(),
                ID: joi.string().required(),
            })
            .required(),
        description: joi.string(),
        WorkExamplePhoto: joi.array().items({
            workImg: joi.string(),
        }),
        priceData: joi
            .array()
            .items({
                time: joi.number().required(),
                price: joi.number().required(),
                priceName: joi.string(),
                priceType: joi.string().required(),
            })
            .required(),
        ServiceEmployers: joi.array().items({
            specialistID: joi.string().required(),
            specialistName: joi.string().required(),
            time: joi.object().keys({
                value: joi.string(),
                unit: joi.string(),
            }),
            value: joi.number().required(),
            type: joi.string().required(),
        }),
        Types: joi.array(),
    })
    return schema.validate(data)
}

export function EditSalonServiceValidator(data) {
    const schema = joi.object({
        name: joi.string(),
        category: joi.object().keys({
            name: joi.string(),
            ID: joi.string(),
        }),
        description: joi.string(),
        serviceType: joi.object({
            name: joi.string(),
            ID: joi.string(),
        }),
        WorkExamplePhoto: joi.array().items({
            _id: joi.string(),
            workImg: joi.string(),
        }),
        priceData: joi.array().items({
            _id: joi.string().required(),
            time: joi.string(),
            price: joi.number(),
            priceName: joi.string(),
            priceType: joi.string(),
        }),
        ServiceEmployers: joi.array().items({
            specialistID: joi.string(),
            specialistName: joi.string(),
            time: joi.object().keys({
                value: joi.string(),
                unit: joi.string(),
            }),
            Currency: joi.string(),
            value: joi.number(),
            type: joi.string(),
        }),
        Types: joi.array(),
        ServiceID: joi.string().required(),
        discount: joi.number(),
    })
    return schema.validate(data)
}
