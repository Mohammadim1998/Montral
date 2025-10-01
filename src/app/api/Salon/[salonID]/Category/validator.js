const joi = require('joi')
joi.objectId = require('joi-objectid')(joi)

export default function AddSalonCategoryValidator(data) {
    const schema = joi.object({
        name: joi.string(),
        listName: joi.array(),
        color: joi.string(),
        description: joi.string().allow(''),
    })
    return schema.validate(data)
}
