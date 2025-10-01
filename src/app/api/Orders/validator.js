const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export function addOrderValidator(data) {
    const schema = joi.object({
        salonID: joi.string().required(),
        customerID: joi.string().required(),
        salonManuallyAdded: joi.boolean(),
        startTime: joi.number().required(),
        endTime: joi.number().required(),
        serviceDuration: joi.number().required(),

        status: joi.string(),
        sendMessage: joi.boolean(),

        notes: joi.array(),
        totalPrice: joi
            .object({
                value: joi.number().required(),
                Currency: joi.string(),
            })
            .required(),

        orderedServices: joi.array().items(
            joi.object({
                serviceID: joi.string().required(),
                isType: joi.boolean(),
                TypeID: joi.string().optional().allow(''),
                specialistID: joi.string().required(),
                specialistName: joi.string().required(),
                name: joi.string().required(),

                startTime: joi.number().required(), // 👈 اضافه شد
                duration: joi.number().required(), // 👈 اضافه شد

                Price: joi
                    .object({
                        value: joi.number().required(),
                        Currency: joi.string(),
                    })
                    .required(),
            })
        ),
    })

    return schema.validate(data)
}

export function editOrderValidator(data) {
    const schema = joi.object({
        startTime: joi.number().optional(),
        endTime: joi.number().optional(),
        serviceDuration: joi.number().optional(),

        status: joi.string().valid('pending', 'confirmed', 'cancelled'),
        sendMessage: joi.boolean().optional(),

        notes: joi.array().optional(),
        orderedServices: joi.array().items(
            joi.object({
                serviceID: joi.string().required(),
                isType: joi.boolean(),
                TypeID: joi.string().optional().allow(''),
                specialistID: joi.string().required(),
                specialistName: joi.string().required(),
                name: joi.string().required(),

                startTime: joi.number().required(), // 👈 اضافه شد
                duration: joi.number().required(), // 👈 اضافه شد

                Price: joi
                    .object({
                        value: joi.number().required(),
                        Currency: joi.string(),
                    })
                    .required(),
            })
        ),
    })

    return schema.validate(data)
}
