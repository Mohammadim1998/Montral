const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function validateLeaveBody(data) {
    const schema = joi.object({
        personnelNames: joi.string().required(),
        serviceType	: joi.string(),
        leaveTime: joi.number().required(),
        startTime: joi.string().required(),
        endTime: joi.string().required(),
        inLoop: joi.boolean().required(),
        description: joi.string(),
    })
    return schema.validate(data)
}
