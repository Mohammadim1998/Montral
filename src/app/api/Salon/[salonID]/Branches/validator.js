const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function AddSalonBranchValidator(data) {
    const schema = joi.object({
        name: joi.string().required(),
        note: joi.string(),
        Country: joi.object(),
        State: joi.object(),
        City: joi.object(),
        Alley: joi.string(),
        Plate: joi.string(),
        Unit: joi.string(),
        PostalCode: joi.string(),
        PostAddress: joi.string(),
        LocationMetrix: joi.object(),
    })
    return schema.validate(data)
}
