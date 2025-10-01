const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function validateLeaveBody(data) {
    const schema = joi.object({
        startTime: joi.number().required(),
        endTime: joi.number().required(),
        inLoop: joi.boolean(),
        branches: joi.array(),
        description: joi.string(),
    })
    return schema.validate(data)
}
